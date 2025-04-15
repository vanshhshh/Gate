import { 
  wallets, type Wallet, type InsertWallet,
  transactions, type Transaction, type InsertTransaction,
  exchangeRates, type ExchangeRate, type InsertExchangeRate
} from "@shared/schema";

export interface IStorage {
  // Wallet operations
  getWallets(): Promise<Wallet[]>;
  getWallet(id: number): Promise<Wallet | undefined>;
  getWalletByCurrency(currency: string): Promise<Wallet | undefined>;
  createWallet(wallet: InsertWallet): Promise<Wallet>;
  updateWalletBalance(id: number, balance: number): Promise<Wallet | undefined>;

  // Transaction operations
  getTransactions(): Promise<Transaction[]>;
  getTransaction(id: number): Promise<Transaction | undefined>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;

  // Exchange rate operations
  getExchangeRates(): Promise<ExchangeRate[]>;
  getExchangeRate(fromCurrency: string, toCurrency: string): Promise<ExchangeRate | undefined>;
  createExchangeRate(rate: InsertExchangeRate): Promise<ExchangeRate>;
  updateExchangeRate(id: number, rate: number): Promise<ExchangeRate | undefined>;
}

export class MemStorage implements IStorage {
  private wallets: Map<number, Wallet>;
  private transactions: Map<number, Transaction>;
  private exchangeRates: Map<number, ExchangeRate>;
  
  private walletId: number;
  private transactionId: number;
  private exchangeRateId: number;

  constructor() {
    this.wallets = new Map();
    this.transactions = new Map();
    this.exchangeRates = new Map();
    
    this.walletId = 1;
    this.transactionId = 1;
    this.exchangeRateId = 1;

    // Initialize with default data
    this.initializeData();
  }

  private initializeData() {
    // Add default wallets
    this.createWallet({
      currency: "dUSD",
      balance: 4285.75,
      name: "Digital US Dollar",
      symbol: "$"
    });
    
    this.createWallet({
      currency: "dINR",
      balance: 52390.62,
      name: "Digital Indian Rupee",
      symbol: "₹"
    });

    // Add default exchange rates
    this.createExchangeRate({
      fromCurrency: "dUSD",
      toCurrency: "dINR",
      rate: 82.14
    });

    this.createExchangeRate({
      fromCurrency: "dINR",
      toCurrency: "dUSD",
      rate: 0.012175
    });

    // Add sample transactions
    this.createTransaction({
      description: "Received from John D.",
      fromCurrency: null,
      toCurrency: "dUSD",
      amount: 250.00,
      convertedAmount: null,
      status: "completed",
      type: "receive",
      recipient: "John D.",
      note: "Payment for consulting services"
    });

    this.createTransaction({
      description: "Sent to Maria S.",
      fromCurrency: "dINR",
      toCurrency: "dINR",
      amount: 1240.50,
      convertedAmount: null,
      status: "completed",
      type: "send",
      recipient: "Maria S.",
      note: "Monthly rent payment"
    });

    this.createTransaction({
      description: "Added Funds",
      fromCurrency: null,
      toCurrency: "dUSD",
      amount: 1000.00,
      convertedAmount: null,
      status: "completed",
      type: "add",
      recipient: null,
      note: "Bank transfer"
    });

    this.createTransaction({
      description: "Currency Exchange",
      fromCurrency: "dUSD",
      toCurrency: "dINR",
      amount: 500.00,
      convertedAmount: 41070.00,
      status: "completed",
      type: "exchange",
      recipient: null,
      note: "dUSD to dINR"
    });

    this.createTransaction({
      description: "Sent to Alex P.",
      fromCurrency: "dUSD",
      toCurrency: "dUSD",
      amount: 320.75,
      convertedAmount: null,
      status: "completed",
      type: "send",
      recipient: "Alex P.",
      note: "Invoice #INV-2023-056"
    });
  }

  // Wallet operations
  async getWallets(): Promise<Wallet[]> {
    return Array.from(this.wallets.values());
  }

  async getWallet(id: number): Promise<Wallet | undefined> {
    return this.wallets.get(id);
  }

  async getWalletByCurrency(currency: string): Promise<Wallet | undefined> {
    return Array.from(this.wallets.values()).find(
      (wallet) => wallet.currency === currency
    );
  }

  async createWallet(wallet: InsertWallet): Promise<Wallet> {
    const id = this.walletId++;
    const newWallet: Wallet = { id, ...wallet };
    this.wallets.set(id, newWallet);
    return newWallet;
  }

  async updateWalletBalance(id: number, balance: number): Promise<Wallet | undefined> {
    const wallet = this.wallets.get(id);
    if (wallet) {
      const updatedWallet = { ...wallet, balance };
      this.wallets.set(id, updatedWallet);
      return updatedWallet;
    }
    return undefined;
  }

  // Transaction operations
  async getTransactions(): Promise<Transaction[]> {
    return Array.from(this.transactions.values())
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  async getTransaction(id: number): Promise<Transaction | undefined> {
    return this.transactions.get(id);
  }

  async createTransaction(transaction: InsertTransaction): Promise<Transaction> {
    const id = this.transactionId++;
    const newTransaction: Transaction = { 
      id, 
      date: new Date(),
      ...transaction 
    };
    this.transactions.set(id, newTransaction);
    return newTransaction;
  }

  // Exchange rate operations
  async getExchangeRates(): Promise<ExchangeRate[]> {
    return Array.from(this.exchangeRates.values());
  }

  async getExchangeRate(fromCurrency: string, toCurrency: string): Promise<ExchangeRate | undefined> {
    return Array.from(this.exchangeRates.values()).find(
      (rate) => rate.fromCurrency === fromCurrency && rate.toCurrency === toCurrency
    );
  }

  async createExchangeRate(rate: InsertExchangeRate): Promise<ExchangeRate> {
    const id = this.exchangeRateId++;
    const newRate: ExchangeRate = { 
      id,
      lastUpdated: new Date(),
      ...rate 
    };
    this.exchangeRates.set(id, newRate);
    return newRate;
  }

  async updateExchangeRate(id: number, rate: number): Promise<ExchangeRate | undefined> {
    const exchangeRate = this.exchangeRates.get(id);
    if (exchangeRate) {
      const updatedRate: ExchangeRate = { 
        ...exchangeRate, 
        rate,
        lastUpdated: new Date()
      };
      this.exchangeRates.set(id, updatedRate);
      return updatedRate;
    }
    return undefined;
  }
}

export const storage = new MemStorage();
