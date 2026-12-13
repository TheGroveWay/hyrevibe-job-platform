require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");
const Application = require("../models/Application");

async function seed() {
  if (process.env.DEMO_SEED_CONFIRM !== "hyrevibe-demo" || !process.env.MONGODB_URI || !process.env.DEMO_PASSWORD || process.env.DEMO_PASSWORD.length < 12) {
    throw new Error("Set DEMO_SEED_CONFIRM=hyrevibe-demo, MONGODB_URI and a DEMO_PASSWORD of at least 12 characters.");
  }
  await mongoose.connect(process.env.MONGODB_URI, { dbName: "hyrevibe-demo" });
  const email = "portfolio.demo@example.invalid";
  if (await User.exists({ email })) throw new Error("Demo account already exists; no records changed.");
  const user = await User.create({
    firstName: "Jordan", lastName: "Demo", email,
    password: process.env.DEMO_PASSWORD,
    profile: {
      professionalTitle: "Junior Software Developer",
      professionalSummary: "Fictional candidate for the HyreVibe portfolio demonstration.",
      skills: ["React", "JavaScript", "SQL"],
      projects: [{ name: "Sample Inventory Dashboard", description: "Fictional project for demonstrating document generation.", technologies: ["React", "SQL"] }]
    }
  });
  await Application.insertMany([
    { user: user._id, company: "Example Studio", position: "Frontend Developer", status: "Interested", location: "Remote" },
    { user: user._id, company: "Sample Systems", position: "Junior Software Engineer", status: "Applied", location: "Toronto" },
    { user: user._id, company: "Demo Analytics", position: "Data Analyst", status: "Interview", location: "Remote" }
  ]);
  console.log("Fictional demo data created in hyrevibe-demo. Use the password supplied through the environment.");
}
seed().catch(error => { console.error(error.message); process.exitCode = 1; }).finally(() => mongoose.disconnect());
