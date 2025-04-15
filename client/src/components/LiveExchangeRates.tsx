import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { ArrowUpIcon, ArrowDownIcon, RefreshCcwIcon } from "lucide-react";
import type { ExchangeRate } from "@shared/schema";

interface RateWithPrevious extends ExchangeRate {
  previousRate?: number;
  change?: number;
}

const REFRESH_INTERVAL = 15000; // 15 seconds, matching server update interval

const LiveExchangeRates: React.FC = () => {
  const [rates, setRates] = useState<RateWithPrevious[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const { toast } = useToast();

  const fetchRates = async () => {
    try {
      const response = await apiRequest("GET", "/api/exchange-rates/all", undefined);
      const newRates = await response.json();
      
      // Keep track of previous rates to show change direction
      setRates(prevRates => {
        return newRates.map((rate: ExchangeRate) => {
          const prevRate = prevRates.find(pr => pr.id === rate.id);
          return {
            ...rate,
            previousRate: prevRate?.rate,
            change: prevRate ? rate.rate - prevRate.rate : 0
          };
        });
      });
      
      setLastUpdated(new Date());
      setLoading(false);
    } catch (error) {
      console.error("Error fetching exchange rates:", error);
      toast({
        title: "Error",
        description: "Failed to load exchange rates. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Initial load and set up auto-refresh
  useEffect(() => {
    fetchRates();
    
    const interval = setInterval(() => {
      fetchRates();
    }, REFRESH_INTERVAL);
    
    return () => clearInterval(interval);
  }, []);

  // Filter for USD to other currencies only (to avoid showing too many rates)
  const filteredRates = rates.filter(rate => 
    rate.fromCurrency === "dUSD" && 
    rate.toCurrency !== "dUSD"
  );

  // Create an array of currencies for the top row
  const getTopCurrencies = () => {
    return filteredRates.slice(0, 4);
  };
  
  // Create an array of currencies for the bottom row
  const getBottomCurrencies = () => {
    return filteredRates.slice(4, 8);
  };

  const formatChangeIndicator = (change?: number) => {
    if (!change) return null;
    
    if (change > 0) {
      return <ArrowUpIcon className="h-3 w-3 text-green-500 inline ml-1" />;
    } else if (change < 0) {
      return <ArrowDownIcon className="h-3 w-3 text-red-500 inline ml-1" />;
    }
    return null;
  };

  return (
    <Card className="shadow-card bg-white">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg">Live Exchange Rates</CardTitle>
          <div className="flex items-center text-xs text-gray-500">
            {lastUpdated && (
              <>
                <RefreshCcwIcon className="h-3 w-3 mr-1" />
                <span>Updated {lastUpdated.toLocaleTimeString()}</span>
              </>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex justify-center py-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-2">
              {getTopCurrencies().map(rate => (
                <div key={rate.id} className="bg-gray-50 p-3 rounded-lg text-center">
                  <div className="font-medium text-xs text-gray-500">
                    {rate.fromCurrency} → {rate.toCurrency}
                  </div>
                  <div className="text-lg font-semibold">
                    {rate.rate.toFixed(4)}
                    {formatChangeIndicator(rate.change)}
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {getBottomCurrencies().map(rate => (
                <div key={rate.id} className="bg-gray-50 p-3 rounded-lg text-center">
                  <div className="font-medium text-xs text-gray-500">
                    {rate.fromCurrency} → {rate.toCurrency}
                  </div>
                  <div className="text-lg font-semibold">
                    {rate.rate.toFixed(4)}
                    {formatChangeIndicator(rate.change)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default LiveExchangeRates;