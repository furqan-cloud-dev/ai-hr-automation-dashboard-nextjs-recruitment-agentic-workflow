"use client";

import { useState } from "react";

export function ExplainabilityModal({ evaluation }: { evaluation: any }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-sm text-indigo-600 hover:underline"
      >
        View AI reasoning
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-lg">
            <h3 className="text-lg font-semibold">AI Evaluation Reasoning</h3>

            <div className="mt-4 space-y-3 text-lg text-slate-600">
              <p>
                <strong>Decision:</strong> {evaluation.decision}
              </p>
              <p>
                <strong>Score Basis:</strong> Technical alignment, experience
                depth, automation relevance, and system scalability.
              </p>
              <p>
                <strong>Why this score:</strong> {evaluation.reasoning}
              </p>

              <div>
                <strong>Signals Considered:</strong>
                <ul className="mt-1 list-disc pl-5">
                  <li>Years of relevant experience</li>
                  <li>Python & automation depth</li>
                  <li>System & AI architecture exposure</li>
                  <li>Production-readiness indicators</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 text-right">
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
