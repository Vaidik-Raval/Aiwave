import multer from "multer";
import path from "path";
import fs from "fs";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const folder =
      file.fieldname === "audio" ? "uploads/audio" : "uploads/thumbnails";
    fs.mkdirSync(folder, { recursive: true });
    cb(null, folder);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname); // e.g. .jpg, .mp3
    const safeBaseName = path
      .basename(file.originalname, ext)
      .replace(/\s+/g, "-") // Replace spaces with dashes
      .replace(/[^\w\-]/g, "") // Remove special chars
      .toLowerCase();

    const uniqueName = `${Date.now()}-${safeBaseName}${ext}`;
    cb(null, uniqueName);
  },
});

export const upload = multer({ storage });
