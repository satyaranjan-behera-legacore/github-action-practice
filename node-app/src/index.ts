
import express from "express";

const app = express();

// Convert environment variable into a number
const PORT = Number(process.env.PORT) || 3001;

app.get("/", (req, res) => {
  res.send("Welcome! Node.js ci/cd pipeline application is running successfully.");
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        message: "Application is running"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
