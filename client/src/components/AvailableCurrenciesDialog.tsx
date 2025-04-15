import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";

interface AvailableCurrenciesDialogProps {
  triggerComponent?: React.ReactNode;
}

const AvailableCurrenciesDialog: React.FC<AvailableCurrenciesDialogProps> = ({ triggerComponent }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {triggerComponent || (
          <div className="bg-white bg-opacity-70 rounded-lg border-2 border-dashed border-neutral flex flex-col items-center justify-center p-6 cursor-pointer hover:border-primary transition duration-200">
            <div className="h-12 w-12 rounded-full bg-[#EBF5FF] flex items-center justify-center mb-3">
              <PlusIcon className="h-6 w-6 text-primary" />
            </div>
            <p className="text-gray-600 font-medium">Add New Currency</p>
            <p className="text-sm text-gray-500 mt-1 text-center">12 digital currencies available</p>
          </div>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Available Digital Currencies</DialogTitle>
          <DialogDescription>
            GATE supports a wide range of Central Bank Digital Currencies (CBDCs) from around the world.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <h4 className="text-sm font-medium mb-2">Major Currencies:</h4>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2 border rounded">
              <span className="font-medium">dUSD</span> - US Dollar
            </div>
            <div className="p-2 border rounded">
              <span className="font-medium">dEUR</span> - Euro
            </div>
            <div className="p-2 border rounded">
              <span className="font-medium">dGBP</span> - British Pound
            </div>
            <div className="p-2 border rounded">
              <span className="font-medium">dJPY</span> - Japanese Yen
            </div>
            <div className="p-2 border rounded">
              <span className="font-medium">dCNY</span> - Chinese Yuan
            </div>
            <div className="p-2 border rounded">
              <span className="font-medium">dINR</span> - Indian Rupee
            </div>
          </div>
          
          <h4 className="text-sm font-medium mt-4 mb-2">Other Currencies:</h4>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2 border rounded">
              <span className="font-medium">dCAD</span> - Canadian Dollar
            </div>
            <div className="p-2 border rounded">
              <span className="font-medium">dAUD</span> - Australian Dollar
            </div>
            <div className="p-2 border rounded">
              <span className="font-medium">dCHF</span> - Swiss Franc
            </div>
            <div className="p-2 border rounded">
              <span className="font-medium">dSGD</span> - Singapore Dollar
            </div>
            <div className="p-2 border rounded">
              <span className="font-medium">dBRL</span> - Brazilian Real
            </div>
            <div className="p-2 border rounded">
              <span className="font-medium">dAED</span> - UAE Dirham
            </div>
          </div>
          
          <p className="mt-4 text-sm text-gray-500">
            All currencies are fully supported with real-time exchange rates for cross-border transfers.
          </p>
        </div>
        <DialogFooter>
          <Button className="w-full sm:w-auto">Create New Wallet</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AvailableCurrenciesDialog;