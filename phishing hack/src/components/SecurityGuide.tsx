import { useState } from "react";
import { BookOpen, Mail, Smartphone, Globe, AlertCircle, ChevronDown, ChevronRight, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface Guide {
  id: string;
  icon: typeof Mail;
  title: string;
  category: string;
  tips: string[];
}

const guides: Guide[] = [
  {
    id: "email", icon: Mail, title: "Email Phishing", category: "Email",
    tips: [
      "Always check the sender's full email address, not just the display name",
      "Hover over links before clicking — verify the actual URL destination",
      "Look for SPF/DKIM headers in email source to verify authenticity",
      "Be wary of urgent language: 'Act now!', 'Account suspended!'",
      "Never download unexpected attachments, especially .exe, .zip, or .docm files",
      "Check for subtle misspellings in domains (e.g., paypa1.com, amaz0n.com)",
    ],
  },
  {
    id: "sms", icon: Smartphone, title: "SMS / Smishing", category: "Phone",
    tips: [
      "Never click shortened URLs (bit.ly, tinyurl) in unsolicited texts",
      "Long-press links on mobile to preview the URL without opening it",
      "Banks and carriers will never ask you to call a number via text",
      "Enable spam filtering on your phone (Settings > Messages > Filter Unknown)",
      "Report spam texts by forwarding them to 7726 (SPAM)",
      "Be suspicious of texts claiming package delivery issues",
    ],
  },
  {
    id: "social", icon: Globe, title: "Social Media & Apps", category: "Social",
    tips: [
      "Verify recruiter profiles — check their connection count and activity history",
      "Never enter credentials on a site linked from a DM or comment",
      "Be skeptical of 'too good to be true' job offers or giveaways",
      "Check if accounts contacting you were recently created",
      "Don't scan QR codes from untrusted sources",
      "Enable two-factor authentication on all social accounts",
    ],
  },
];

const emergencySteps = [
  "Disconnect from the internet immediately (Wi-Fi and mobile data)",
  "Change the compromised account's password from a different device",
  "Enable 2FA on the compromised account if not already active",
  "Check for unauthorized account activity (logins, transactions, forwarding rules)",
  "Run a full antivirus/malware scan on the device",
  "Notify your bank if financial credentials were entered",
  "Report the phishing attempt to the platform and to reportphishing@apwg.org",
];

const deviceTips = {
  phone: {
    ios: [
      "Enable Lockdown Mode for high-risk users (Settings > Privacy & Security)",
      "Turn on Safari Fraudulent Website Warning",
      "Use Sign in with Apple instead of email for new accounts",
    ],
    android: [
      "Enable Google Play Protect (Play Store > Profile > Play Protect)",
      "Turn on Safe Browsing in Chrome settings",
      "Review app permissions regularly in Settings > Apps",
    ],
  },
  laptop: {
    windows: [
      "Enable Windows Defender SmartScreen for link protection",
      "Use a password manager — never save passwords in the browser",
      "Keep Windows Defender definitions updated daily",
    ],
    macos: [
      "Enable FileVault disk encryption",
      "Turn on Firewall in System Settings > Network",
      "Use Safari's built-in privacy and anti-phishing features",
    ],
  },
};

export default function SecurityGuide() {
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const toggleStep = (index: number) => {
    setCompletedSteps((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-display tracking-tight">
          <BookOpen className="inline-block mr-2 h-6 w-6 text-primary" />
          Security Guide
        </h2>
        <p className="text-muted-foreground mt-1">
          Learn to protect yourself across every threat vector.
        </p>
      </div>

      {/* Emergency Protocol */}
      <Collapsible open={emergencyOpen} onOpenChange={setEmergencyOpen}>
        <Card className="border-dangerous/30 bg-dangerous/5">
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-dangerous/10 transition-colors rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-dangerous font-display text-lg">
                <AlertCircle className="h-5 w-5" />
                🚨 Emergency: I Clicked a Bad Link!
                {emergencyOpen ? <ChevronDown className="ml-auto h-4 w-4" /> : <ChevronRight className="ml-auto h-4 w-4" />}
              </CardTitle>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">Follow these steps immediately. Check each one off as you complete it.</p>
              {emergencySteps.map((step, i) => (
                <button
                  key={i}
                  onClick={() => toggleStep(i)}
                  className={`w-full flex items-start gap-3 text-left p-3 rounded-lg border transition-colors ${
                    completedSteps.includes(i)
                      ? "bg-safe/10 border-safe/30"
                      : "bg-secondary/50 border-border hover:border-primary/30"
                  }`}
                >
                  <CheckCircle2
                    className={`h-5 w-5 mt-0.5 shrink-0 ${
                      completedSteps.includes(i) ? "text-safe" : "text-muted-foreground"
                    }`}
                  />
                  <span className={`text-sm ${completedSteps.includes(i) ? "line-through text-muted-foreground" : "text-foreground"}`}>
                    <span className="font-display font-semibold mr-1">Step {i + 1}:</span> {step}
                  </span>
                </button>
              ))}
              {completedSteps.length === emergencySteps.length && (
                <p className="text-safe font-display font-semibold text-center pt-2">
                  ✅ All recovery steps completed. Stay vigilant!
                </p>
              )}
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Threat Guides */}
      <div className="grid gap-4 md:grid-cols-3">
        {guides.map((guide) => (
          <Card key={guide.id} className="border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display text-lg">
                <guide.icon className="h-5 w-5 text-primary" />
                {guide.title}
              </CardTitle>
              <Badge variant="outline" className="w-fit">{guide.category}</Badge>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {guide.tips.map((tip, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex gap-2">
                    <span className="text-primary shrink-0">▸</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Device Tips */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-display text-lg">📱 Phone Protection</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-display font-semibold text-sm mb-2">iOS</h4>
              <ul className="space-y-1">
                {deviceTips.phone.ios.map((t, i) => (
                  <li key={i} className="text-sm text-muted-foreground">▸ {t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm mb-2">Android</h4>
              <ul className="space-y-1">
                {deviceTips.phone.android.map((t, i) => (
                  <li key={i} className="text-sm text-muted-foreground">▸ {t}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-display text-lg">💻 Laptop Protection</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-display font-semibold text-sm mb-2">Windows</h4>
              <ul className="space-y-1">
                {deviceTips.laptop.windows.map((t, i) => (
                  <li key={i} className="text-sm text-muted-foreground">▸ {t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm mb-2">macOS</h4>
              <ul className="space-y-1">
                {deviceTips.laptop.macos.map((t, i) => (
                  <li key={i} className="text-sm text-muted-foreground">▸ {t}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
