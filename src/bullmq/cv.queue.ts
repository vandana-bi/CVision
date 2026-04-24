import { Queue } from "bullmq";

export const cvQueue = new Queue("cv-processing", {
  connection: {
    host: "127.0.0.1",
    port: 6379
  }
});