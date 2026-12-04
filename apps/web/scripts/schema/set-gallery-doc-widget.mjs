#!/usr/bin/env node
/**
 * One-time schema step: attach the searchable doc picker widget to `gallery.doc` (GON-278).
 *
 *   node apps/web/scripts/schema/set-gallery-doc-widget.mjs -u http://localhost:4322                          # dry run (default; exit 1 when change is pending)
 *   node apps/web/scripts/schema/set-gallery-doc-widget.mjs -u http://localhost:4322 --apply                  # apply locally
 *   node apps/web/scripts/schema/set-gallery-doc-widget.mjs -u https://admin.growgen.xyz --apply --yes-remote # apply to production
 *   node apps/web/scripts/schema/set-gallery-doc-widget.mjs -u http://localhost:4322 --apply --revert         # clear the widget (back to plain string input)
 *
 * Sets `widget: "gallery-fields:docPicker"` (the `gallery-fields` plugin in apps/admin) on `gallery.doc`.
 * Only `_emdash_fields.widget` changes: the field type stays `string` (`indexed: true`), no column is altered,
 * and existing `ec_gallery.doc` values are untouched. Idempotent. `apply.mjs` already sets the widget for fresh
 * databases; this script updates existing databases created before GON-278.
 *
 * Run it AFTER the admin with the `gallery-fields` plugin is deployed (otherwise EmDash falls back to the default
 * string input, harmless). Safety: dry-run by default (`--apply` writes; `--check` is accepted as an explicit
 * dry-run alias); writing to a non-loopback URL (the production admin) is refused unless `--yes-remote` is passed.
 * Auth is the same as apply.mjs: --token / EMDASH_TOKEN, EMDASH_HEADERS (Cloudflare Access service token headers),
 * or the localhost dev bypass.
 */
import { realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const WIDGET = "gallery-fields:docPicker";
export const COLLECTION = "gallery";
export const FIELD = "doc";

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

/** Validate `gallery.doc` from the schema API and plan its widget update. Pure, for the unit test. */
export function planDocFieldChange(existingFields, { revert = false } = {}) {
  const field = existingFields.find((f) => f.slug === FIELD);
  if (!field) throw new Error(`${COLLECTION}.${FIELD} does not exist; run apply.mjs first`);
  if (field.type !== "string") throw new Error(`${COLLECTION}.${FIELD} is type ${field.type}, expected string`);
  return { collection: COLLECTION, slug: FIELD, ...planWidgetChange(field.widget, { revert }) };
}

/** Parse newline-separated "Name: Value" headers (e.g. Cloudflare Access service token headers). */
export function parseExtraHeaders(raw = "") {
  const headers = {};
  for (const line of raw.split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) headers[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return headers;
}

export const isLoopback = (url) => {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return false;
    return ["localhost", "127.0.0.1", "[::1]", "::1"].includes(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
};

/** Run the schema check / update against an EmDash admin instance. Injectable for unit tests. */
export async function runMigration(
  opts,
  { fetchImpl = fetch, env = process.env, log = console.log } = {},
) {
  const local = isLoopback(opts.base);
  if (opts.apply && !local && !opts.yesRemote) {
    const err = new Error(
      `Refusing to change a non-local EmDash (${opts.base}). Pass --yes-remote to confirm the production step.`,
    );
    err.exitCode = 2;
    throw err;
  }

  let cookie;
  const extraHeaders = parseExtraHeaders(env.EMDASH_HEADERS ?? "");

  async function api(method, path, body) {
    const headers = { ...extraHeaders, "content-type": "application/json", "x-emdash-request": "1" };
    if (opts.token) headers.authorization = `Bearer ${opts.token}`;
    else if (local) {
      if (!cookie) {
        const r = await fetchImpl(`${opts.base}/_emdash/api/auth/dev-bypass`, { redirect: "manual" });
        cookie = (r.headers.get("set-cookie") ?? "").split(";")[0];
        await r.text().catch(() => {});
      }
      if (cookie) headers.cookie = cookie;
    }
    const init = {
      method,
      headers,
      redirect: "manual",
    };
    if (body !== undefined) init.body = JSON.stringify(body);
    const res = await fetchImpl(`${opts.base}/_emdash/api${path}`, init);
    // Cloudflare Access answers an unauthenticated request with a 302 to its login page (HTML). Never read that as "no fields".
    if (res.status >= 300 && res.status < 400) {
      const redirectHost = new URL(res.headers.get("location") ?? "", opts.base).host;
      throw new Error(
        `${method} ${path} -> ${res.status} redirect to ${redirectHost}: not authenticated (set EMDASH_TOKEN and EMDASH_HEADERS)`,
      );
    }
    if (!(res.headers.get("content-type") ?? "").includes("json")) {
      throw new Error(
        `${method} ${path} -> ${res.status} ${res.headers.get("content-type") ?? "no content-type"}, expected JSON: not authenticated or not an EmDash admin`,
      );
    }
    const json = await res.json();
    if (!res.ok) {
      throw new Error(`${method} ${path} -> ${res.status} ${json?.error?.code ?? ""} ${json?.error?.message ?? ""}`);
    }
    return json?.data ?? json;
  }

  const readFields = async () => {
    const c = await api("GET", `/schema/collections/${COLLECTION}?includeFields=true`);
    return c?.item?.fields ?? c?.fields ?? [];
  };

  log(`EmDash gallery doc widget -> ${opts.base} (${opts.apply ? "APPLY" : "dry run"})${opts.revert ? " (revert)" : ""}`);
  const fields = await readFields();
  const plan = planDocFieldChange(fields, { revert: opts.revert });

  if (plan.action === "none") {
    log(`ok      ${COLLECTION}.${FIELD} widget = ${plan.target ?? "(default)"}`);
    if (!opts.apply) log("ok      nothing to do");
    return { status: "ok", pending: false, plan };
  }

  log(`${opts.apply ? "UPDATE" : "WOULD"}  ${COLLECTION}.${FIELD} widget ${plan.from ?? "(default)"} -> ${plan.target ?? "(default)"}`);
  if (!opts.apply) {
    log("dry run: 1 change pending; nothing written. Re-run with --apply.");
    return { status: "pending", pending: true, plan };
  }

  await api("PUT", `/schema/collections/${COLLECTION}/fields/${FIELD}`, { widget: plan.target });

  const after = await readFields();
  const now = after.find((f) => f.slug === FIELD);
  if ((now?.widget ?? null) !== plan.target) {
    throw new Error(`verification failed: ${COLLECTION}.${FIELD} widget is ${now?.widget ?? "(default)"}`);
  }
  log(`done    verified ${COLLECTION}.${FIELD} widget = ${plan.target ?? "(default)"}`);
  return { status: "updated", pending: false, plan };
}

async function main() {
  const opts = parseOptions(process.argv.slice(2), process.env);
  const result = await runMigration(opts);
  if (!opts.apply) process.exit(result.pending ? 1 : 0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  main().catch((e) => {
    console.error(e.message);
    process.exit(e?.exitCode ?? 1);
  });
}
