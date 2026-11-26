
import { httpServerHandler } from "cloudflare:node";

const express = require("express");
const cors = require("cors");

const dashboardRoutes = require("./Routes/dashboardRoutes");

const app = express();

const whitelist = [
  "https://pod-listen.vercel.app",
  "http://localhost:5173",
  "https://podlisten-podcasts.vercel.app",
  "https://podlisten-podcasts.netlify.app",
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || whitelist.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    message: "PodListen API is running!",
    status: "success"
  });
});

app.use("/", dashboardRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

app.listen(3000);

export default httpServerHandler({ port: 3000 });
