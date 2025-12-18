import { motion } from "framer-motion";
import { Lock, Mail } from "lucide-react";
import * as React from "react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const showEmailError = email.length > 0 && !email.includes("@");
  const showPasswordError = password.length > 0 && password.length < 6;

  return (
    <div className="relative min-h-dvh overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_circle_at_20%_20%,hsl(var(--primary)/0.15),transparent_55%),radial-gradient(700px_circle_at_90%_30%,hsl(var(--chart-2)/0.12),transparent_60%)]" />
      <div className="relative mx-auto grid min-h-dvh max-w-6xl place-items-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          <Card className="rounded-2xl shadow-soft">
            <CardHeader>
              <CardTitle className="text-2xl tracking-tight">Welcome back</CardTitle>
              <CardDescription>
                UI-only authentication. Use any credentials to preview the dashboard.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="h-11 rounded-xl pl-9"
                    aria-invalid={showEmailError}
                  />
                </div>
                {showEmailError ? (
                  <p className="text-xs text-destructive">Please enter a valid email address.</p>
                ) : (
                  <p className="text-xs text-muted-foreground">We’ll never share your email.</p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-11 rounded-xl pl-9"
                    aria-invalid={showPasswordError}
                  />
                </div>
                {showPasswordError ? (
                  <p className="text-xs text-destructive">Password should be at least 6 characters.</p>
                ) : (
                  <p className="text-xs text-muted-foreground">Tip: any password works here.</p>
                )}
              </div>

              <Button
                className="h-11 rounded-xl"
                onClick={() => navigate("/app")}
                disabled={showEmailError || showPasswordError}
              >
                Sign in
              </Button>

              <div className="text-xs text-muted-foreground">
                By continuing you agree to the demo terms.{" "}
                <Link className="underline underline-offset-4 hover:text-foreground" to="/app">
                  Skip to dashboard
                </Link>
                .
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}


