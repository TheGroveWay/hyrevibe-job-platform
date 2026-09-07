const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const applicationRoutes = require("./routes/applicationRoutes");
const coverLetterRoutes = require("./routes/coverLetterRoutes");
const resumeRoutes = require("./routes/resumeRoutes");

const connectDatabase = require("./config/db");
const authRoutes = require("./routes/authRoutes");

dotenv.config();

connectDatabase();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "HyreVibe API is running!",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/cover-letters", coverLetterRoutes);
app.use("/api/resumes", resumeRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: "API route not found.",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

