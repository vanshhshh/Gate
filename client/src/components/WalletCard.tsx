import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocation } from "wouter";
import { formatCurrency } from "../utils/formatters";
import { useAppContext } from "../context/AppContext";
import AddFundsDialog from "./AddFundsDialog";
import type { Wallet } from "@shared/schema";

interface WalletCardProps {
  wallet: Wallet;
}

const WalletCard: React.FC<WalletCardProps> = ({ wallet }) => {
  const [_, setLocation] = useLocation();
  const { setActiveTab } = useAppContext();

  const handleTransferClick = () => {
    setActiveTab("transfer");
    setLocation("/transfer");
  };

  return (
    <Card className="bg-white shadow-card overflow-hidden">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <p className="text-sm text-gray-500 mb-1">Balance</p>
            <h3 className="text-2xl font-semibold">
              <span className="text-sm font-medium mr-1">{wallet.currency}</span>
              {formatCurrency(wallet.balance, wallet.currency)}
            </h3>
          </div>
          <div className="h-8 w-8 rounded-full flex items-center justify-center bg-[#EBF5FF]">
            <span className="text-primary font-semibold text-xs">{wallet.currency}</span>
          </div>
        </div>
        <div className="flex space-x-3 mt-6">
          <AddFundsDialog 
            wallet={wallet}
            triggerClassName="flex-1 px-3 py-2 text-primary text-sm font-medium bg-[#EBF5FF] hover:bg-blue-100 border-none"
          />
          <Button 
            className="flex-1 px-3 py-2 text-white text-sm font-medium bg-primary hover:bg-blue-700"
            onClick={handleTransferClick}
          >
            Transfer
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default WalletCard;
