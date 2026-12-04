/**
 * Admin entry of the `gallery-fields` plugin (GON-278). EmDash 1.6.0 reads the `fields` export:
 * `resolvePluginFieldWidget("gallery-fields:docPicker")` -> `pluginAdmins["gallery-fields"].fields.docPicker`.
 */
import { DocPickerWidget } from "./DocPicker.tsx";

export const fields = {
	docPicker: DocPickerWidget,
};
