import React from "react";
import { useLocation, Link } from "wouter";
import { useAppContext } from "../context/AppContext";

const Navigation: React.FC = () => {
  const [location, setLocation] = useLocation();
  const { activeTab, setActiveTab } = useAppContext();

  const handleTabClick = (tab: string, path: string) => {
    setActiveTab(tab);
    setLocation(path);
  };

  return (
    <div className="mb-8 border-b border-neutral">
      <nav className="flex space-x-8">
        <button
          onClick={() => handleTabClick("dashboard", "/")}
          className={`py-4 px-1 border-b-2 font-medium ${
            (location === "/" || activeTab === "dashboard")
              ? "border-primary text-primary"
              : "border-transparent text-gray-500 hover:text-foreground"
          }`}
        >
          Dashboard
        </button>
        <button
          onClick={() => handleTabClick("transfer", "/transfer")}
          className={`py-4 px-1 border-b-2 font-medium ${
            (location === "/transfer" || activeTab === "transfer")
              ? "border-primary text-primary"
              : "border-transparent text-gray-500 hover:text-foreground"
          }`}
        >
          Transfer
        </button>
        <button
          onClick={() => handleTabClick("activity", "/activity")}
          className={`py-4 px-1 border-b-2 font-medium ${
            (location === "/activity" || activeTab === "activity")
              ? "border-primary text-primary"
              : "border-transparent text-gray-500 hover:text-foreground"
          }`}
        >
          Activity
        </button>
      </nav>
    </div>
  );
};

export default Navigation;
