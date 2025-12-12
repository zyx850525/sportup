"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, User, MapPin, Calendar, DollarSign, Home, Search, MessageCircle, User as UserIcon, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MOCK_EVENTS } from "@/lib/mock-data";
import { toast } from "sonner";

export default function LandingPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [user, setUser] = useState<{ name: string; avatar: string } | null>(null);

  useEffect(() => {
    setIsMounted(true);
    const userName = localStorage.getItem("user_name");
    const userAvatar = localStorage.getItem("user_avatar");
    if (userName && userAvatar) {
      setUser({ name: userName, avatar: userAvatar });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user_name");
    localStorage.removeItem("user_avatar");
    localStorage.removeItem("is_judge");
    setUser(null);
    toast.success("Logged out successfully");
  };

  if (!isMounted) return null;

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-950 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center transform -rotate-6">
            <span className="text-white font-bold text-xl">S</span>
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
            SportUp
          </span>
        </div>
        {user ? (
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
              {user.name}
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-8 h-8 rounded-full bg-slate-100"
            />
            <Button variant="ghost" size="icon" onClick={handleLogout} className="ml-1 text-slate-400 hover:text-red-500">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        ) : (
          <Link href="/login">
            <Button variant="ghost" size="sm" className="gap-2">
              <User className="w-4 h-4" />
              Login
            </Button>
          </Link>
        )}
      </header>

      {/* Main Content */}
      <div className="flex-1 px-4 py-6 space-y-6 overflow-y-auto">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Find your <span className="text-indigo-600">next game</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400">
            Join local sports events or create your own with AI magic.
          </p>
        </motion.div>

        {/* Events List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Upcoming</h2>
            <Button variant="link" className="text-indigo-600" onClick={() => toast.info("Explore all events coming soon!")}>
              See all
            </Button>
          </div>

          <div className="grid gap-4">
            {MOCK_EVENTS.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/event/${event.id}`}>
                  <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardHeader className="p-0">
                      <div className="h-32 bg-gradient-to-br from-indigo-500 to-purple-600 relative p-4 flex flex-col justify-end">
                        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-medium">
                          {event.sportType}
                        </div>
                        <h3 className="text-white font-bold text-xl leading-tight">
                          {event.title}
                        </h3>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 space-y-3">
                      <div className="flex items-center text-slate-500 text-sm gap-2">
                        <Calendar className="w-4 h-4 text-indigo-500" />
                        <span>{new Date(event.date).toLocaleDateString(undefined, {
                          weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'
                        })}</span>
                      </div>
                      <div className="flex items-center text-slate-500 text-sm gap-2">
                        <MapPin className="w-4 h-4 text-indigo-500" />
                        <span className="truncate">{event.location}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {event.tags.map(tag => (
                          <Badge key={tag} variant="secondary" className="bg-slate-100 text-slate-600 font-normal">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0 flex items-center justify-between border-t border-slate-100 mt-2 pt-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-xs text-indigo-700 font-bold">
                          {event.host.name.charAt(0)}
                        </div>
                        <span className="text-xs text-slate-500">Hosted by {event.host.name}</span>
                      </div>
                      <div className="flex items-center font-bold text-slate-900">
                        <DollarSign className="w-4 h-4" />
                        {event.price}
                      </div>
                    </CardFooter>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-24 right-6 z-40">
        <Link href="/create">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full shadow-lg shadow-indigo-500/30 flex items-center justify-center text-white"
          >
            <Plus className="w-8 h-8" />
          </motion.button>
        </Link>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 py-3 px-6 z-50 max-w-md mx-auto">
        <div className="flex justify-between items-center">
          <NavIcon icon={Home} label="Home" active href="/" />
          <NavIcon icon={Search} label="Explore" onClick={() => toast.info("Explore coming soon!")} />
          <div className="w-8" /> {/* Spacer for FAB */}
          <NavIcon icon={MessageCircle} label="Chat" onClick={() => toast.info("Chat coming soon!")} />
          <NavIcon icon={UserIcon} label="Profile" onClick={() => toast.info("Profile coming soon!")} />
        </div>
      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function NavIcon({ icon: Icon, label, active = false, onClick, href }: { icon: any, label: string, active?: boolean, onClick?: () => void, href?: string }) {
  const content = (
    <div className={`flex flex-col items-center gap-1 ${active ? 'text-indigo-600' : 'text-slate-400'}`}>
      <Icon className="w-6 h-6" />
      <span className="text-[10px] font-medium">{label}</span>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return (
    <button onClick={onClick} className="bg-transparent border-none p-0 cursor-pointer">
      {content}
    </button>
  );
}
