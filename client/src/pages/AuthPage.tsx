import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { Zap, Users, Clock, MapPin } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const { login, signup } = useAuth();
  const navigate = useNavigate();
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupInterests, setSignupInterests] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!loginEmail || !loginPassword) {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    setError("");
    
    console.log("Attempting login with:", { email: loginEmail });
    
    try {
      await login(loginEmail, loginPassword);
      console.log("Login successful, navigating to home");
      navigate("/");
    } catch (error) {
      console.error("Login error:", error);
      setError(error instanceof Error ? error.message : "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async () => {
    if (!signupName || !signupEmail || !signupPassword) {
      setError("Please fill in all required fields");
      return;
    }

    if (signupPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    setError("");
    try {
      await signup(signupName, signupEmail, signupPassword);
      navigate("/");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Signup failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/80 to-background/60 flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="max-w-md w-full space-y-8">
          {/* Logo and Hero */}
          <div className="text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center">
              <Zap className="h-10 w-10 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">RytNow</h1>
            <p className="text-foreground/70 text-lg">Real-Time Intent Broadcasting</p>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto">
              Connect instantly with people who want to do what you want to do, right now.
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4 my-8">
            <div className="text-center space-y-2">
              <Clock className="h-8 w-8 text-blue-500 mx-auto" />
              <p className="text-sm font-medium text-gray-700">Real-time</p>
              <p className="text-xs text-gray-500">Instant connections</p>
            </div>
            <div className="text-center space-y-2">
              <MapPin className="h-8 w-8 text-purple-500 mx-auto" />
              <p className="text-sm font-medium text-gray-700">Location-based</p>
              <p className="text-xs text-gray-500">Find nearby activities</p>
            </div>
            <div className="text-center space-y-2">
              <Users className="h-8 w-8 text-green-500 mx-auto" />
              <p className="text-sm font-medium text-gray-700">Community</p>
              <p className="text-xs text-gray-500">Meet like-minded people</p>
            </div>
            <div className="text-center space-y-2">
              <Zap className="h-8 w-8 text-orange-500 mx-auto" />
              <p className="text-sm font-medium text-gray-700">Spontaneous</p>
              <p className="text-xs text-gray-500">No planning required</p>
            </div>
          </div>

          {/* Auth Forms */}
          <Card className="p-6 bg-card/80 backdrop-blur-sm border-0 shadow-xl">
            {/* Demo Info */}
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
              <p className="text-sm text-blue-800 font-medium">📱 APK Demo Mode</p>
              <p className="text-xs text-blue-600 mt-1">
                Use <strong>demo@rytnow.com</strong> / <strong>demo123</strong> for instant login, or create any account - it works offline!
              </p>
            </div>
            
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>
              
              {error && (
                <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-md">
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}
              
              <TabsContent value="login" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email">Email</Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="your@email.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password">Password</Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />
                </div>
                <Button 
                  onClick={handleLogin} 
                  className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
                
                {/* Demo credentials */}
                <div className="text-center text-xs text-muted-foreground mt-4 p-3 bg-muted/50 rounded-lg">
                  <p className="font-medium mb-1">Demo Credentials:</p>
                  <p>Email: demo@rytnow.com</p>
                  <p>Password: demo123</p>
                </div>
              </TabsContent>
              
              <TabsContent value="signup" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-name">Full Name</Label>
                  <Input
                    id="signup-name"
                    placeholder="Your full name"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="your@email.com"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder="Create a password (min 6 chars)"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-interests">Interests (optional)</Label>
                  <Input
                    id="signup-interests"
                    placeholder="sports, study, food, travel..."
                    value={signupInterests}
                    onChange={(e) => setSignupInterests(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">Separate with commas</p>
                </div>
                <Button 
                  onClick={handleSignup} 
                  className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                  disabled={isLoading}
                >
                  {isLoading ? "Creating account..." : "Create Account"}
                </Button>
              </TabsContent>
            </Tabs>
          </Card>

          {/* Footer */}
          <div className="text-center text-xs text-gray-500">
            <p>Join the community of spontaneous connectors!</p>
          </div>
        </div>
      </div>
    </div>
  );
}