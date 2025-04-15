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

interface ComingSoonDialogProps {
  triggerComponent?: React.ReactNode;
}

const ComingSoonDialog: React.FC<ComingSoonDialogProps> = ({ triggerComponent }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        {triggerComponent || (
          <div className="bg-white bg-opacity-70 rounded-lg border-2 border-dashed border-neutral flex flex-col items-center justify-center p-6 cursor-pointer hover:border-primary transition duration-200">
            <div className="h-12 w-12 rounded-full bg-[#EBF5FF] flex items-center justify-center mb-3">
              <PlusIcon className="h-6 w-6 text-primary" />
            </div>
            <p className="text-gray-600 font-medium">Add New Currency</p>
            <p className="text-sm text-gray-500 mt-1 text-center">Support for more CBDCs coming soon</p>
          </div>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>More Currencies Coming Soon</DialogTitle>
          <DialogDescription>
            GATE is expanding to support additional Central Bank Digital Currencies in the near future.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <h4 className="text-sm font-medium mb-2">Planned additions include:</h4>
          <ul className="list-disc pl-5 space-y-1">
            <li className="text-sm">Digital Euro (dEUR)</li>
            <li className="text-sm">Digital Yuan (dCNY)</li>
            <li className="text-sm">Digital Pound (dGBP)</li>
            <li className="text-sm">Digital Yen (dJPY)</li>
          </ul>
          <p className="mt-4 text-sm text-gray-500">
            Our team is working with central banks around the world to bring you a truly global digital currency experience.
          </p>
        </div>
        <DialogFooter>
          <Button className="w-full sm:w-auto">Stay Updated</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ComingSoonDialog;