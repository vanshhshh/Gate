import React from "react";
import { ArrowDownIcon, ArrowUpIcon, PlusIcon } from "lucide-react";
import { 
  formatDate, 
  formatTime, 
  formatTransactionAmount,
  getTransactionColorClass,
  getTransactionBgColorClass
} from "../utils/formatters";
import type { Transaction } from "@shared/schema";

function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
}


interface TransactionItemProps {
  transaction: Transaction;
  showDate?: boolean;
}


const TransactionItem: React.FC<TransactionItemProps> = ({ 
  transaction, 
  showDate = true
}) => {
  const getTransactionIcon = () => {
    switch (transaction.type) {
      case 'receive':
        return <ArrowDownIcon className="h-5 w-5 text-secondary" />;
      case 'send':
        return <ArrowUpIcon className="h-5 w-5 text-destructive" />;
      case 'add':
        return <PlusIcon className="h-5 w-5 text-primary" />;
      case 'exchange':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-primary" viewBox="0 0 20 20" fill="currentColor">
            <path d="M8 5a1 1 0 100 2h5.586l-1.293 1.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L13.586 5H8zM12 15a1 1 0 100-2H6.414l1.293-1.293a1 1 0 10-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L6.414 15H12z" />
          </svg>
        );
      default:
        return <PlusIcon className="h-5 w-5 text-gray-500" />;
    }
  };
  const getAmountDisplay = () => {
    if (transaction.type === 'exchange' && transaction.convertedAmount) {
      const sourceCurrency = transaction.fromCurrency || '';
      const targetCurrency = transaction.toCurrency;
      
      return (
        <p className="font-semibold text-gray-600">
          {formatCurrency(transaction.amount, sourceCurrency)} → {formatCurrency(transaction.convertedAmount, targetCurrency)}
        </p>
      );
    }
    
    return (
      <p className={`font-semibold ${getTransactionColorClass(transaction.type)}`}>
        {formatTransactionAmount(transaction.amount, transaction.type, transaction.toCurrency)}
      </p>
    );
  };

  return (
    <div className="p-4 sm:p-6 flex items-center justify-between">
      <div className="flex items-center">
        <div className={`h-10 w-10 rounded-full ${getTransactionBgColorClass(transaction.type)} flex items-center justify-center mr-4`}>
          {getTransactionIcon()}
        </div>
        <div>
          <p className="font-medium">{transaction.description}</p>
          {showDate && (
            <p className="text-sm text-gray-500">
              {formatDate(transaction.date)} · {formatTime(transaction.date)}
            </p>
          )}
        </div>
      </div>
      <div className="text-right">
        {getAmountDisplay()}
        <p className="text-sm text-gray-500">
          {transaction.type === 'exchange' 
            ? `${transaction.fromCurrency} → ${transaction.toCurrency}`
            : transaction.toCurrency}
        </p>
      </div>
    </div>
  );
};

export default TransactionItem;
