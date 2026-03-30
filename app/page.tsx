"use client";

import { useState } from "react";

export default function YouthSportsPage() {
  const [form, setForm] = useState({
    childAge: "",
    sportInterest: "",
    physicalDevelopment: "",
    priorExperience: "",
    goals: "",
    trainingDays: "3",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(105, 70%, 40%)" }}>
            Youth Sports Development Plan Generator
          </h1>
          <p className="text-gray-400 text-lg">
            Generate a developmentally appropriate sports skill plan with cross-training and rest recommendations for young athletes.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Child's Age</label>
              <input
                type="number"
                name="childAge"
                required
                min="4"
                max="18"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
                placeholder="e.g. 11"
                value={form.childAge}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Sport Interest</label>
              <input
                type="text"
                name="sportInterest"
                required
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
                placeholder="e.g. Soccer, basketball, swimming..."
                value={form.sportInterest}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Physical Development Stage</label>
              <select
                name="physicalDevelopment"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                value={form.physicalDevelopment}
                onChange={handleChange}
              >
                <option value="">Select...</option>
                <option value="early">Early Childhood (ages 4-7)</option>
                <option value="middle">Middle Childhood (ages 8-11)</option>
                <option value="preadolescent">Preadolescent (ages 12-14)</option>
                <option value="adolescent">Adolescent (ages 15-18)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Training Days per Week</label>
              <select
                name="trainingDays"
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                value={form.trainingDays}
                onChange={handleChange}
              >
                <option value="2">2 days</option>
                <option value="3">3 days</option>
                <option value="4">4 days</option>
                <option value="5">5 days</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Prior Sports Experience</label>
            <textarea
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
              rows={2}
              placeholder="e.g. 2 years soccer, no prior organized sports, competitive swimmer..."
              value={form.priorExperience}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Development Goals</label>
            <textarea
              required
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 transition-colors"
              rows={2}
              placeholder="e.g. Make school team, develop coordination, learn multiple sports, prevent specialization injury..."
              value={form.goals}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "hsl(105, 70%, 40%)" }}
          >
            {loading ? "Generating Youth Plan..." : "Generate Youth Sports Development Plan"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-xl text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-200">Your Youth Sports Development Plan</h2>
              <span className="text-xs text-gray-500">AI Generated</span>
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}

        <p className="mt-8 text-center text-gray-600 text-xs">
          Youth athletes need age-appropriate training. This plan is a framework — always consult with coaches and pediatric specialists.
        </p>
      </div>
    </div>
  );
}
