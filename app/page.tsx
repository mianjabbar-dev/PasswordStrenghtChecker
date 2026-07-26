"use client";

import React, { useState, useEffect } from "react";

export default function PasswordStrengthChecker() {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState(0);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  // Live strength aur suggestions calculate karne ke liye
  useEffect(() => {
    let score = 0;
    let newSuggestions: string[] = [];

    if (!password) {
      setStrength(0);
      setSuggestions([]);
      return;
    }

    if (password.length < 8) newSuggestions.push("Add at least 8 characters");
    else score += 1;

    if (!/[A-Z]/.test(password)) newSuggestions.push("Add an uppercase letter");
    else score += 1;

    if (!/[a-z]/.test(password)) newSuggestions.push("Add a lowercase letter");
    else score += 1;

    if (!/[0-9]/.test(password)) newSuggestions.push("Add a number");
    else score += 1;

    if (!/[^A-Za-z0-9]/.test(password)) newSuggestions.push("Add a special character (!@#$)");
    else score += 1;

    setStrength(score);
    setSuggestions(newSuggestions);
  }, [password]);

  const handleCopy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Meter ka color score ke hisab se set karna
  const getMeterColor = () => {
    if (strength === 0) return "bg-gray-200";
    if (strength <= 2) return "bg-red-500";
    if (strength === 3 || strength === 4) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getStrengthText = () => {
    if (strength === 0) return "";
    if (strength <= 2) return "Weak";
    if (strength === 3 || strength === 4) return "Good";
    return "Strong";
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Password Checker
        </h1>

        <div className="relative mb-6">
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Type your password..."
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all pr-12 text-gray-700"
          />
          <button
            onClick={handleCopy}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            title="Copy Password"
          >
            {copied ? (
              <span className="text-green-500 text-sm font-medium">Copied!</span>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            )}
          </button>
        </div>

        {/* Live Strength Meter */}
        <div className="mb-2 flex gap-1 h-1.5">
          {[...Array(5)].map((_, index) => (
            <div
              key={index}
              className={`h-full flex-1 rounded-full transition-all duration-300 ${
                index < strength ? getMeterColor() : "bg-gray-100"
              }`}
            />
          ))}
        </div>
        
        <div className="flex justify-between items-center mb-6 h-5">
          <span className="text-sm font-medium text-gray-500">
            {password ? getStrengthText() : "Start typing..."}
          </span>
        </div>

        {/* Dynamic Suggestions */}
        {suggestions.length > 0 && (
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Suggestions for improvement
            </h3>
            <ul className="space-y-1.5">
              {suggestions.map((suggestion, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="text-gray-400 mt-0.5">•</span>
                  {suggestion}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}