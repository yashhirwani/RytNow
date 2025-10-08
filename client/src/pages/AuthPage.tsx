import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import heroImage from "@assets/generated_images/Spontaneous_activities_hero_image_1e457537.png";

interface AuthPageProps {
  onAuth: (data: { email: string; password: string; name?: string }) => void;
}

export default function AuthPage({ onAuth }: AuthPageProps) {
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");

  const handleLogin = () => {
    onAuth({ email: loginEmail, password: loginPassword });
    console.log("Login:", { loginEmail, loginPassword });
  };

  const handleSignup = () => {
    onAuth({ email: signupEmail, password: signupPassword, name: signupName });
    console.log("Signup:", { signupName, signupEmail, signupPassword });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      <div className="relative z-10 w-full max-w-md space-y-8">
        <div className="text-center space-y-3 text-white">
          <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent" style={{ fontFamily: "DM Sans, sans-serif" }}>
            RytNow
          </h1>
          <p className="text-xl font-medium opacity-95 bg-gradient-to-r from-white/90 to-white/70 bg-clip-text text-transparent">Find Your Tribe, Right Now</p>
          <div className="flex items-center justify-center gap-2 pt-2">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full" />
          </div>
        </div>

        <Card className="backdrop-blur-xl bg-card/95 p-6 shadow-2xl border-primary/20">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login" data-testid="tab-login">Login</TabsTrigger>
              <TabsTrigger value="signup" data-testid="tab-signup">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  data-testid="input-login-email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <Input
                  id="login-password"
                  type="password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  data-testid="input-login-password"
                />
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={handleLogin}
                disabled={!loginEmail || !loginPassword}
                data-testid="button-login"
              >
                Login
              </Button>
            </TabsContent>

            <TabsContent value="signup" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="signup-name">Name</Label>
                <Input
                  id="signup-name"
                  placeholder="Your name"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  data-testid="input-signup-name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-email">Email</Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="you@example.com"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  data-testid="input-signup-email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="••••••••"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  data-testid="input-signup-password"
                />
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={handleSignup}
                disabled={!signupName || !signupEmail || !signupPassword}
                data-testid="button-signup"
              >
                Sign Up
              </Button>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
