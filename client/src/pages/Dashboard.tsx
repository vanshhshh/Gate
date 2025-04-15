import React from "react";
import { useAppContext } from "../context/AppContext";
import WalletCard from "../components/WalletCard";
import AddCurrencyCard from "../components/AddCurrencyCard";
import TransactionItem from "../components/TransactionItem";
import LiveExchangeRates from "../components/LiveExchangeRates";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

const Dashboard: React.FC = () => {
  const { wallets, transactions } = useAppContext();
  const [_, setLocation] = useLocation();
  
  // Get most recent 3 transactions for the recent activity section
  const recentTransactions = transactions.slice(0, 3);

  return (
    <div className="fade-in">
      {/* Wallets Section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-6">Your Wallets</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {wallets.map(wallet => (
            <WalletCard key={wallet.id} wallet={wallet} />
          ))}
          <AddCurrencyCard />
        </div>
      </div>
      
      {/* Live Exchange Rates Section */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-6">Live Exchange Rates</h2>
        <LiveExchangeRates />
      </div>
      
      {/* Recent Activity Section */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Recent Activity</h2>
          <Button 
            variant="link" 
            className="text-primary font-medium text-sm hover:underline p-0"
            onClick={() => setLocation("/activity")}
          >
            View All
          </Button>
        </div>
        
        <Card className="bg-white shadow-card overflow-hidden">
          <div className="divide-y divide-neutral">
            {recentTransactions.map(transaction => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
