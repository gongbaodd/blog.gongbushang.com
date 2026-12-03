#!/usr/bin/env node
/**
 * One-time schema step: hide the legacy and seed fields from the `posts` (GON-269) and `gallery` (GON-277) editors.
 *
 *   node apps/web/scripts/schema/set-hidden-widgets.mjs -u http://localhost:4322                        # dry run (default; exit 1 when changes are pending)
 *   node apps/web/scripts/schema/set-hidden-widgets.mjs -u http://localhost:4322 --apply                # apply changes locally
 *   node apps/web/scripts/schema/set-hidden-widgets.mjs -u https://admin.growgen.xyz --apply --yes-remote # apply to production
 *   node apps/web/scripts/schema/set-hidden-widgets.mjs -u http://localhost:4322 --apply --revert       # clear the widgets (fields show again)
 *
 * Sets `widget: "post-fields:hidden"` (the `post-fields` plugin in apps/admin, a widget that renders nothing) on:
 *   - posts:   legacy_id, legacy_date, content, excerpt
 *   - gallery: legacy_id, file, hash, added_at, color_set
 *
 * Only `_emdash_fields.widget` changes: no column is dropped, no value is touched (never delete these fields: `legacy_id`/
 * `legacy_date` are the only copy of the 995 imported post URLs/dates, and the 5 gallery fields preserve imported metadata).
 * Idempotent. `apply.mjs` / seed.json already set the widget for fresh databases; this script updates existing databases.
 *
 * Run it AFTER the admin with the updated `post-fields` plugin is deployed (otherwise EmDash falls back to the default input,
 * harmless). Safety: dry-run by default (`--apply` writes; `--check` is accepted as an explicit dry-run alias); writing to a
 * non-loopback URL (the production admin) is refused unless `--yes-remote` is passed. Auth is the same as apply.mjs:
 * --token / EMDASH_TOKEN, EMDASH_HEADERS (Cloudflare Access service token headers), or the localhost dev bypass.
 */
import { realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const WIDGET = "post-fields:hidden";
export const HIDDEN_FIELDS = {
  posts: ["legacy_id", "legacy_date", "content", "excerpt"],
  gallery: ["legacy_id", "file", "hash", "added_at", "color_set"],
};
/** Backwards-compatible export of the `posts` hidden field list. */
export const FIELDS = HIDDEN_FIELDS.posts;

/** Parse CLI options. Pure, for the unit test. */
export function parseOptions(argv, env = process.env) {
  const flag = (n) => argv.includes(n);
  const opt = (...names) => {
    for (const n of names) {
      const i = argv.indexOf(n);
      if (i >= 0 && argv[i + 1]) return argv[i + 1];
    }
  };
  const apply = flag("--apply");
  const check = flag("--check");
  if (apply && check) {
    throw new Error("Pass either --apply or --check, not both.");
  }
  return {
    base: (opt("-u", "--url") ?? env.EMDASH_URL ?? "http://localhost:4322").replace(/\/$/, ""),
    token: opt("-t", "--token") ?? env.EMDASH_TOKEN,
    apply,
    revert: flag("--revert"),
    yesRemote: flag("--yes-remote"),
  };
}

/** Decide what to do from the field's current widget. Pure, for the unit test. */
export function planWidgetChange(currentWidget, { revert = false } = {}) {
  const target = revert ? null : WIDGET;
  const current = currentWidget ?? null;
  return current === target ? { action: "none", target } : { action: "update", target, from: current };
}

/** Plan widget updates for one collection against its current fields from the schema API. Pure, for the unit test. */
export function planCollectionChanges(collection, existingFields, { revert = false } = {}) {
  const slugs = HIDDEN_FIELDS[collection];
  if (!slugs) throw new Error(`Unknown collection: ${collection}`);
  return slugs.map((slug) => {
    const field = existingFields.find((f) => f.slug === slug);
    if (!field) throw new Error(`${collection}.${slug} does not exist; run apply.mjs and the seed first`);
    return { collection, slug, ...planWidgetChange(field.widget, { revert }) };
  });
}

export const isLoopback = (url) => /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:|\/|$)/.test(url);

