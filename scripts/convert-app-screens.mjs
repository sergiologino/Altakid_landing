import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const base =
  "C:\\Users\\savki\\.cursor\\projects\\e-1-MyProjects-1-Human-robofriend-Application\\assets";

const map = [
  {
    in:
      "c__Users_savki_AppData_Roaming_Cursor_User_workspaceStorage_e50a0dad74d52137bb253700545b22f2_images_child_screen-51a40f88-a5d7-4a65-a8e4-4ce9b49bd994.png",
    out: "screen-child-locked.webp",
  },
  {
    in:
      "c__Users_savki_AppData_Roaming_Cursor_User_workspaceStorage_e50a0dad74d52137bb253700545b22f2_images_parent_common_screen-fcf6b93d-6a9f-4a75-ba53-c0a8f5d39037.png",
    out: "screen-parent-statistics.webp",
  },
  {
    in:
      "c__Users_savki_AppData_Roaming_Cursor_User_workspaceStorage_e50a0dad74d52137bb253700545b22f2_images_parent_screen-8a8a5d9b-5ea6-4e58-8485-a2302f85344e.png",
    out: "screen-parent-restrictions.webp",
  },
  {
    in:
      "c__Users_savki_AppData_Roaming_Cursor_User_workspaceStorage_e50a0dad74d52137bb253700545b22f2_images_parent_location_screen-aae54e08-9520-4d4d-9788-e6c48e0a58b4.png",
    out: "screen-parent-location.webp",
  },
  {
    in:
      "c__Users_savki_AppData_Roaming_Cursor_User_workspaceStorage_e50a0dad74d52137bb253700545b22f2_images_set_restrict-7721a2bd-3c0b-4468-b3e6-a7112bf1e528.png",
    out: "screen-parent-unlock-modal.webp",
  },
  {
    in:
      "c__Users_savki_AppData_Roaming_Cursor_User_workspaceStorage_e50a0dad74d52137bb253700545b22f2_images_2-772bc077-a71b-4349-80c5-547d56ac6c47.png",
    out: "screen-vision-promo.webp",
  },
];

const outDir = path.resolve(__dirname, "../client/public/images/landing");
fs.mkdirSync(outDir, { recursive: true });

for (const { in: name, out: outName } of map) {
  const input = path.join(base, name);
  if (!fs.existsSync(input)) {
    console.error("Missing:", input);
    process.exit(1);
  }
  const outPath = path.join(outDir, outName);
  const image = sharp(input);
  const meta = await image.metadata();
  const maxW = 1200;
  if (meta.width && meta.width > maxW) {
    await image
      .resize({ width: maxW, withoutEnlargement: true })
      .webp({ quality: 82, effort: 6 })
      .toFile(outPath);
  } else {
    await image.webp({ quality: 82, effort: 6 }).toFile(outPath);
  }
  const st = await fs.promises.stat(outPath);
  console.log(outName, "←", name.split("_").pop(), (st.size / 1024).toFixed(1) + " KB");
}
