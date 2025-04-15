import React, { createContext, useState, useContext, useEffect } from "react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Wallet, Transaction, ExchangeRate } from "@shared/schema";

interface AppContextType {
  wallets: Wallet[];
  transactions: Transaction[];
  isLoading: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  getExchangeRate: (from: string, to: string) => Promise<number | null>;
  createTransaction: (transactionData: any) => Promise<Transaction | null>;
  refreshData: () => Promise<void>;
  isAuthenticated: boolean;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Added authentication state
  const { toast } = useToast();

  const fetchWallets = async (): Promise<Wallet[]> => {
    try {
      const response = await apiRequest("GET", "/api/wallets", undefined);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching wallets:", error);
      toast({
        title: "Error",
        description: "Failed to load wallet data. Please try again.",
        variant: "destructive",
      });
      return [];
    }
  };

  const fetchTransactions = async (): Promise<Transaction[]> => {
    try {
      const response = await apiRequest("GET", "/api/transactions", undefined);
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching transactions:", error);
      toast({
        title: "Error",
        description: "Failed to load transaction data. Please try again.",
        variant: "destructive",
      });
      return [];
    }
  };

  const refreshData = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const [walletsData, transactionsData] = await Promise.all([
        fetchWallets(),
        fetchTransactions(),
      ]);

      setWallets(walletsData);
      setTransactions(transactionsData);
    } catch (error) {
      console.error("Error refreshing data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getExchangeRate = async (from: string, to: string): Promise<number | null> => {
    try {
      const response = await apiRequest(
        "GET", 
        `/api/exchange-rates?fromCurrency=${from}&toCurrency=${to}`, 
        undefined
      );
      const data: ExchangeRate = await response.json();
      return data.rate;
    } catch (error) {
      console.error("Error fetching exchange rate:", error);
      toast({
        title: "Error",
        description: `Failed to get exchange rate from ${from} to ${to}`,
        variant: "destructive",
      });
      return null;
    }
  };

  const createTransaction = async (transactionData: any): Promise<Transaction | null> => {
    try {
      const response = await apiRequest("POST", "/api/transactions", transactionData);
      const data = await response.json();
      await refreshData(); // Refresh data after transaction
      return data;
    } catch (error) {
      console.error("Error creating transaction:", error);
      toast({
        title: "Error",
        description: "Failed to complete transaction. Please try again.",
        variant: "destructive",
      });
      return null;
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const value = {
    wallets,
    transactions,
    isLoading,
    setIsLoading,
    isAuthenticated,  // Added authentication state to context
    setIsAuthenticated, // Added authentication state to context
    activeTab,
    setActiveTab,
    getExchangeRate,
    createTransaction,
    refreshData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};