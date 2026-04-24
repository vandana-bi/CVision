import mongoose, { Schema, Document } from "mongoose";

export interface ICV extends Document {
  sessionId: mongoose.Types.ObjectId;
  fileName: string;
  fileUrl: string;
  status: "uploading" | "uploaded" | "parsing" | "processed";
  parsedData?: any;
  createdAt: Date;
}

const cvSchema = new Schema<ICV>({
  sessionId: {
    type: Schema.Types.ObjectId,
    ref: "Session",
    required: true
  },
  fileName: {
    type: String,
    required: true
  },
  fileUrl: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ["uploading", "uploaded", "parsing", "processed"],
    default: "uploading"
  },
  parsedData: {
    type: Schema.Types.Mixed,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model<ICV>("CV", cvSchema);