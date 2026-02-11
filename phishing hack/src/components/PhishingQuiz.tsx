import { useState } from "react";
import { Fish, CheckCircle, XCircle, RotateCcw, ChevronRight, ShieldCheck, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface Scenario {
  id: number;
  type: "email" | "sms" | "social";
  sender: string;
  subject?: string;
  content: string;
  isPhishing: boolean;
  redFlags: string[];
  explanation: string;
}

const scenarios: Scenario[] = [
  {
    id: 1, type: "email", sender: "security@amaz0n-support.com", subject: "Your account has been locked!",
    content: "Dear Customer, We've detected unusual activity on your account. Your account will be permanently suspended within 24 hours unless you verify your identity immediately. Click here to verify: http://amaz0n-verify.tk/login",
    isPhishing: true,
    redFlags: ["Misspelled domain (amaz0n)", "Urgency tactic (24 hours)", "Suspicious TLD (.tk)", "Generic greeting"],
    explanation: "This is a classic phishing email. The sender domain uses a zero instead of 'o' in Amazon, creates false urgency, and links to a suspicious .tk domain."
  },
  {
    id: 2, type: "sms", sender: "+1-555-0198",
    content: "USPS: Your package #US9514901185421 is pending. Confirm delivery address: https://bit.ly/3xR9kLm",
    isPhishing: true,
    redFlags: ["Shortened URL (bit.ly)", "Fake tracking number", "No sender identification", "Unsolicited message"],
    explanation: "USPS does not send unsolicited texts with shortened URLs. The tracking number format is fake, and legitimate carriers use their own domains."
  },
  {
    id: 3, type: "email", sender: "noreply@github.com", subject: "You have a new security advisory",
    content: "Hi developer, A new security advisory has been published for a repository you watch. Visit https://github.com/advisories to review the details. — The GitHub Team",
    isPhishing: false,
    redFlags: [],
    explanation: "This is a legitimate GitHub notification. The sender domain is correct, the link points to the real github.com domain, and the tone is professional without urgency tactics."
  },
  {
    id: 4, type: "social", sender: "LinkedIn - Mark Johnson, Recruiter at Google",
    content: "Hi! I came across your profile and I'm impressed. We have an exciting opportunity at Google. Please fill out this pre-screening form to proceed: https://g00gle-careers.web.app/apply",
    isPhishing: true,
    redFlags: ["Fake domain (g00gle)", "Firebase hosting for 'Google'", "Unsolicited job offer", "Zero instead of 'o'"],
    explanation: "Google would never use a Firebase web app for their careers page. The domain 'g00gle' uses zeros, and legitimate recruiters direct you to careers.google.com."
  },
  {
    id: 5, type: "email", sender: "no-reply@accounts.google.com", subject: "Security alert: new sign-in",
    content: "A new sign-in to your Google Account was detected. If this was you, you don't need to do anything. If not, visit https://myaccount.google.com/security to secure your account.",
    isPhishing: false,
    redFlags: [],
    explanation: "This is a legitimate Google security alert. The domain, link, and tone all match Google's real notification patterns. No urgency threats or suspicious URLs."
  },
  {
    id: 6, type: "sms", sender: "WELLS FARGO",
    content: "Wells Fargo Alert: Your debit card has been temporarily locked due to suspicious activity. Call 1-800-555-0134 immediately to unlock.",
    isPhishing: true,
    redFlags: ["Fake phone number", "Urgency tactic", "Banks don't text to call random numbers", "No account details"],
    explanation: "Banks may text alerts but never ask you to call a random number. Always call the number on the back of your card or visit the official website directly."
  },
];

function getRating(score: number, total: number): { label: string; color: string } {
  const pct = score / total;
  if (pct >= 0.8) return { label: "Security Expert 🛡️", color: "text-safe" };
  if (pct >= 0.5) return { label: "Security Aware 👍", color: "text-suspicious" };
  return { label: "Needs Training ⚠️", color: "text-dangerous" };
}

export default function PhishingQuiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<boolean | null>(null);
  const [selectedPhishing, setSelectedPhishing] = useState<boolean | null>(null);
  const [finished, setFinished] = useState(false);

  const scenario = scenarios[current];
  const progress = ((current + (answered !== null ? 1 : 0)) / scenarios.length) * 100;

  const handleAnswer = (isPhishing: boolean) => {
    setSelectedPhishing(isPhishing);
    const correct = isPhishing === scenario.isPhishing;
    setAnswered(correct);
    if (correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (current + 1 >= scenarios.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setAnswered(null);
      setSelectedPhishing(null);
    }
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setAnswered(null);
    setSelectedPhishing(null);
    setFinished(false);
  };

  if (finished) {
    const rating = getRating(score, scenarios.length);
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-display tracking-tight">
          <Fish className="inline-block mr-2 h-6 w-6 text-primary" />
          Quiz Complete!
        </h2>
        <Card className="cyber-glow border-border text-center">
          <CardContent className="pt-8 pb-8 space-y-4">
            <p className={`text-4xl font-display font-bold ${rating.color}`}>{rating.label}</p>
            <p className="text-5xl font-display font-bold text-foreground">
              {score}/{scenarios.length}
            </p>
            <p className="text-muted-foreground">correct answers</p>
            <Button onClick={restart} className="font-display mt-4">
              <RotateCcw className="mr-2 h-4 w-4" /> Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const typeLabel = { email: "📧 Email", sms: "📱 SMS", social: "💼 Social Media" };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-display tracking-tight">
          <Fish className="inline-block mr-2 h-6 w-6 text-primary" />
          Phishing Quiz
        </h2>
        <p className="text-muted-foreground mt-1">
          Can you spot the phishing attempts? Test your skills.
        </p>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground font-display">
          <span>Question {current + 1}/{scenarios.length}</span>
          <span>Score: {score}</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card className="border-border">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Badge variant="outline">{typeLabel[scenario.type]}</Badge>
          </div>
          <CardTitle className="text-sm font-display text-muted-foreground">
            From: {scenario.sender}
          </CardTitle>
          {scenario.subject && (
            <CardDescription className="text-foreground font-semibold">
              Subject: {scenario.subject}
            </CardDescription>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-secondary/50 rounded-lg p-4 text-sm leading-relaxed border border-border">
            {scenario.content}
          </div>

          {answered === null ? (
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="font-display border-safe text-safe hover:bg-safe/10"
                onClick={() => handleAnswer(false)}
              >
                <ShieldCheck className="mr-2 h-4 w-4" /> Legitimate
              </Button>
              <Button
                variant="outline"
                className="font-display border-dangerous text-dangerous hover:bg-dangerous/10"
                onClick={() => handleAnswer(true)}
              >
                <ShieldAlert className="mr-2 h-4 w-4" /> Phishing
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className={`flex items-center gap-2 ${answered ? "text-safe" : "text-dangerous"}`}>
                {answered ? <CheckCircle className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                <span className="font-display font-semibold">
                  {answered ? "Correct!" : "Incorrect!"} This is {scenario.isPhishing ? "a phishing attempt" : "legitimate"}.
                </span>
              </div>

              {scenario.redFlags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {scenario.redFlags.map((flag, i) => (
                    <Badge key={i} variant="outline" className="text-suspicious border-suspicious">
                      {flag}
                    </Badge>
                  ))}
                </div>
              )}

              <p className="text-sm text-muted-foreground">{scenario.explanation}</p>

              <Button onClick={next} className="w-full font-display">
                {current + 1 >= scenarios.length ? "See Results" : "Next Question"}
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
