import { Router } from "express";
import { uploadCVs } from "../controllers/cv.controller";
import { upload } from "../middlewares/upload.middleware";

const router = Router();

router.post("/cv/upload", upload.array("files"), uploadCVs);

export default router;