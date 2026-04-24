import express from "express";
import cors from "cors";
import jdRoutes from "./routes/jd.routes";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: "*"
}));

app.use((req, res, next) => {
  console.log(`Request: ${req.method} ${req.url}`);
  next();
});

app.use((err: any, req: any, res: any, next: any) => {
  if (err.message === "Only PDF files are allowed") {
    return res.status(400).json({ message: err.message });
  }
  next(err);
});

app.use("/api/v1", jdRoutes);


export default app;