
import express from "express";

import {
  saveViewerSettings,
  getViewerSettings,
} from "../controller/settingsController.js";

import validateTokenAndFindUser from "../middleware/loginMiddleware.js";
import wrapAsync from "../utils/wrapAsync.js";

const router = express.Router();

router.post("/", validateTokenAndFindUser, wrapAsync(saveViewerSettings));
router.get("/", validateTokenAndFindUser, wrapAsync(getViewerSettings));

export default router;
