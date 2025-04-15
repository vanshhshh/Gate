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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface HelpDialogProps {
  children: React.ReactNode;
}

const HelpDialog: React.FC<HelpDialogProps> = ({ children }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle>Help Center</DialogTitle>
          <DialogDescription>
            Find answers to common questions about the GATE CBDC platform.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>What is GATE?</AccordionTrigger>
              <AccordionContent>
                GATE is a cross-border Central Bank Digital Currency (CBDC) transfer platform that allows you to manage and exchange digital currencies across different central bank systems.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>How do I transfer funds?</AccordionTrigger>
              <AccordionContent>
                To transfer funds, navigate to the Transfer page, select your source and destination currencies, enter the recipient details, and specify the amount. The system will automatically calculate exchange rates for cross-currency transfers.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>What currencies are supported?</AccordionTrigger>
              <AccordionContent>
                Currently, GATE supports digital USD (dUSD) and digital INR (dINR). More currencies will be added in the future as central banks develop their CBDCs.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>How do exchange rates work?</AccordionTrigger>
              <AccordionContent>
                Exchange rates are provided by the respective central banks and updated regularly. When performing a cross-currency transfer, the current exchange rate is automatically applied to your transaction.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>Is there a fee for transfers?</AccordionTrigger>
              <AccordionContent>
                GATE does not charge any fees for transfers or currency exchanges. All transactions are processed at the actual exchange rate with no markup or commission.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        <DialogFooter>
          <Button>Contact Support</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default HelpDialog;