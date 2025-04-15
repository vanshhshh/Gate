// Currency formatting
export function formatCurrency(
  amount: number, 
  currency: string, 
  symbol?: string
): string {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'decimal',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  
  const formattedAmount = formatter.format(amount);
  
  if (symbol) {
    return `${symbol}${formattedAmount}`;
  }
  
  // Default symbols by currency if not provided
  switch (currency) {
    case 'dUSD':
      return `$${formattedAmount}`;
    case 'dINR':
      return `₹${formattedAmount}`;
    default:
      return formattedAmount;
  }
}

// Date formatting
export function formatDate(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// Time formatting
export function formatTime(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

// Format amount with transaction type (for displaying in list)
export function formatTransactionAmount(
  amount: number,
  type: string,
  currency: string,
  symbol?: string
): string {
  const prefix = type === 'send' ? '−' : type === 'receive' || type === 'add' ? '+' : '';
  return `${prefix}${formatCurrency(amount, currency, symbol)}`;
}

// Get color class based on transaction type
export function getTransactionColorClass(type: string): string {
  switch (type) {
    case 'receive':
    case 'add':
      return 'text-secondary';
    case 'send':
      return 'text-destructive';
    case 'exchange':
      return 'text-primary';
    default:
      return 'text-foreground';
  }
}

// Get background color class based on transaction type
export function getTransactionBgColorClass(type: string): string {
  switch (type) {
    case 'receive':
    case 'add':
      return 'bg-green-100';
    case 'send':
      return 'bg-red-100';
    case 'exchange':
      return 'bg-blue-100';
    default:
      return 'bg-gray-100';
  }
}
