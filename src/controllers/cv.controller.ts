import { Request, Response } from "express";
import { uploadCVsService } from "../services/cv.service";
import CV from "../models/Cv.model";

type Params = {
  sessionId: string;
};

export const uploadCVs = async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.body;
    const files = req.files as Express.Multer.File[];

    if (!sessionId) {
      return res.status(400).json({ message: "sessionId is required" });
    }

    if (!files || files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    const cvs = await uploadCVsService(files, sessionId);

    return res.status(201).json({
      message: "CVs uploaded successfully",
      data: cvs
    });

  } catch (err: any) {
    return res.status(500).json({
      message: err.message
    });
  }
};

export const getCVStatus = async (
  req: Request<Params, {}, Body>,
  res: Response
) => {
  const { sessionId } = req.params;

  const cvs = await CV.find({ sessionId });

  return res.json({
    data: cvs
  });
};