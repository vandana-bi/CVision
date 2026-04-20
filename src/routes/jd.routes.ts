import { Router } from "express";
import { createJD, addSkillToJD, removeSkillFromJD } from "../controllers/jd.controller";

const router = Router();

router.post("/jd", createJD);
router.patch("/jd/:jdId/add-skill", addSkillToJD);
router.patch("/jd/:jdId/remove-skill", removeSkillFromJD);

export default router;