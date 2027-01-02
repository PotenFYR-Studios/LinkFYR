import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../../", import.meta.url));
const cli = join(root, "apps/desktop/node_modules/@tauri-apps/cli/tauri.js");
for (const app of ["desktop","mobile"]) {
  execFileSync(process.execPath, [cli, "icon", join(root, "docs/assets/logo.svg"),
    "--ios-color", "#090f20", "-o", join(root, "apps", app, "src-tauri/icons")], {stdio:"inherit"});
}
