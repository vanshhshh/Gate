import React from "react";
import Header from "./Header";
import Navigation from "./Navigation";
import { useAppContext } from "../context/AppContext";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { isLoading } = useAppContext();

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="max-w-5xl mx-auto p-4 sm:p-6">
        <Header />
        <Navigation />
        
        {isLoading ? (
          <div className="py-12 flex flex-col items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="mt-4 text-gray-500">Loading your data...</p>
          </div>
        ) : (
          <div className="mb-8">
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

export default Layout;
