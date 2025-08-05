const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// Load .env variables
dotenv.config();

// Init app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files for uploaded PDFs (e.g., policies or DSARs)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.error("❌ MongoDB Connection Failed:", err));

// === Route Imports ===
const authRoutes = require("./routes/auth");
const alertsRoutes = require("./routes/alerts");
const edrRoutes = require("./routes/edr");
const vulnRoutes = require("./routes/vuln");
const privacyRoutes = require("./routes/privacy");
const auditlogRoutes = require("./routes/auditlog");
const reportRoutes = require("./routes/report");
const policiesRoutes = require("./routes/policies");
const userRoutes = require("./routes/userRoutes");
const dsarRoutes = require("./routes/dsar"); // ✅ DSAR route

// === API Routes ===
app.use("/api/auth", authRoutes);
app.use("/api/alerts", alertsRoutes);
app.use("/api/edr", edrRoutes);
app.use("/api/vuln", vulnRoutes);
app.use("/api/privacy", privacyRoutes);
app.use("/api/auditlog", auditlogRoutes);
app.use("/api/report", reportRoutes);
app.use("/api/policies", policiesRoutes);
app.use("/api/users", userRoutes);
app.use("/api/dsar", dsarRoutes); // ✅ DSAR API endpoint

// === Health check ===
app.get("/", (req, res) => {
  res.send("✅ GCDA Backend Running");
});

// === Start Server ===
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
