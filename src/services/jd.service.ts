import JD, { IJD } from "../models/Jd.model";
import skillsList from "../data/skills.json";

const skills = skillsList as string[];

// 🔍 Normalize text
const normalizeText = (text: string) => {
    return text.toLowerCase();
};

// 🔍 Extract skills from JD description
const extractSkillsFromDescription = (description: string): string[] => {
    const normalizedDesc = description.toLowerCase();

    return (skillsList as string[]).filter((skill) => {
        const regex = new RegExp(`\\b${skill.toLowerCase()}\\b`, "i");
        return regex.test(normalizedDesc);
    });
};

// 🔄 Merge + deduplicate skills
const mergeSkills = (autoSkills: string[], userSkills: string[]) => {
    const combined = [...autoSkills, ...userSkills];

    return Array.from(new Set(combined.map((s) => s.toLowerCase())));
};

// 🚀 MAIN SERVICE
export const createJDService = async (data: Partial<IJD>) => {
    const {
        fullJobDescription,
        requiredSkills = []
    } = data;

    // ✅ 1. Auto extract skills
    const autoExtractedSkills = extractSkillsFromDescription(
        fullJobDescription as string
    );

    // ✅ 2. Merge with user-provided skills
    const finalSkills = mergeSkills(
        autoExtractedSkills,
        requiredSkills
    );

    // ✅ 3. Save to DB
    const jd = await JD.create({
        ...data,
        requiredSkills: finalSkills
    });

    return {
        jd,
        autoExtractedSkills // useful for UI display
    };
};

export const addSkillToJDService = async (
    jdId: string,
    skill: string
) => {
    const normalizedSkill = skill.toLowerCase().trim();

    const jd = await JD.findById(jdId);

    if (!jd) {
        throw new Error("JD not found");
    }

    // avoid duplicates
    if (!jd.requiredSkills.includes(normalizedSkill)) {
        jd.requiredSkills.push(normalizedSkill);
        await jd.save();
    }

    return jd;
};

export const removeSkillFromJDService = async (
    jdId: string,
    skill: string
) => {
    const normalizedSkill = skill.toLowerCase().trim();

    const jd = await JD.findById(jdId);

    if (!jd) {
        throw new Error("JD not found");
    }

    jd.requiredSkills = jd.requiredSkills.filter(
        (s) => s.toLowerCase() !== normalizedSkill
    );

    await jd.save();

    return jd;
};