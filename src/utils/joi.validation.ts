import Joi from "joi";

export const createJDSchema = Joi.object({
    jobTitle: Joi.string()
        .min(3)
        .required(),

    department: Joi.string()
        .min(2)
        .required(),

    fullJobDescription: Joi.string()
        .min(20)
        .required(),

    requiredSkills: Joi.array()
        .items(Joi.string().min(1)),
    // .min(1)
    // .required(),

    minExperience: Joi.number()
        .min(0)
        .required(),

    seniorityLevel: Joi.string()
        .valid("junior", "mid", "senior", "lead")
        .required(),

    employmentType: Joi.string()
        .valid("full-time", "part-time", "contract", "internship")
        .required()
});