async function main() {
  const opts = parseOptions(process.argv.slice(2), process.env);
  const local = isLoopback(opts.base);
  if (opts.apply && !local && !opts.yesRemote) {
    console.error(`Refusing to change a non-local EmDash (${opts.base}). Pass --yes-remote to confirm the production step.`);
    process.exit(2);
  }

  let cookie;
  const extraHeaders = {};
  for (const line of (process.env.EMDASH_HEADERS ?? "").split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) extraHeaders[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }

  async function api(method, path, body) {
    const headers = { ...extraHeaders, "content-type": "application/json", "x-emdash-request": "1" };
    if (opts.token) headers.authorization = `Bearer ${opts.token}`;
    else if (local) {
      if (!cookie) {
        const r = await fetch(`${opts.base}/_emdash/api/auth/dev-bypass`, { redirect: "manual" });
        cookie = (r.headers.get("set-cookie") ?? "").split(";")[0];
        await r.text().catch(() => {});
      }
      if (cookie) headers.cookie = cookie;
    }
    const res = await fetch(`${opts.base}/_emdash/api${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      redirect: "manual",
    });
    // Cloudflare Access answers an unauthenticated request with a 302 to its login page (HTML). Never read that as "no fields".
    if (res.status >= 300 && res.status < 400) {
      throw new Error(`${method} ${path} -> ${res.status} redirect to ${new URL(res.headers.get("location") ?? "", opts.base).host}: not authenticated (set EMDASH_TOKEN and EMDASH_HEADERS)`);
    }
    if (!(res.headers.get("content-type") ?? "").includes("json")) {
      throw new Error(`${method} ${path} -> ${res.status} ${res.headers.get("content-type") ?? "no content-type"}, expected JSON: not authenticated or not an EmDash admin`);
    }
    const json = await res.json();
    if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${json?.error?.code ?? ""} ${json?.error?.message ?? ""}`);
    return json?.data ?? json;
  }

  const readFields = async (collection) => {
    const c = await api("GET", `/schema/collections/${collection}?includeFields=true`);
    return c?.item?.fields ?? c?.fields ?? [];
  };

  console.log(`EmDash hidden fields -> ${opts.base} (${opts.apply ? "APPLY" : "dry run"})${opts.revert ? " (revert)" : ""}`);
  let pending = 0;
  const touchedCollections = [];

  for (const collection of Object.keys(HIDDEN_FIELDS)) {
    const fields = await readFields(collection);
    const plans = planCollectionChanges(collection, fields, { revert: opts.revert });
    let collectionPending = 0;
    for (const plan of plans) {
      if (plan.action === "none") {
        console.log(`ok      ${collection}.${plan.slug} widget = ${plan.target ?? "(default)"}`);
        continue;
      }
      pending++;
      collectionPending++;
      console.log(`${opts.apply ? "UPDATE" : "WOULD"}  ${collection}.${plan.slug} widget ${plan.from ?? "(default)"} -> ${plan.target ?? "(default)"}`);
      if (!opts.apply) continue;
      await api("PUT", `/schema/collections/${collection}/fields/${plan.slug}`, { widget: plan.target });
    }
    if (collectionPending > 0) touchedCollections.push(collection);
  }

  if (!opts.apply) {
    if (pending) console.log(`dry run: ${pending} change(s) pending; nothing written. Re-run with --apply.`);
    else console.log("ok      nothing to do");
    process.exit(pending ? 1 : 0);
  }

  if (touchedCollections.length) {
    const target = opts.revert ? null : WIDGET;
    let verified = 0;
    for (const collection of touchedCollections) {
      const after = await readFields(collection);
      for (const slug of HIDDEN_FIELDS[collection]) {
        const now = after.find((f) => f.slug === slug);
        if ((now?.widget ?? null) !== target) {
          throw new Error(`verification failed: ${collection}.${slug} widget is ${now?.widget ?? "(default)"}`);
        }
        verified++;
      }
    }
    console.log(`done    verified ${verified} fields across ${touchedCollections.join(", ")}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  main().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
