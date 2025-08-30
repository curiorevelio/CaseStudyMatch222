import { type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, userData: Partial<User>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;

  constructor() {
    this.users = new Map();
    this.seedDummyData();
  }

  private seedDummyData() {
    const dummyUsers: User[] = [
      {
        id: "user-1",
        fullName: "John Doe",
        email: "john.doe@isb.edu",
        password: "password123",
        roles: "Software Engineer, Product Manager",
        coreIndustry: "Technology",
        yearsOfExperience: 5,
        currentGpaAtIsb: "3.8",
        feedbackScore: "4.2",
        createdAt: new Date(),
        modifiedAt: new Date(),
      },
      {
        id: "user-2",
        fullName: "Sarah Chen",
        email: "sarah.chen@isb.edu",
        password: "password123",
        roles: "Management Consultant, Strategy Analyst",
        coreIndustry: "Consulting",
        yearsOfExperience: 7,
        currentGpaAtIsb: "3.9",
        feedbackScore: "4.5",
        createdAt: new Date(),
        modifiedAt: new Date(),
      },
      {
        id: "user-3",
        fullName: "Michael Rodriguez",
        email: "michael.rodriguez@isb.edu",
        password: "password123",
        roles: "Investment Banking Associate, Financial Analyst",
        coreIndustry: "Finance",
        yearsOfExperience: 4,
        currentGpaAtIsb: "3.7",
        feedbackScore: "4.1",
        createdAt: new Date(),
        modifiedAt: new Date(),
      },
    ];

    dummyUsers.forEach(user => {
      this.users.set(user.id, user);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.fullName === username,
    );
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      id,
      fullName: insertUser.fullName,
      email: insertUser.email,
      password: insertUser.password,
      roles: insertUser.roles || null,
      coreIndustry: insertUser.coreIndustry || null,
      yearsOfExperience: insertUser.yearsOfExperience || null,
      currentGpaAtIsb: insertUser.currentGpaAtIsb || null,
      feedbackScore: null,
      createdAt: new Date(),
      modifiedAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, userData: Partial<User>): Promise<User | undefined> {
    const existingUser = this.users.get(id);
    if (!existingUser) {
      return undefined;
    }

    const updatedUser: User = {
      ...existingUser,
      ...userData,
      modifiedAt: new Date(),
    };

    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }
}

export const storage = new MemStorage();
