
import express from "express";
import { upload } from "../middleware/upload.js";
import { uploadModel } from "../controller/modelController.js";
import validateTokenAndFindUser from "../middleware/loginMiddleware.js"

const router = express.Router();

router.post("/upload",validateTokenAndFindUser, upload.single("model"), uploadModel);

export default router;
