import { Worker } from "bullmq";

const worker = new Worker(
  "cv-processing",
  async (job) => {
    const { cvId } = job.data;

    console.log("Processing CV:", cvId);

    // 🔜 Later:
    // - fetch file
    // - parse PDF
    // - extract skills
    // - update DB
  },
  {
    connection: {
      host: "127.0.0.1",
      port: 6379
    }
  }
);

export default worker;