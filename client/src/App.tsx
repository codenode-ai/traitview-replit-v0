import { Switch, Route } from "wouter"
import { queryClient } from "./lib/queryClient"
import { QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"
import { AuthProvider } from "@/contexts/AuthContext"
import { useAuthContext } from "@/contexts/AuthContext"

import Landing from "@/pages/Landing"
import Dashboard from "@/pages/Dashboard"
import Employees from "@/pages/Employees"
import Tests from "@/pages/Tests"
import Assessments from "@/pages/Assessments"
import Reports from "@/pages/Reports"
import Settings from "@/pages/Settings"
import PublicAssessmentPage from "@/pages/PublicAssessmentPage"
import NotFound from "@/pages/not-found"

function Router() {
  const { user, isLoading } = useAuthContext()
  const isAuthenticated = !!user

  return (
    <Switch>
      {/* Public assessment route - no auth required */}
      <Route path="/assessment/:accessLink" component={PublicAssessmentPage} />
      
      {isLoading || !isAuthenticated ? (
        <Route path="/" component={Landing} />
      ) : (
        <>
          <Route path="/" component={Dashboard} />
          <Route path="/employees" component={Employees} />
          <Route path="/tests" component={Tests} />
          <Route path="/assessments" component={Assessments} />
          <Route path="/reports" component={Reports} />
          <Route path="/settings" component={Settings} />
        </>
      )}
      
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  )
}

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App