import { pgTable, text, serial, integer, timestamp, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Wallet schema for multiple CBDC currencies
export const wallets = pgTable("wallets", {
  id: serial("id").primaryKey(),
  currency: text("currency").notNull(),  // e.g. "dUSD", "dINR"
  balance: real("balance").notNull().default(0),
  name: text("name").notNull(),  // Display name for the currency
  symbol: text("symbol").notNull(), // Currency symbol (e.g. "$", "₹")
});

export const insertWalletSchema = createInsertSchema(wallets).pick({
  currency: true,
  balance: true,
  name: true,
  symbol: true,
});

// Transaction schema for tracking money transfers
export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  date: timestamp("date").notNull().defaultNow(),
  description: text("description").notNull(),
  fromCurrency: text("from_currency"),  // Null if it's an "add funds" transaction
  toCurrency: text("to_currency").notNull(),
  amount: real("amount").notNull(),
  convertedAmount: real("converted_amount"),  // Null if not a conversion
  status: text("status").notNull().default("completed"),
  type: text("type").notNull(),  // "send", "receive", "exchange", "add"
  recipient: text("recipient"),  // Recipient name/address for transfers
  note: text("note"),  // Optional note for the transaction
});

export const insertTransactionSchema = createInsertSchema(transactions).pick({
  description: true,
  fromCurrency: true,
  toCurrency: true,
  amount: true,
  convertedAmount: true,
  status: true,
  type: true,
  recipient: true,
  note: true,
});

// Exchange rates schema
export const exchangeRates = pgTable("exchange_rates", {
  id: serial("id").primaryKey(),
  fromCurrency: text("from_currency").notNull(),
  toCurrency: text("to_currency").notNull(),
  rate: real("rate").notNull(),
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

export const insertExchangeRateSchema = createInsertSchema(exchangeRates).pick({
  fromCurrency: true,
  toCurrency: true,
  rate: true,
});

// Type definitions
export type Wallet = typeof wallets.$inferSelect;
export type InsertWallet = z.infer<typeof insertWalletSchema>;

export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;

export type ExchangeRate = typeof exchangeRates.$inferSelect;
export type InsertExchangeRate = z.infer<typeof insertExchangeRateSchema>;
