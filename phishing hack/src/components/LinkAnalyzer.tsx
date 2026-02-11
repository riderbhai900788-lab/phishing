import { useState } from "react";
import { Shield, AlertTriangle, ShieldAlert, ShieldCheck, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

type ThreatLevel = "safe" | "suspicious" | "dangerous";

interface AnalysisResult {
  threatLevel: ThreatLevel;
  summary: string;
  redFlags: string[];
  explanation: string;
}

const threatConfig: Record<ThreatLevel, { icon: typeof Shield; label: string; color: string; bg: string }> = {
  safe: { icon: ShieldCheck, label: "Safe", color: "text-safe", bg: "bg-safe/10 border-safe/30" },
  suspicious: { icon: AlertTriangle, label: "Suspicious", color: "text-suspicious", bg: "bg-suspicious/10 border-suspicious/30" },
  dangerous: { icon: ShieldAlert, label: "Dangerous", color: "text-dangerous", bg: "bg-dangerous/10 border-dangerous/30" },
};

export default function LinkAnalyzer() {
  const [input, setInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  const analyze = async () => {
    if (!input.trim()) return;
    setIsAnalyzing(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke("analyze-threat", {
        body: { content: input.trim() },
      });

      if (error) throw error;
      setResult(data as AnalysisResult);
    } catch (e: any) {
      console.error("Analysis error:", e);
      toast({
        title: "Analysis failed",
        description: e.message || "Could not analyze the content. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const config = result ? threatConfig[result.threatLevel] : null;
  const Icon = config?.icon;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-display tracking-tight">
          <Shield className="inline-block mr-2 h-6 w-6 text-primary" />
          AI Threat Analyzer
        </h2>
        <p className="text-muted-foreground mt-1">
          Paste a suspicious URL, email, or SMS message and our AI will analyze it for threats.
        </p>
      </div>

      <Card className="cyber-glow border-border">
        <CardContent className="pt-6 space-y-4">
          <Textarea
            placeholder="Paste a suspicious URL, email text, or SMS message here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-[120px] bg-background border-border font-body resize-none"
          />
          <Button
            onClick={analyze}
            disabled={isAnalyzing || !input.trim()}
            className="w-full font-display"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Analyze Threat
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {result && config && Icon && (
        <Card className={`border ${config.bg}`}>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Icon className={`h-8 w-8 ${config.color}`} />
              <div>
                <CardTitle className={`font-display ${config.color}`}>
                  {config.label}
                </CardTitle>
                <CardDescription className="text-foreground/70">
                  {result.summary}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {result.redFlags.length > 0 && (
              <div>
                <h4 className="text-sm font-display font-semibold mb-2 text-foreground/80">Red Flags Found:</h4>
                <div className="flex flex-wrap gap-2">
                  {result.redFlags.map((flag, i) => (
                    <Badge key={i} variant="outline" className={`${config.color} border-current`}>
                      {flag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            <div>
              <h4 className="text-sm font-display font-semibold mb-2 text-foreground/80">Explanation:</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{result.explanation}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
