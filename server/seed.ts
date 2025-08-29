
import { db } from "./db";
import { users } from "@shared/schema";

async function seedDatabase() {
  console.log("Seeding database with dummy data...");
  
  try {
    // First, check if we already have data
    const existingUsers = await db.select().from(users);
    
    if (existingUsers.length > 0) {
      console.log("Database already contains data. Skipping seed.");
      return;
    }
    
    // Insert dummy data
    const dummyUsers = [
      {
        id: "user-1",
        fullName: "John Doe",
        roles: "Software Engineer, Product Manager",
        coreIndustry: "Technology",
        yearsOfExperience: 5,
        currentGpaAtIsb: "3.8",
        feedbackScore: "4.2",
      },
      {
        id: "user-2", 
        fullName: "Sarah Chen",
        roles: "Management Consultant, Strategy Analyst",
        coreIndustry: "Consulting",
        yearsOfExperience: 7,
        currentGpaAtIsb: "3.9",
        feedbackScore: "4.5",
      },
      {
        id: "user-3",
        fullName: "Michael Rodriguez", 
        roles: "Investment Banking Associate, Financial Analyst",
        coreIndustry: "Finance",
        yearsOfExperience: 4,
        currentGpaAtIsb: "3.7", 
        feedbackScore: "4.1",
      },
    ];
    
    await db.insert(users).values(dummyUsers);
    
    console.log("Database seeded successfully with", dummyUsers.length, "users");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}

// Check if this file is being run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => {
      console.log("Seed completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("Seed failed:", error);
      process.exit(1);
    });
}

export { seedDatabase };
