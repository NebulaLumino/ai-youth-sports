"use client";
import { useState } from "react";

function Page() {
  const [state, setState] = useState<Record<string, string>>({
          "sport":"Soccer",
          "ageGroup":"5-7 years",
          "experience":"Beginner",
          "goal":"Fun & Engagement",
        });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const accent = "lime";

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
        "sport": state["sport"],
        "ageGroup": state["ageGroup"],
        "experience": state["experience"],
        "goal": state["goal"],
        }),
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
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={"text-4xl font-bold mb-3 bg-gradient-to-r from-" + accent + "-400 to-" + accent + "-600 bg-clip-text text-transparent"}>
          AI Youth Sports Coach
        </h1>
        <p className="text-gray-400 text-sm">Age-appropriate training programs and coaching guidance for young athletes</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Parameters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">Sport</label>
            <select
              value={state["sport"]}
              onChange={e => setState(s => ({...s, "sport": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-lime-500"
            >
<option>Soccer</option><option>Basketball</option><option>Baseball</option><option>Football</option><option>Swimming</option><option>Tennis</option><option>Gymnastics</option><option>Martial Arts</option><option>Track & Field</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Age Group</label>
            <select
              value={state["ageGroup"]}
              onChange={e => setState(s => ({...s, "ageGroup": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-lime-500"
            >
<option>5-7 years</option><option>8-10 years</option><option>11-13 years</option><option>14-16 years</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Experience Level</label>
            <select
              value={state["experience"]}
              onChange={e => setState(s => ({...s, "experience": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-lime-500"
            >
<option>Beginner</option><option>Intermediate</option><option>Advanced</option>
            </select>
          </div>
          <div><label className="block text-sm font-medium mb-1">Primary Goal</label>
            <select
              value={state["goal"]}
              onChange={e => setState(s => ({...s, "goal": e.target.value}))}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-lime-500"
            >
<option>Fun & Engagement</option><option>Skill Development</option><option>Team Play</option><option>Competitive Development</option>
            </select>
          </div>
        </div>
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={"mt-5 px-8 py-3 rounded-lg font-semibold text-white transition-all " + (loading ? "bg-" + accent + "-700 cursor-not-allowed" : "bg-" + accent + "-600 hover:bg-" + accent + "-500")}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
        {error && <p className="mt-3 text-red-400 text-sm">{error}</p>}
      </div>
      {output && (
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Result</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-mono">{output}</pre>
        </div>
      )}
    </main>
  );
}
export default Page;
