import React from "react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import AddFundsForm from "./AddFundsForm";
import type { Wallet } from "@shared/schema";

interface AddFundsDialogProps {
  wallet: Wallet;
  triggerClassName?: string;
}

const AddFundsDialog: React.FC<AddFundsDialogProps> = ({ wallet, triggerClassName }) => {
  const [open, setOpen] = React.useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          className={triggerClassName || "flex-1 px-3 py-2 text-primary text-sm font-medium bg-[#EBF5FF] hover:bg-blue-100 border-none"}
        >
          Add Funds
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] p-0">
        <div className="p-6">
          <AddFundsForm wallet={wallet} onClose={handleClose} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddFundsDialog;