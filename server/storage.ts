import {
  users,
  preferences,
  recommendations,
  chatMessages,
  type User,
  type InsertUser,
  type Preference,
  type InsertPreference,
  type Recommendation,
  type InsertRecommendation,
  type ChatMessage,
  type InsertChatMessage,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getPreferences(userId: string): Promise<Preference | undefined>;
  createOrUpdatePreferences(prefs: InsertPreference): Promise<Preference>;

  getAllRecommendations(): Promise<Recommendation[]>;
  getRecommendationsByIndustry(industry: string): Promise<Recommendation[]>;
  createRecommendation(rec: InsertRecommendation): Promise<Recommendation>;

  getChatMessages(limit?: number): Promise<ChatMessage[]>;
  createChatMessage(msg: InsertChatMessage): Promise<ChatMessage>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getPreferences(userId: string): Promise<Preference | undefined> {
    const [prefs] = await db
      .select()
      .from(preferences)
      .where(eq(preferences.userId, userId));
    return prefs || undefined;
  }

  async createOrUpdatePreferences(
    insertPrefs: InsertPreference
  ): Promise<Preference> {
    const existing = await this.getPreferences(insertPrefs.userId);

    if (existing) {
      const [updated] = await db
        .update(preferences)
        .set({
          categories: insertPrefs.categories,
          topics: insertPrefs.topics,
          updatedAt: new Date(),
        })
        .where(eq(preferences.userId, insertPrefs.userId))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(preferences)
        .values(insertPrefs)
        .returning();
      return created;
    }
  }

  async getAllRecommendations(): Promise<Recommendation[]> {
    return await db.select().from(recommendations).orderBy(desc(recommendations.createdAt));
  }

  async getRecommendationsByIndustry(
    industry: string
  ): Promise<Recommendation[]> {
    return await db
      .select()
      .from(recommendations)
      .where(eq(recommendations.industry, industry))
      .orderBy(desc(recommendations.createdAt));
  }

  async createRecommendation(
    insertRec: InsertRecommendation
  ): Promise<Recommendation> {
    const [rec] = await db.insert(recommendations).values(insertRec).returning();
    return rec;
  }

  async getChatMessages(limit: number = 50): Promise<ChatMessage[]> {
    return await db
      .select()
      .from(chatMessages)
      .orderBy(desc(chatMessages.timestamp))
      .limit(limit);
  }

  async createChatMessage(
    insertMsg: InsertChatMessage
  ): Promise<ChatMessage> {
    const [msg] = await db.insert(chatMessages).values(insertMsg).returning();
    return msg;
  }
}

export const storage = new DatabaseStorage();
