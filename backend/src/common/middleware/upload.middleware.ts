import multer from "multer";
import type { RequestHandler } from "express";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

const uploadSingleFile: RequestHandler = upload.single("file");

export default uploadSingleFile;