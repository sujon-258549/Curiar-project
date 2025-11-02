import express, { Request, Response } from "express";
import cors from "cors";
import { mainRouter } from "./router/router";

const app = express();
app.use(express.json());
app.use(cors());

app.use('/api', mainRouter)

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});
export default app;
