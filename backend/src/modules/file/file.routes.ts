import { Router } from "express";
import * as fileController from "./file.controller.js";
import { authenticateUser } from "../auth/auth.middleware.js";
import upload from "../../common/middleware/upload.middleware.js";
import { shareFileSchema } from "./file.schema.js";
import validate from "../../common/middleware/validate.js";

const router: Router = Router();

router.post("/upload",authenticateUser,upload, fileController.upload);

router.get("/",authenticateUser,fileController.getFiles);
router.get("/:id",authenticateUser,fileController.getFileById);

router.get("/download/:id",authenticateUser,fileController.downloadFile);
router.delete("/delete/:id",authenticateUser,fileController.deleteFile);

router.patch("/update/:id",authenticateUser,fileController.updateFile);
router.post("/:id/share", authenticateUser, validate(shareFileSchema),fileController.shareFile
);

export { router as fileRoutes };