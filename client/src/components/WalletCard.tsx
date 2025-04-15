
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocation } from "wouter";
import { formatCurrency } from "../utils/formatters";
import { useAppContext } from "../context/AppContext";
import AddFundsDialog from "./AddFundsDialog";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { Wallet } from "@shared/schema";

const WalletCard: React.FC = () => {
  const [_, setLocation] = useLocation();
  const { setActiveTab, wallets } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);

  const totalBalance = wallets.reduce((sum, wallet) => {
    // Convert all to USD for simplicity (you might want to use actual exchange rates)
    return sum + wallet.balance;
  }, 0);

  const handleTransferClick = () => {
    setActiveTab("transfer");
    setLocation("/transfer");
  };

  return (
    <Card className="bg-white shadow-card overflow-hidden">
        <CardContent className="p-6">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="w-full text-left"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-sm text-gray-500 mb-1">Total Balance (USD)</p>
                <h3 className="text-2xl font-semibold">
                  ${formatCurrency(totalBalance, "USD")}
                </h3>
              </div>
              <div className="h-8 w-8 rounded-full flex items-center justify-center bg-[#EBF5FF]">
                <span className="text-primary font-semibold text-xs">ALL</span>
              </div>
            </div>
          <div className="flex items-center">
              {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </div>
          </button>

          {isOpen && (
            <div className="mt-4 space-y-3 divide-y">
              {wallets.map(wallet => (
                <div key={wallet.id} className="pt-3 first:pt-0">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-sm font-medium">{wallet.currency}</span>
                      <p className="text-lg font-semibold">
                        {formatCurrency(wallet.balance, wallet.currency)}
                      </p>
                    </div>
                    <AddFundsDialog 
                      wallet={wallet}
                      triggerClassName="px-3 py-1 text-xs text-primary font-medium bg-[#EBF5FF] hover:bg-blue-100 border-none rounded"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex space-x-3 mt-6">
            <Button 
              variant="outline"
              className="flex-1 px-3 py-2 text-primary text-sm font-medium bg-[#EBF5FF] hover:bg-blue-100 border-none"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? 'Hide Details' : 'Show Details'}
            </Button>
            <Button 
              className="flex-1 px-3 py-2 text-white text-sm font-medium bg-primary hover:bg-blue-700"
              onClick={handleTransferClick}
            >
              Transfer
            </Button>
          </div>
        </CardContent>
      </Collapsible>
    </Card>
  );
};

export default WalletCard;
