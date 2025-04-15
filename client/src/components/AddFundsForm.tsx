import React from "react";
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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "../utils/formatters";
import { useAppContext } from "../context/AppContext";
import type { Wallet } from "@shared/schema";

const formSchema = z.object({
  amount: z.number().positive("Amount must be positive"),
  note: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface AddFundsFormProps {
  wallet: Wallet;
  onClose: () => void;
}

const AddFundsForm: React.FC<AddFundsFormProps> = ({ wallet, onClose }) => {
  const { createTransaction, refreshData } = useAppContext();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: 0,
      note: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      const transactionData = {
        description: "Added Funds",
        fromCurrency: null,
        toCurrency: wallet.currency,
        amount: data.amount,
        convertedAmount: null,
        status: "completed",
        type: "add",
        recipient: null,
        note: data.note || "Added via GATE",
      };

      const result = await createTransaction(transactionData);
      
      if (result) {
        toast({
          title: "Funds Added",
          description: `You've added ${formatCurrency(data.amount, wallet.currency)} to your ${wallet.currency} wallet`,
        });
        
        await refreshData();
        onClose();
      }
    } catch (error) {
      toast({
        title: "Failed to Add Funds",
        description: "There was an error processing your request. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="mb-4">
          <h3 className="text-lg font-medium">Add Funds to {wallet.name}</h3>
          <p className="text-sm text-gray-500">Current Balance: {formatCurrency(wallet.balance, wallet.currency)}</p>
        </div>
        
        <FormField
          control={form.control}
          name="amount"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">Amount</FormLabel>
              <div className="mt-1 relative rounded-lg shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 sm:text-sm">{wallet.symbol}</span>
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
                    <span className="text-gray-500 sm:text-sm">{wallet.currency}</span>
                  </div>
                </div>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="note"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">Note (optional)</FormLabel>
              <FormControl>
                <Input 
                  {...field} 
                  placeholder="Add a note about this transaction" 
                  className="block w-full pl-4 pr-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary rounded-lg border"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="pt-4 flex space-x-3">
          <Button 
            type="button"
            variant="outline"
            onClick={onClose}
            className="flex-1 py-3 px-4 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg transition duration-200"
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            className="flex-1 py-3 px-4 bg-primary hover:bg-blue-700 text-white font-medium rounded-lg transition duration-200"
          >
            Add Funds
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default AddFundsForm;