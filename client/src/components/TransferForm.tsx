import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { 
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "../utils/formatters";
import { useAppContext } from "../context/AppContext";
import { ArrowUpIcon } from "lucide-react";

const formSchema = z.object({
  fromCurrency: z.string().min(1, "Please select source currency"),
  toCurrency: z.string().min(1, "Please select destination currency"),
  recipient: z.string().min(3, "Recipient is required"),
  amount: z.number().positive("Amount must be positive"),
  note: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const TransferForm: React.FC = () => {
  const { wallets, getExchangeRate, createTransaction } = useAppContext();
  const { toast } = useToast();
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);
  const [amountInSourceCurrency, setAmountInSourceCurrency] = useState<number>(0);
  const [amountInTargetCurrency, setAmountInTargetCurrency] = useState<number>(0);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fromCurrency: "",
      toCurrency: "",
      recipient: "",
      amount: 0,
      note: "",
    },
  });

  // Watch for changes to calculate exchange
  const fromCurrency = form.watch("fromCurrency");
  const toCurrency = form.watch("toCurrency");
  const amount = form.watch("amount");

  // Update exchange rate when currencies change
  useEffect(() => {
    if (fromCurrency && toCurrency && fromCurrency !== toCurrency) {
      fetchExchangeRate();
    } else {
      setExchangeRate(1); // Same currency exchange rate is 1
    }
  }, [fromCurrency, toCurrency]);

  // Update calculated amount when amount or exchange rate changes
  useEffect(() => {
    if (amount && exchangeRate) {
      setAmountInSourceCurrency(amount);
      setAmountInTargetCurrency(amount * exchangeRate);
    } else {
      setAmountInSourceCurrency(0);
      setAmountInTargetCurrency(0);
    }
  }, [amount, exchangeRate]);

  const fetchExchangeRate = async () => {
    if (fromCurrency && toCurrency) {
      const rate = await getExchangeRate(fromCurrency, toCurrency);
      setExchangeRate(rate);
    }
  };

  const onSubmit = async (data: FormValues) => {
    // Validate source wallet has enough balance
    const sourceWallet = wallets.find(w => w.currency === data.fromCurrency);
    
    if (!sourceWallet) {
      toast({
        title: "Error",
        description: "Source wallet not found",
        variant: "destructive",
      });
      return;
    }
    
    if (sourceWallet.balance < data.amount) {
      toast({
        title: "Insufficient Balance",
        description: `You don't have enough ${data.fromCurrency} for this transfer`,
        variant: "destructive",
      });
      return;
    }

    try {
      const transactionData = {
        description: `Sent to ${data.recipient}`,
        fromCurrency: data.fromCurrency,
        toCurrency: data.toCurrency,
        amount: data.amount,
        convertedAmount: data.fromCurrency !== data.toCurrency ? amountInTargetCurrency : null,
        status: "completed",
        type: data.fromCurrency === data.toCurrency ? "send" : "exchange",
        recipient: data.recipient,
        note: data.note || null,
      };

      const result = await createTransaction(transactionData);
      
      if (result) {
        toast({
          title: "Transfer Successful",
          description: `You've sent ${formatCurrency(data.amount, data.fromCurrency)} to ${data.recipient}`,
        });
        
        // Reset form
        form.reset({
          fromCurrency: "",
          toCurrency: "",
          recipient: "",
          amount: 0,
          note: "",
        });
      }
    } catch (error) {
      toast({
        title: "Transfer Failed",
        description: "There was an error processing your transfer. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Find source and target wallet symbols
  const getSymbolForCurrency = (currency: string) => {
    const wallet = wallets.find(w => w.currency === currency);
    return wallet?.symbol || "";
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="fromCurrency"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">From</FormLabel>
              <Select 
                onValueChange={field.onChange} 
                defaultValue={field.value}
              >
                <FormControl>
                  <SelectTrigger className="w-full pl-4 pr-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary rounded-lg">
                    <SelectValue placeholder="Select source currency" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {wallets.map(wallet => (
                    <SelectItem key={wallet.id} value={wallet.currency}>
                      {wallet.currency} - {wallet.name} (Balance: {formatCurrency(wallet.balance, wallet.currency)})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="toCurrency"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">To</FormLabel>
              <Select 
                onValueChange={field.onChange} 
                defaultValue={field.value}
              >
                <FormControl>
                  <SelectTrigger className="w-full pl-4 pr-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary rounded-lg">
                    <SelectValue placeholder="Select destination currency" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {wallets.map(wallet => (
                    <SelectItem key={wallet.id} value={wallet.currency}>
                      {wallet.currency} - {wallet.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="recipient"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">Recipient</FormLabel>
              <FormControl>
                <Input 
                  {...field} 
                  placeholder="Email or wallet address" 
                  className="block w-full pl-4 pr-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary rounded-lg border"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">Amount</FormLabel>
              <div className="mt-1 relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 sm:text-sm">
                    {fromCurrency ? getSymbolForCurrency(fromCurrency) : "$"}
                  </span>
                </div>
                <FormControl>
                  <Input
                    {...field}
                    type="number"
                    onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                    className="currency-input focus:ring-primary focus:border-primary block w-full pl-8 pr-12 py-3 rounded-lg border border-gray-300"
                    placeholder="0.00"
                  />
                </FormControl>
                <div className="absolute inset-y-0 right-0 flex items-center">
                  <div className="flex items-center pr-4">
                    <span className="text-gray-500 sm:text-sm">{fromCurrency || "dUSD"}</span>
                  </div>
                </div>
              </div>
              {fromCurrency && toCurrency && fromCurrency !== toCurrency && exchangeRate && (
                <div className="mt-2 flex items-center text-sm text-gray-500">
                  <ArrowUpIcon className="h-4 w-4 mr-1 text-primary" />
                  <span>Exchange Rate: 1 {fromCurrency} = {exchangeRate.toFixed(2)} {toCurrency}</span>
                </div>
              )}
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div>
          <FormLabel className="block text-sm font-medium text-gray-700">You'll send</FormLabel>
          <div className="bg-background rounded-lg p-4 flex justify-between">
            <span className="font-medium">
              {amountInSourceCurrency > 0 ? formatCurrency(amountInSourceCurrency, fromCurrency || "dUSD") : "0.00"}
            </span>
            <span className="text-gray-500">{fromCurrency || "dUSD"}</span>
          </div>
        </div>
        
        <div>
          <FormLabel className="block text-sm font-medium text-gray-700">Recipient gets</FormLabel>
          <div className="bg-background rounded-lg p-4 flex justify-between">
            <span className="font-medium">
              {amountInTargetCurrency > 0 ? formatCurrency(amountInTargetCurrency, toCurrency || "dUSD") : "0.00"}
            </span>
            <span className="text-gray-500">{toCurrency || "dUSD"}</span>
          </div>
        </div>
        
        <FormField
          control={form.control}
          name="note"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">Note (optional)</FormLabel>
              <FormControl>
                <Input 
                  {...field} 
                  placeholder="Add a note to this transfer" 
                  className="block w-full pl-4 pr-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary rounded-lg border"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="pt-4">
          <Button 
            type="submit" 
            className="w-full py-3 px-4 bg-primary hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200"
          >
            Continue to Review
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default TransferForm;
