import { Request, Response } from "express";
import { createJDSchema } from "../utils/joi.validation";
import { createJDService, removeSkillFromJDService, addSkillToJDService } from "../services/jd.service";

type Params = {
    jdId: string;
};

type Body = {
    skill: string;
};

export const createJD = async (req: Request, res: Response) => {
    try {
        const { error, value } = createJDSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                message: error.message
            });
        }

        const { jd, autoExtractedSkills } = await createJDService(value);

        return res.status(201).json({
            message: "JD created successfully",
            data: jd,
            autoExtractedSkills // send to UI for highlighting
        });

    } catch (err: any) {
        return res.status(500).json({
            message: err.message || "Internal Server Error"
        });
    }
};


export const addSkillToJD = async (
    req: Request<Params, {}, Body>,
    res: Response
) => {
    try {
        const { jdId } = req.params;
        const { skill } = req.body;

        if (!skill) {
            return res.status(400).json({ message: "Skill is required" });
        }

        const updatedJD = await addSkillToJDService(jdId, skill);

        return res.status(200).json({
            message: "Skill added successfully",
            data: updatedJD
        });

    } catch (err: any) {
        return res.status(500).json({
            message: err.message
        });
    }
};


export const removeSkillFromJD = async (
    req: Request<Params, {}, Body>,
    res: Response
) => {
    try {
        const { jdId } = req.params;
        const { skill } = req.body;

        if (!skill) {
            return res.status(400).json({ message: "Skill is required" });
        }

        const updatedJD = await removeSkillFromJDService(jdId, skill);

        return res.status(200).json({
            message: "Skill removed successfully",
            data: updatedJD
        });

    } catch (err: any) {
        return res.status(500).json({
            message: err.message
        });
    }
};
