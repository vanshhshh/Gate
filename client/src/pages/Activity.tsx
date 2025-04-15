import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { useAppContext } from "../context/AppContext";
import { formatDate, formatTime, formatTransactionAmount, getTransactionColorClass } from "../utils/formatters";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Activity: React.FC = () => {
  const { transactions, wallets } = useAppContext();
  const [currencyFilter, setCurrencyFilter] = useState<string>("all");
  const [timeFilter, setTimeFilter] = useState<string>("30");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 5;

  // Apply filters
  const filteredTransactions = transactions.filter(transaction => {
    // Currency filter
    if (currencyFilter !== "all") {
      if (transaction.type === "exchange") {
        if (transaction.fromCurrency !== currencyFilter && transaction.toCurrency !== currencyFilter) {
          return false;
        }
      } else if (transaction.toCurrency !== currencyFilter) {
        return false;
      }
    }
    
    // Time filter
    if (timeFilter !== "all") {
      const days = parseInt(timeFilter);
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - days);
      
      if (new Date(transaction.date) < cutoffDate) {
        return false;
      }
    }
    
    return true;
  });

  // Pagination
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-secondary";
      case "pending":
        return "bg-yellow-100 text-warning";
      case "failed":
        return "bg-red-100 text-destructive";
      default:
        return "bg-gray-100 text-gray-500";
    }
  };

  return (
    <div className="fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Transaction History</h2>
        <div className="flex space-x-2">
          <div className="relative">
            <Select 
              value={currencyFilter} 
              onValueChange={setCurrencyFilter}
            >
              <SelectTrigger className="py-2 pl-3 pr-8 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary appearance-none bg-white">
                <SelectValue placeholder="All Currencies" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Currencies</SelectItem>
                {wallets.map(wallet => (
                  <SelectItem key={wallet.id} value={wallet.currency}>
                    {wallet.currency}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="relative">
            <Select 
              value={timeFilter} 
              onValueChange={setTimeFilter}
            >
              <SelectTrigger className="py-2 pl-3 pr-8 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary appearance-none bg-white">
                <SelectValue placeholder="Last 30 Days" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">Last 30 Days</SelectItem>
                <SelectItem value="90">Last 90 Days</SelectItem>
                <SelectItem value="365">Last Year</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Card className="bg-white shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Currency</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedTransactions.map(transaction => (
                <tr key={transaction.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{formatDate(transaction.date)}</div>
                    <div className="text-sm text-gray-500">{formatTime(transaction.date)}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{transaction.description}</div>
                    <div className="text-sm text-gray-500 truncate max-w-xs">{transaction.note || ""}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {transaction.type === "exchange" 
                      ? `${transaction.fromCurrency} → ${transaction.toCurrency}`
                      : transaction.toCurrency}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    {transaction.type === "exchange" && transaction.convertedAmount ? (
                      <span className="text-gray-600">
                        {formatTransactionAmount(transaction.amount, "neutral", transaction.fromCurrency || "")} → {formatTransactionAmount(transaction.convertedAmount, "neutral", transaction.toCurrency)}
                      </span>
                    ) : (
                      <span className={getTransactionColorClass(transaction.type)}>
                        {formatTransactionAmount(transaction.amount, transaction.type, transaction.toCurrency)}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(transaction.status)}`}>
                      {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">
              Showing {Math.min(filteredTransactions.length, (currentPage - 1) * itemsPerPage + 1)} 
              {" - "}
              {Math.min(filteredTransactions.length, currentPage * itemsPerPage)} 
              {" of "}
              {filteredTransactions.length} transactions
            </div>
            
            <div className="flex space-x-2">
              <Button 
                variant="outline"
                className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-500 bg-white disabled:opacity-50"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => prev - 1)}
              >
                Previous
              </Button>
              <Button 
                variant="outline"
                className="px-3 py-1 border border-gray-300 rounded text-sm bg-white hover:bg-gray-50"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => prev + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Activity;
