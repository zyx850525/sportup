"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { User, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();

  const handleJudgeLogin = () => {
    // Set mock auth token
    localStorage.setItem("is_judge", "true");
    localStorage.setItem("user_name", "Judge Alice");
    localStorage.setItem("user_avatar", "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice");
    
    toast.success("Welcome, Judge Alice! (Demo Mode Activated)");
    
    // Redirect to home
    setTimeout(() => {
      router.push("/");
    }, 1000);
  };

  const handleGoogleLogin = () => {
    toast.info("Google Login is disabled for this demo. Please use Judge Login.");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="border-none shadow-2xl">
          <CardHeader className="text-center space-y-4 pb-2">
            <div className="w-16 h-16 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-2xl mx-auto flex items-center justify-center transform rotate-12 shadow-lg">
              <span className="text-white font-bold text-3xl">S</span>
            </div>
            <div>
              <CardTitle className="text-2xl font-bold">Welcome to SportUp</CardTitle>
              <CardDescription>
                The AI-powered social sports platform.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 pt-6">
            <Button 
              variant="outline" 
              className="w-full py-6 text-lg font-medium gap-3 hover:bg-slate-50 relative overflow-hidden group"
              onClick={handleGoogleLogin}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.26.81-.58z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Sign in with Google
            </Button>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-slate-500">For Judges</span>
              </div>
            </div>

            <Button 
              className="w-full py-6 text-lg font-bold gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-lg shadow-emerald-200"
              onClick={handleJudgeLogin}
            >
              <ShieldCheck className="w-5 h-5" />
              Login as Demo Judge
            </Button>
          </CardContent>
          <CardFooter className="justify-center text-sm text-slate-400">
            Hackathon Build v1.0
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
