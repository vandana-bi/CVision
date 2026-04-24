import cloudinary from "../config/cloudinary";

export const uploadToStorage = async (file: Express.Multer.File) => {
  return new Promise<{ fileUrl: string }>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: "raw", // for PDFs
        folder: "cvision/cvs"
      },
      (error, result) => {
        if (error) return reject(error);

        resolve({
          fileUrl: result?.secure_url as string
        });
      }
    );

    stream.end(file.buffer);
  });
};