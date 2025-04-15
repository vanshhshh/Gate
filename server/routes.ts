import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTransactionSchema, insertWalletSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // prefix all routes with /api
  
  // Get all wallets
  app.get("/api/wallets", async (req, res) => {
    try {
      const wallets = await storage.getWallets();
      res.json(wallets);
    } catch (error) {
      res.status(500).json({ message: "Failed to get wallets" });
    }
  });

  // Get wallet by currency
  app.get("/api/wallets/:currency", async (req, res) => {
    try {
      const { currency } = req.params;
      const wallet = await storage.getWalletByCurrency(currency);
      
      if (!wallet) {
        return res.status(404).json({ message: `Wallet with currency ${currency} not found` });
      }
      
      res.json(wallet);
    } catch (error) {
      res.status(500).json({ message: "Failed to get wallet" });
    }
  });

  // Get all transactions
  app.get("/api/transactions", async (req, res) => {
    try {
      const transactions = await storage.getTransactions();
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ message: "Failed to get transactions" });
    }
  });

  // Get exchange rate
  app.get("/api/exchange-rates", async (req, res) => {
    try {
      const { fromCurrency, toCurrency } = req.query;
      
      if (typeof fromCurrency !== 'string' || typeof toCurrency !== 'string') {
        return res.status(400).json({ message: "fromCurrency and toCurrency query parameters are required" });
      }
      
      const rate = await storage.getExchangeRate(fromCurrency, toCurrency);
      
      if (!rate) {
        return res.status(404).json({ message: `Exchange rate for ${fromCurrency} to ${toCurrency} not found` });
      }
      
      res.json(rate);
    } catch (error) {
      res.status(500).json({ message: "Failed to get exchange rate" });
    }
  });
  
  // Get all exchange rates
  app.get("/api/exchange-rates/all", async (req, res) => {
    try {
      const rates = await storage.getExchangeRates();
      res.json(rates);
    } catch (error) {
      res.status(500).json({ message: "Failed to get exchange rates" });
    }
  });

  // Create a new transaction (for transfers)
  app.post("/api/transactions", async (req, res) => {
    try {
      const transactionData = insertTransactionSchema.parse(req.body);
      
      // Get source and destination wallets
      let sourceWallet = null;
      if (transactionData.fromCurrency) {
        sourceWallet = await storage.getWalletByCurrency(transactionData.fromCurrency);
        if (!sourceWallet) {
          return res.status(404).json({ message: `Source wallet with currency ${transactionData.fromCurrency} not found` });
        }
      }
      
      const destinationWallet = await storage.getWalletByCurrency(transactionData.toCurrency);
      if (!destinationWallet) {
        return res.status(404).json({ message: `Destination wallet with currency ${transactionData.toCurrency} not found` });
      }

      // Handle different transaction types
      if (transactionData.type === "send" && sourceWallet) {
        // Check if enough balance
        if (sourceWallet.balance < transactionData.amount) {
          return res.status(400).json({ message: "Insufficient balance for transfer" });
        }
        
        // Update source wallet balance
        const newSourceBalance = sourceWallet.balance - transactionData.amount;
        await storage.updateWalletBalance(sourceWallet.id, newSourceBalance);
      } 
      else if (transactionData.type === "receive" || transactionData.type === "add") {
        // Update destination wallet balance
        const newDestBalance = destinationWallet.balance + transactionData.amount;
        await storage.updateWalletBalance(destinationWallet.id, newDestBalance);
      }
      else if (transactionData.type === "exchange" && sourceWallet) {
        // Check if enough balance
        if (sourceWallet.balance < transactionData.amount) {
          return res.status(400).json({ message: "Insufficient balance for exchange" });
        }
        
        // Update source wallet balance
        const newSourceBalance = sourceWallet.balance - transactionData.amount;
        await storage.updateWalletBalance(sourceWallet.id, newSourceBalance);
        
        // Update destination wallet balance
        const newDestBalance = destinationWallet.balance + (transactionData.convertedAmount || 0);
        await storage.updateWalletBalance(destinationWallet.id, newDestBalance);
      }

      // Create transaction record
      const transaction = await storage.createTransaction(transactionData);
      res.status(201).json(transaction);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid transaction data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create transaction" });
    }
  });

  // Add a new wallet
  app.post("/api/wallets", async (req, res) => {
    try {
      const walletData = insertWalletSchema.parse(req.body);
      
      // Check if wallet with currency already exists
      const existing = await storage.getWalletByCurrency(walletData.currency);
      if (existing) {
        return res.status(400).json({ message: `Wallet with currency ${walletData.currency} already exists` });
      }
      
      const wallet = await storage.createWallet(walletData);
      res.status(201).json(wallet);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid wallet data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create wallet" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
