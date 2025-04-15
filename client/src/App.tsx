import { Route, Switch } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Transfer from "./pages/Transfer";
import Activity from "./pages/Activity";
import NotFound from "@/pages/not-found";
import { AppProvider } from "./context/AppContext";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/transfer" component={Transfer} />
        <Route path="/activity" component={Activity} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <Router>
          {({ location }) => {
            const { isAuthenticated } = useAppContext();
            
            if (!isAuthenticated && location !== "/login") {
              return <Navigate to="/login" />;
            }
            
            if (isAuthenticated && location === "/login") {
              return <Navigate to="/" />;
            }
            
            if (location === "/login") {
              return <Login />;
            }
            
            return (
              <Layout>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/transfer" element={<Transfer />} />
                  <Route path="/activity" element={<Activity />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Layout>
            );
          }}
        </Router>
        <Toaster />
      </AppProvider>
    </QueryClientProvider>
  );
}

export default App;
