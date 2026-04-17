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

app.use("/api/v1", jdRoutes);


export default app;