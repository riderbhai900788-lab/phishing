import { Shield } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LinkAnalyzer from "@/components/LinkAnalyzer";
import PhishingQuiz from "@/components/PhishingQuiz";
import SecurityGuide from "@/components/SecurityGuide";
import SecurityDashboard from "@/components/SecurityDashboard";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center cyber-glow">
            <Shield className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold tracking-tight">CyberShield</h1>
            <p className="text-xs text-muted-foreground">Phishing Detection & Security Hub</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-4xl mx-auto px-4 py-6">
        <Tabs defaultValue="analyzer" className="space-y-6">
          <TabsList className="w-full grid grid-cols-4 bg-secondary/50 border border-border">
            <TabsTrigger value="analyzer" className="font-display text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              🔍 Analyzer
            </TabsTrigger>
            <TabsTrigger value="quiz" className="font-display text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              🎯 Quiz
            </TabsTrigger>
            <TabsTrigger value="guide" className="font-display text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              📖 Guide
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="font-display text-xs sm:text-sm data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              📊 Dashboard
            </TabsTrigger>
          </TabsList>

          <TabsContent value="analyzer"><LinkAnalyzer /></TabsContent>
          <TabsContent value="quiz"><PhishingQuiz /></TabsContent>
          <TabsContent value="guide"><SecurityGuide /></TabsContent>
          <TabsContent value="dashboard"><SecurityDashboard /></TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 mt-12">
        <p className="text-center text-xs text-muted-foreground font-display">
          CyberShield — Stay safe online. Never share credentials with unverified sources.
        </p>
      </footer>
    </div>
  );
};

export default Index;
