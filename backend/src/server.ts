import express from "express";
import cors from "cors";
import { envConfig } from "./config/env.config";
import mainRouter from "./middleware/api.middleware";

const app = express();
const PORT = envConfig.PORT;

app.use(cors());
app.use(express.json());
app.use("/api", mainRouter);

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});
