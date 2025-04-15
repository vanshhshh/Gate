import React from "react";
import { Button } from "@/components/ui/button";
import HelpDialog from "./HelpDialog";
import SettingsDialog from "./SettingsDialog";

const Header: React.FC = () => {
  return (
    <header className="flex flex-col sm:flex-row justify-between items-center mb-8">
      <div className="flex items-center mb-4 sm:mb-0">
        <div className="bg-primary text-white font-bold text-2xl w-10 h-10 rounded-md flex items-center justify-center mr-3">
          G
        </div>
        <h1 className="text-2xl font-semibold">GATE</h1>
      </div>
      <div className="flex space-x-3">
        <HelpDialog>
          <Button variant="outline" className="text-primary border-primary hover:bg-blue-50">
            Help
          </Button>
        </HelpDialog>
        <SettingsDialog>
          <Button className="bg-primary hover:bg-blue-700">
            Settings
          </Button>
        </SettingsDialog>
      </div>
    </header>
  );
};

export default Header;
