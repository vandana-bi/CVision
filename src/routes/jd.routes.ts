import { Router } from "express";
import { createJD } from "../controllers/jd.controller";

const router = Router();

router.post("/jd", createJD);


export default router;