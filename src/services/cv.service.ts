import CV from "../models/Cv.model";
import Session from "../models/Session.model";
import { uploadToStorage } from "./storage.service";
import { cvQueue } from "../bullmq/cv.queue";

export const uploadCVsService = async (
  files: Express.Multer.File[],
  sessionId: string
) => {
  const session = await Session.findById(sessionId);

  if (!session) {
    throw new Error("Session not found");
  }

  const uploadedCVs = [];

  for (const file of files) {
    // 1. Upload to storage
    const { fileUrl } = await uploadToStorage(file);

    // 2. Create DB record
    const cv = await CV.create({
      sessionId,
      fileName: file.originalname,
      fileUrl,
      status: "uploaded"
    });

    // ✅ Trigger async job
    await cvQueue.add("process-cv", {
      cvId: cv._id
    });

    uploadedCVs.push(cv);
  }

  // 3. Update session stats
  session.totalCVs += files.length;
  session.uploadedCVs += files.length;

  await session.save();

  return uploadedCVs;
};