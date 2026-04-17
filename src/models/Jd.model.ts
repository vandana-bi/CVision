import mongoose, { Schema, Document } from "mongoose";

export interface IJD extends Document {
    jobTitle: string;
    department: string;
    fullJobDescription: string;
    requiredSkills: string[];
    minExperience: number;
    seniorityLevel: string;
    employmentType: string;
    createdAt: Date;
}

const jdSchema = new Schema<IJD>({
    jobTitle: {
        type: String,
        required: true,
        trim: true
    },
    department: {
        type: String,
        required: true,
        trim: true
    },
    fullJobDescription: {
        type: String,
        required: true
    },
    requiredSkills: {
        type: [String],
        // required: true
    },
    minExperience: {
        type: Number,
        required: true
    },
    seniorityLevel: {
        type: String,
        required: true,
        trim: true
    },
    employmentType: {
        type: String,
        required: true,
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const JD = mongoose.model<IJD>("JD", jdSchema);

export default JD;