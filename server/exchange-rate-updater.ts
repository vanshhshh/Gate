import { storage } from "./storage";

// Small random fluctuation function for simulating real exchange rate changes
function getRandomFluctuation(baseRate: number): number {
  // Generate a random fluctuation between -0.5% and +0.5% of the base rate
  const fluctuationPercent = (Math.random() - 0.5) * 0.01; 
  return baseRate * fluctuationPercent;
}

// Update all exchange rates with small random fluctuations
async function updateAllExchangeRates(): Promise<void> {
  try {
    const rates = await storage.getExchangeRates();
    
    for (const rate of rates) {
      const fluctuation = getRandomFluctuation(rate.rate);
      const newRate = +(rate.rate + fluctuation).toFixed(6); // Limit to 6 decimal places
      await storage.updateExchangeRate(rate.id, newRate);
    }
    
    console.log(`Updated ${rates.length} exchange rates at ${new Date().toISOString()}`);
  } catch (error) {
    console.error("Error updating exchange rates:", error);
  }
}

// Initialize the exchange rate updater
export function startExchangeRateUpdater(intervalMs: number = 60000): NodeJS.Timeout {
  console.log(`Starting exchange rate updater with interval of ${intervalMs}ms`);
  
  // Update rates immediately on startup
  updateAllExchangeRates();
  
  // Then update at regular intervals
  return setInterval(updateAllExchangeRates, intervalMs);
}

// Stop the exchange rate updater
export function stopExchangeRateUpdater(timer: NodeJS.Timeout): void {
  clearInterval(timer);
  console.log("Exchange rate updater stopped");
}