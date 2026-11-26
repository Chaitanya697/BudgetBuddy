import { transactions, type Transaction, type InsertTransaction, users, type User, type InsertUser } from "@shared/schema";
import session from "express-session";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq, and } from "drizzle-orm";
import connectPg from "connect-pg-simple";
import pg from "pg";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Transaction methods
  getTransactions(userId: number): Promise<Transaction[]>;
  getTransactionById(id: number): Promise<Transaction | undefined>;
  createTransaction(transaction: InsertTransaction, userId: number): Promise<Transaction>;
  updateTransaction(id: number, transaction: Partial<InsertTransaction>): Promise<Transaction | undefined>;
  deleteTransaction(id: number): Promise<boolean>;

  // Session store
  sessionStore: session.Store;
}

export class PostgresStorage implements IStorage {
  private db;
  sessionStore: session.Store;

  constructor() {
    const PostgresStore = connectPg(session);
    
    const pool = new pg.Pool({
      connectionString: process.env.DATABASE_URL,
    });
    // Serverless Postgres (e.g. Neon) closes idle connections; drop them instead of crashing.
    pool.on("error", (err) => console.warn("idle database connection closed:", err.message));
    
    this.db = drizzle(postgres(process.env.DATABASE_URL!));
    this.sessionStore = new PostgresStore({
      pool,
      createTableIfMissing: true,
    });
  }

  async getUser(id: number): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await this.db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async getTransactions(userId: number): Promise<Transaction[]> {
    return await this.db.select().from(transactions).where(eq(transactions.userId, userId));
  }

  async getTransactionById(id: number): Promise<Transaction | undefined> {
    const result = await this.db.select().from(transactions).where(eq(transactions.id, id));
    return result[0];
  }

  async createTransaction(insertTransaction: InsertTransaction, userId: number): Promise<Transaction> {
    // Create the transaction data object with only valid fields
    const transactionData = {
      amount: insertTransaction.amount,
      type: insertTransaction.type,
      category: insertTransaction.category,
      date: insertTransaction.date,
      note: insertTransaction.note || null,
      userId
    };

    const result = await this.db.insert(transactions).values(transactionData).returning();
    return result[0];
  }

  async updateTransaction(id: number, transaction: Partial<InsertTransaction>): Promise<Transaction | undefined> {
    // Get existing transaction
    const existing = await this.getTransactionById(id);
    if (!existing) {
      return undefined;
    }

    // Create an update object with only valid fields
    const updateData: Record<string, any> = {};
    if (transaction.amount !== undefined) updateData.amount = transaction.amount;
    if (transaction.type !== undefined) updateData.type = transaction.type;
    if (transaction.category !== undefined) updateData.category = transaction.category;
    if (transaction.date !== undefined) updateData.date = transaction.date;
    if (transaction.note !== undefined) updateData.note = transaction.note || null;

    // Update transaction
    const result = await this.db.update(transactions)
      .set(updateData)
      .where(eq(transactions.id, id))
      .returning();

    return result[0];
  }

  async deleteTransaction(id: number): Promise<boolean> {
    const result = await this.db.delete(transactions).where(eq(transactions.id, id)).returning();
    return result.length > 0;
  }
}

export const storage = new PostgresStorage();
