import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import TransferForm from "../components/TransferForm";

const Transfer: React.FC = () => {
  return (
    <div className="fade-in">
      <h2 className="text-xl font-semibold mb-6">Transfer Money</h2>
      <Card className="bg-white shadow-card mb-8">
        <CardContent className="p-6">
          <TransferForm />
        </CardContent>
      </Card>
    </div>
  );
};

export default Transfer;
