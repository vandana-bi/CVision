import mongoose, { Schema, Document } from "mongoose";

export interface ISession extends Document {
  jdId: mongoose.Types.ObjectId;
  totalCVs: number;
  uploadedCVs: number;
  status: "active" | "processing" | "completed";
  createdAt: Date;
}

const sessionSchema = new Schema<ISession>({
  jdId: {
    type: Schema.Types.ObjectId,
    ref: "JD",
    required: true
  },
  totalCVs: {
    type: Number,
    default: 0
  },
  uploadedCVs: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ["active", "processing", "completed"],
    default: "active"
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model<ISession>("Session", sessionSchema);