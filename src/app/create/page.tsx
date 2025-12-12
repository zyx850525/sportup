"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Upload, Sparkles, X, ArrowLeft, Loader2, Mic, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { analyzeVibe } from "@/app/actions";

const formSchema = z.object({
  title: z.string().min(2, "Title is required"),
  sportType: z.string().min(2, "Sport type is required"),
  date: z.string().min(1, "Date is required"),
  location: z.string().min(2, "Location is required"),
  price: z.coerce.number().min(0),
  description: z.string().optional(),
});

export default function CreateEventPage() {
  const router = useRouter();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [vibeInput, setVibeInput] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      sportType: "",
      date: "",
      location: "",
      price: 0,
      description: "",
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      handleAnalyze(file, vibeInput);
    }
  };

  const handleMicClick = async () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        chunksRef.current = [];

        mediaRecorder.ondataavailable = (e) => {
          if (e.data.size > 0) {
            chunksRef.current.push(e.data);
          }
        };

        mediaRecorder.onstop = () => {
          const blob = new Blob(chunksRef.current, { type: "audio/webm" });
          const file = new File([blob], "voice-input.webm", { type: "audio/webm" });
          handleAnalyze(file, vibeInput);
          
          stream.getTracks().forEach(track => track.stop());
        };

        mediaRecorder.start();
        setIsRecording(true);
        toast.info("Listening... Tap again to stop.");
      } catch (err) {
        console.error("Error accessing microphone:", err);
        toast.error("Could not access microphone.");
      }
    }
  };

  const handleAnalyze = async (file: File | null, text: string) => {
    if (!file && !text) return;

    setIsAnalyzing(true);
    toast.info("Gemini is analyzing the vibe...", { duration: 3000 });

    const formData = new FormData();
    if (file) formData.append("file", file);
    if (text) formData.append("text", text);

    try {
      const result = await analyzeVibe(formData);

      if (result.error) {
        toast.error(result.error);
      } else if (result.data) {
        const data = result.data;
        form.setValue("title", data.title || "");
        form.setValue("sportType", data.sportType || "");
        form.setValue("date", data.date ? new Date(data.date).toISOString().slice(0, 16) : "");
        form.setValue("location", data.location || "");
        form.setValue("price", data.price || 0);
        form.setValue("description", data.description || "");
        toast.success("Magic Fill completed! ✨");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong with the AI magic.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    console.log("Form values:", values);
    
    // Save to localStorage for demo persistence
    localStorage.setItem("new_event_data", JSON.stringify(values));
    
    toast.success("Event created successfully! (Mock)");
    // In a real app, save to DB here.
    // Check if user is logged in as judge
    const isJudge = localStorage.getItem("is_judge") === "true";
    if (isJudge) {
      router.push("/event/newly-created?demo=true");
    } else {
       // Mock redirect for now
       router.push("/");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20">
      <header className="sticky top-0 z-50 flex items-center gap-4 px-4 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg font-bold">Create Event</h1>
      </header>

      <div className="p-4 space-y-6 max-w-md mx-auto">
        {/* Magic Input Section */}
        <Card className="border-indigo-100 dark:border-indigo-900 shadow-md overflow-hidden">
          <CardContent className="p-0">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-yellow-300" />
                <h2 className="font-bold text-lg">Magic Create</h2>
              </div>
              <p className="text-indigo-100 text-sm">
                Upload a screenshot, poster, or just describe the vibe. Gemini will do the rest.
              </p>
            </div>

            <div className="p-4 space-y-4 bg-white dark:bg-slate-900">
              <div className="flex gap-2">
                <div className="relative flex-1">
                   <div className="flex gap-2">
                    <Input
                        placeholder="Paste text or describe..."
                        value={vibeInput}
                        onChange={(e) => setVibeInput(e.target.value)}
                        className="pr-10"
                    />
                    {/* Analyze button */}
                    <Button
                        size="icon"
                        variant="default"
                        type="button"
                        onClick={() => handleAnalyze(selectedFile, vibeInput)}
                        disabled={!vibeInput && !selectedFile}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white shrink-0"
                    >
                        <Send className="w-4 h-4" />
                    </Button>

                    {/* Mic button */}
                     <Button 
                        size="icon" 
                        variant={isRecording ? "destructive" : "outline"} 
                        type="button" 
                        onClick={handleMicClick}
                        className={isRecording ? "animate-pulse" : ""}
                     >
                        <Mic className="w-4 h-4" />
                     </Button>
                   </div>
                </div>
              </div>

              <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-lg p-6 flex flex-col items-center justify-center relative hover:bg-slate-50 transition-colors cursor-pointer group">
                <input
                  type="file"
                  accept="image/*"
                  className="absolute inset-0 opacity-0 cursor-pointer z-10"
                  onChange={handleFileChange}
                />
                
                {previewUrl ? (
                  <div className="relative w-full h-48 rounded-md overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute top-2 right-2 z-20 h-6 w-6"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent file input click
                        e.preventDefault();
                        setSelectedFile(null);
                        setPreviewUrl(null);
                      }}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                    {isAnalyzing && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <Loader2 className="w-8 h-8 text-white animate-spin" />
                        </div>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-500 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                      {isAnalyzing ? <Loader2 className="w-6 h-6 animate-spin" /> : <Upload className="w-6 h-6" />}
                    </div>
                    <p className="text-sm font-medium text-slate-600">
                      Tap to upload image
                    </p>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Form Section */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Event Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Friday Basketball" {...field} className={isAnalyzing ? "animate-pulse" : ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="sportType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sport</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. Tennis" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price ($)</FormLabel>
                    <FormControl>
                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                      <Input type="number" {...field} value={field.value as any} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date & Time</FormLabel>
                  <FormControl>
                    <Input type="datetime-local" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="Where are we playing?" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

             <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Vibe Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Tell us more..." className="resize-none" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-indigo-200" disabled={isAnalyzing}>
              {isAnalyzing ? "Gemini is thinking..." : "Publish Event"}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
