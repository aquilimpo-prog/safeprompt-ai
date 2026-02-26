
"use client";

import { useState, useEffect } from "react";
import { Scanner, ScanFinding } from "@/lib/scanner";

export default function Home() {
  const [input, setInput] = useState("");
  const [findings, setFindings] = useState<ScanFinding[]>([]);
  const [masked, setMasked] = useState("");

  useEffect(() => {
    const results = Scanner.scan(input);
    setFindings(results);
    setMasked(Scanner.mask(input, results));
  }, [input]);

  const insertSample = () => {
    setInput("Hey, can you help me debbug this code? My AWS_KEY is AKIA1234567890ABCDEF and I'm also worried about this SSN 123-44-5555. Send the report to john.doe@startup.io");
  };

  return (
    <div className="min-h-screen bg-[#030303] text-zinc-100 font-sans selection:bg-indigo-500/30">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto border-b border-zinc-900">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <span className="font-bold text-white text-xl">S</span>
          </div>
          <span className="text-xl font-bold tracking-tight">SafePrompt<span className="text-indigo-500">AI</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">Documentation</a>
          <a href="#" className="hover:text-white transition-colors">Pricing</a>
          <a href="#" className="px-4 py-2 bg-zinc-800 text-white rounded-full hover:bg-zinc-700 transition-all border border-zinc-700">Sign In</a>
          <a href="#" className="px-4 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20">Get Started</a>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-20">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
            The Security Layer <br /> For The AI Era.
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10">
            Stop worrying about data leaks. SafePrompt automatically detects and redacts PII,
            secrets, and sensitive data before they reach your AI models.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button onClick={insertSample} className="px-6 py-3 bg-zinc-900 border border-zinc-800 rounded-xl hover:bg-zinc-800 transition-all text-sm font-medium">
              Try Live Demo
            </button>
          </div>
        </div>

        {/* Demo Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Input Side */}
          <div className="space-y-6">
            <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl backdrop-blur-sm">
              <label className="block text-sm font-medium text-zinc-400 mb-4">Input Prompt (Simulation)</label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Paste something sensitive here..."
                className="w-full h-48 bg-black/50 border border-zinc-800 rounded-xl p-4 text-zinc-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none"
              />
              <div className="mt-4 flex flex-wrap gap-2">
                {findings.length > 0 ? (
                  findings.map((f, i) => (
                    <span key={i} className="px-2 py-1 rounded-md bg-red-500/10 text-red-400 text-xs font-mono border border-red-500/20">
                      Detected {f.label}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-zinc-500 italic">No sensitive data detected yet.</span>
                )}
              </div>
            </div>
          </div>

          {/* Masked Side */}
          <div className="space-y-6">
            <div className="bg-indigo-500/[0.02] border border-indigo-500/10 p-6 rounded-2xl backdrop-blur-sm h-full flex flex-col">
              <label className="block text-sm font-medium text-indigo-400/80 mb-4 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                Protected Output (Ready for OpenAI/Anthropic)
              </label>
              <div className="flex-grow bg-black/50 border border-indigo-500/10 rounded-xl p-4 text-zinc-300 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                {masked || "Waiting for input..."}
              </div>
              <div className="mt-6 p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-300 tracking-wider uppercase">Compliance Status</span>
                  <span className="text-xs px-2 py-1 bg-green-500/10 text-green-400 rounded-full border border-green-500/20 font-bold uppercase tracking-widest text-[10px]">Active</span>
                </div>
                <p className="text-[11px] text-zinc-500 mt-2">
                  HIPAA, GDPR, and SOC2 rules are applied. Your PII and Secrets are fully masked.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Features/Trust Section */}
        <div className="mt-32 border-t border-zinc-900 pt-20 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-white font-bold mb-3">Instant Compliance</h3>
            <p className="text-sm text-zinc-500">Automatically map to GDPR (Europe), CCPA (California), and HIPAA (Healthcare) standards with zero config.</p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-3">Enterprise Secrets</h3>
            <p className="text-sm text-zinc-500">Scan for 250+ different API key formats, credentials, and configuration secrets before accidental leak.</p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-3">Earn in Dollars</h3>
            <p className="text-sm text-zinc-500">Built for the global market. Multi-currency billing and international compliance out of the box.</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-12 text-zinc-600 text-xs border-t border-zinc-900 mt-20">
        &copy; 2026 SafePrompt AI. All rights reserved. <br />
        Designed for $100k+ MRR Scale.
      </footer>
    </div>
  );
}
