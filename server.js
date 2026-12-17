import express from "express";
import { weatherRoute } from "./route/weatherRoute.js";
import { newsRoute } from "./route/newsRoute.js";
import cors from "cors";

const app = express();
const PORT = 8080;

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "http://localhost:4173/",
    "https://tian-qi-vite.vercel.app/",
  ],
};

app.use(cors(corsOptions));

app.use("/api/weather", weatherRoute);

app.use("/api/news", newsRoute);

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Proxy Server running on http://localhost:${PORT}`);
  });
}

export default app;
