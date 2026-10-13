const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cookieParser());

// Allow local development and deployed frontend
app.use(
cors({
origin: [
"http://localhost:5173",
process.env.CLIENT_URL
].filter(Boolean),
credentials: true
})
);

// Root route
app.get("/", (req, res) => {
res.send("Interview AI Backend is running!");
});

// Import routes
const authRouter = require("./routes/auth.routes");
const interviewRouter = require("./routes/interview.routes");

// Register routes
app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);

module.exports = app;
