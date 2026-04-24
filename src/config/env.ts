const requiredEnv = (value: string | undefined, name: string): string => {
  if (!value) {
    throw new Error(`${name} is not defined`);
  }
  return value;
};

export const env = {
  CLOUD_NAME: requiredEnv(process.env.CLOUD_NAME, "CLOUD_NAME"),
  API_KEY: requiredEnv(process.env.CLOUDINARY_API_KEY, "CLOUDINARY_API_KEY"),
  API_SECRET: requiredEnv(process.env.CLOUDINARY_API_SECRET, "CLOUDINARY_API_SECRET"),
};