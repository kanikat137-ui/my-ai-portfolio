"use client";
import { useState } from "react";
// We'll create this lib in the next step
// import { getAIResponse } from "@/lib/gemini"; 

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAiCall = async () => {
    setLoading(true);
    // This is where your Gemini logic will plug in soon!
    setResult("Gemini is thinking... (Connect your API key in the next step)");
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans selection:bg-blue-500/30">
      <main className="max-w-4xl mx-auto pt-24 px-6">
        
        {/* Hero Section */}
        <section className="space-y-6">
          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">
            Frontend Dev <span className="text-blue-600">&</span> AI Engineer.
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
            I build responsive interfaces and integrate Generative AI to create 
            intelligent user experiences.
          </p>
        </section>

        {/* Live AI Demo Section */}
        <section className="mt-16 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
          <h2 className="text-xl font-semibold mb-4">Try my AI Assistant</h2>
          <div className="flex flex-col gap-4">
            <input 
              type="text"
              placeholder="Ask me about my tech stack..."
              className="w-full p-4 rounded-xl bg-white dark:bg-black border border-zinc-300 dark:border-zinc-700 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              onChange={(e) => setPrompt(e.target.value)}
            />
            <button 
              onClick={handleAiCall}
              disabled={loading}
              className="bg-zinc-900 dark:bg-zinc-50 text-white dark:text-black py-3 rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? "Generating..." : "Generate Response"}
            </button>
            {result && (
              <div className="mt-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 border border-blue-100 dark:border-blue-800/50">
                {result}
              </div>
            )}
          </div>
        </section>

      </main>
    </div>
  );
}