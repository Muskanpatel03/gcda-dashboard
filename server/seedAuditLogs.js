// seedAuditLogs.js
const mongoose = require("mongoose");
const AuditLog = require("./models/AuditLog");

// Connect to your MongoDB database
mongoose.connect("mongodb://localhost:27017/gcda", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log("MongoDB connected for seeding audit logs");
})
.catch(err => console.error("MongoDB connection error", err));

const logs = [
  {
    user: "admin@gcda.com",
    role: "Admin",
    module: "User",
    action: "Created a new user",
    timestamp: new Date("2025-08-04T12:30:00Z")
  },
  {
    user: "analyst@gcda.com",
    role: "Analyst",
    module: "DSAR",
    action: "Resolved DSAR Request #1234",
    timestamp: new Date("2025-08-04T14:00:00Z")
  },
  {
    user: "admin@gcda.com",
    role: "Admin",
    module: "Policy",
    action: "Uploaded GCDA Acceptable Use Policy",
    timestamp: new Date("2025-08-03T09:45:00Z")
  },
  {
    user: "viewer@gcda.com",
    role: "Viewer",
    module: "Audit",
    action: "Viewed audit logs",
    timestamp: new Date("2025-08-03T17:20:00Z")
  },
  {
    user: "admin@gcda.com",
    role: "Admin",
    module: "User",
    action: "Deleted user analyst@gcda.com",
    timestamp: new Date("2025-08-05T08:15:00Z")
  }
];

async function seed() {
  try {
    await AuditLog.deleteMany({});
    await AuditLog.insertMany(logs);
    console.log("✅ Audit logs seeded successfully.");
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding audit logs:", error);
    process.exit(1);
  }
}

seed();
