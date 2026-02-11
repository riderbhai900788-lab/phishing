import { useState, useEffect } from "react";
import { LayoutDashboard, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";

interface Habit {
  id: string;
  label: string;
  category: string;
}

const habits: Habit[] = [
  { id: "2fa", label: "Two-factor authentication enabled on all critical accounts", category: "Authentication" },
  { id: "password-manager", label: "Using a password manager with unique passwords", category: "Authentication" },
  { id: "biometric", label: "Biometric login enabled on phone", category: "Authentication" },
  { id: "email-check", label: "I check sender addresses before clicking links", category: "Email Safety" },
  { id: "hover-links", label: "I hover/long-press links before opening them", category: "Email Safety" },
  { id: "no-attachments", label: "I don't open unexpected attachments", category: "Email Safety" },
  { id: "os-updates", label: "Operating system is set to auto-update", category: "Device Security" },
  { id: "antivirus", label: "Antivirus/anti-malware software is active", category: "Device Security" },
  { id: "firewall", label: "Firewall is enabled", category: "Device Security" },
  { id: "disk-encryption", label: "Full disk encryption is enabled", category: "Device Security" },
  { id: "vpn", label: "I use a VPN on public Wi-Fi", category: "Network" },
  { id: "no-public-login", label: "I avoid logging into sensitive accounts on public devices", category: "Network" },
  { id: "social-2fa", label: "Social media accounts have 2FA enabled", category: "Social" },
  { id: "privacy-settings", label: "Social media privacy settings are reviewed", category: "Social" },
  { id: "backup", label: "Important data is regularly backed up", category: "Recovery" },
  { id: "recovery-plan", label: "I know my account recovery steps", category: "Recovery" },
];

const STORAGE_KEY = "cybershield-habits";

export default function SecurityDashboard() {
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  }, [checked]);

  const toggle = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const score = Math.round((checked.length / habits.length) * 100);
  const categories = [...new Set(habits.map((h) => h.category))];

  const getScoreColor = () => {
    if (score >= 75) return "text-safe";
    if (score >= 40) return "text-suspicious";
    return "text-dangerous";
  };

  const getScoreLabel = () => {
    if (score >= 75) return "Strong";
    if (score >= 40) return "Moderate";
    return "Weak";
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-display tracking-tight">
          <LayoutDashboard className="inline-block mr-2 h-6 w-6 text-primary" />
          Security Dashboard
        </h2>
        <p className="text-muted-foreground mt-1">
          Track your security habits. Progress is saved locally.
        </p>
      </div>

      <Card className="cyber-glow border-border">
        <CardContent className="pt-6">
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className={`h-8 w-8 ${getScoreColor()}`} />
              <span className={`text-5xl font-display font-bold ${getScoreColor()}`}>{score}%</span>
            </div>
            <p className={`font-display font-semibold ${getScoreColor()}`}>
              Security Posture: {getScoreLabel()}
            </p>
            <Progress value={score} className="h-3 max-w-md mx-auto" />
            <p className="text-sm text-muted-foreground">
              {checked.length}/{habits.length} habits adopted
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {categories.map((cat) => (
          <Card key={cat} className="border-border">
            <CardHeader className="pb-3">
              <CardTitle className="font-display text-base">{cat}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {habits
                .filter((h) => h.category === cat)
                .map((habit) => (
                  <label
                    key={habit.id}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <Checkbox
                      checked={checked.includes(habit.id)}
                      onCheckedChange={() => toggle(habit.id)}
                    />
                    <span
                      className={`text-sm transition-colors ${
                        checked.includes(habit.id)
                          ? "text-muted-foreground line-through"
                          : "text-foreground group-hover:text-primary"
                      }`}
                    >
                      {habit.label}
                    </span>
                  </label>
                ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
