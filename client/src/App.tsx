
import { Route, Switch, useLocation } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Transfer from "./pages/Transfer";
import Activity from "./pages/Activity";
import NotFound from "@/pages/not-found";
import Login from "./pages/Login";
import { useAppContext, AppProvider } from "./context/AppContext";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAppContext();
  const [, setLocation] = useLocation();

  if (!isAuthenticated) {
    setLocation("/login");
    return null;
  }

  return <>{children}</>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <Switch>
          <Route path="/login" component={Login} />
          
          <Route path="/">
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          </Route>
          
          <Route path="/transfer">
            <ProtectedRoute>
              <Layout>
                <Transfer />
              </Layout>
            </ProtectedRoute>
          </Route>
          
          <Route path="/activity">
            <ProtectedRoute>
              <Layout>
                <Activity />
              </Layout>
            </ProtectedRoute>
          </Route>
          
          <Route>
            <NotFound />
          </Route>
        </Switch>
        <Toaster />
      </AppProvider>
    </QueryClientProvider>
  );
}

export default App;
