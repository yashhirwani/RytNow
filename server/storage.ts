import { users, intents, type User, type InsertUser, type Intent, type InsertIntent } from "@shared/schema";
import { db } from "./db";
import { eq, gt, lt } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserInterests(userId: string, interests: string[]): Promise<void>;

  createIntent(intent: InsertIntent): Promise<Intent>;
  getActiveIntents(): Promise<Intent[]>;
  getIntent(id: string): Promise<Intent | undefined>;
  joinIntent(intentId: string, userId: string): Promise<Intent>;
  getUserIntents(userId: string): Promise<Intent[]>;
  deleteExpiredIntents(): Promise<void>;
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
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUserInterests(userId: string, interests: string[]): Promise<void> {
    await db
      .update(users)
      .set({ interests })
      .where(eq(users.id, userId));
  }

  async createIntent(insertIntent: InsertIntent): Promise<Intent> {
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 1);

    const [intent] = await db
      .insert(intents)
      .values({
        ...insertIntent,
        expiresAt,
      })
      .returning();
    return intent;
  }

  async getActiveIntents(): Promise<Intent[]> {
    const now = new Date();
    return await db
      .select()
      .from(intents)
      .where(gt(intents.expiresAt, now))
      .orderBy(intents.createdAt);
  }

  async getIntent(id: string): Promise<Intent | undefined> {
    const [intent] = await db.select().from(intents).where(eq(intents.id, id));
    return intent || undefined;
  }

  async joinIntent(intentId: string, userId: string): Promise<Intent> {
    const intent = await this.getIntent(intentId);
    if (!intent) {
      throw new Error("Intent not found");
    }

    const now = new Date();
    if (intent.expiresAt < now) {
      throw new Error("Intent has expired");
    }

    const joinedUserIds = intent.joinedUserIds || [];
    if (joinedUserIds.includes(userId)) {
      throw new Error("Already joined");
    }

    const [updatedIntent] = await db
      .update(intents)
      .set({
        joinedUserIds: [...joinedUserIds, userId],
        participantCount: intent.participantCount + 1,
      })
      .where(eq(intents.id, intentId))
      .returning();

    return updatedIntent;
  }

  async getUserIntents(userId: string): Promise<Intent[]> {
    return await db
      .select()
      .from(intents)
      .where(eq(intents.userId, userId))
      .orderBy(intents.createdAt);
  }

  async deleteExpiredIntents(): Promise<void> {
    const now = new Date();
    await db.delete(intents).where(lt(intents.expiresAt, now));
  }
}

export const storage = new DatabaseStorage();
