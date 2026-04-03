"use client";

import { useState } from "react";

const SYSTEM_PROMPT = `You are an expert research scientist specializing in hypothesis generation. Based on the user's input about their research field, existing data, observations, and methodology preferences, generate 3-5 testable scientific hypotheses. For each hypothesis include:
1. Hypothesis statement (clear, testable, falsifiable)
2. Independent and dependent variables
3. Null and alternative hypothesis
4. Testability score (1-10) with justification
5. Proposed experimental approach
6. Potential literature gaps this addresses
7. Ethical considerations if relevant

Format output as structured markdown with clear headings.`;

export default function ResearchHypothesisPage() {
  const [researchField, setResearchField] = useState("");
  const [knownData, setKnownData] = useState("");
  const [observation, setObservation] = useState("");
  const [fundingLevel, setFundingLevel] = useState("");
  const [methodology, setMethodology] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!researchField.trim() || !observation.trim()) {
      setError("Please fill in at least the research field and your observation.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    const prompt = `Research Field: ${researchField}
Known Data: ${knownData}
Observation: ${observation}
Funding Level: ${fundingLevel}
Methodology Preference: ${methodology}`;
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(270, 70%, 65%)" }}>
            AI Research Hypothesis Generator
          </h1>
          <p className="text-gray-400">
            Generate testable scientific hypotheses with variables, testability scores, and proposed experiments.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Research Field *</label>
            <input value={researchField} onChange={(e) => setResearchField(e.target.value)} placeholder="e.g. Molecular Biology, Climate Science, Economics" className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Known Data / Prior Research</label>
            <textarea value={knownData} onChange={(e) => setKnownData(e.target.value)} placeholder="Describe existing data, prior research findings, or established facts in your field..." rows={4} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Key Observation *</label>
            <textarea value={observation} onChange={(e) => setObservation(e.target.value)} placeholder="What phenomenon or anomaly have you observed that needs explaining?" rows={3} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Funding Level</label>
            <select value={fundingLevel} onChange={(e) => setFundingLevel(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-violet-500 transition-colors">
              <option value="">Select funding level</option>
              <option>R01 / NSF Major (&gt;$500K/year)</option>
              <option>R21 / NSF Medium ($100-500K/year)</option>
              <option>R03 / NSF Small (&lt;$100K/year)</option>
              <option>Industry / Private Foundation</option>
              <option>Seed / Pilot Funding</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Methodology Preference</label>
            <select value={methodology} onChange={(e) => setMethodology(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-violet-500 transition-colors">
              <option value="">Select preferred methodology</option>
              <option>Randomized Controlled Trial</option>
              <option>Observational / Epidemiological</option>
              <option>Computational / Modeling</option>
              <option>Qualitative / Ethnographic</option>
              <option>Mixed Methods</option>
              <option>Field Experiment</option>
            </select>
          </div>
          {error && <p className="text-sm" style={{ color: "hsl(270, 70%, 65%)" }}>{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "hsl(270, 70%, 55%)" }}>
            {loading ? "Generating Hypotheses..." : "Generate Research Hypotheses"}
          </button>
        </form>

        {output && (
          <div className="mt-8">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">{output}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
