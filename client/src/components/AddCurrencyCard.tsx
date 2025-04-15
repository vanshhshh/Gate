import React from "react";
import { PlusIcon } from "lucide-react";

const AddCurrencyCard: React.FC = () => {
  return (
    <div className="bg-white bg-opacity-70 rounded-lg border-2 border-dashed border-neutral flex flex-col items-center justify-center p-6 cursor-pointer hover:border-primary transition duration-200">
      <div className="h-12 w-12 rounded-full bg-[#EBF5FF] flex items-center justify-center mb-3">
        <PlusIcon className="h-6 w-6 text-primary" />
      </div>
      <p className="text-gray-600 font-medium">Add New Currency</p>
      <p className="text-sm text-gray-500 mt-1 text-center">Support for more CBDCs coming soon</p>
    </div>
  );
};

export default AddCurrencyCard;
