"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { ReliefOutcome } from "@/lib/recommendations";

const OPTIONS: Array<{ outcome: ReliefOutcome; label: string }> = [
  { outcome: "better", label: "Better" },
  { outcome: "a-little", label: "A little" },
  { outcome: "not-yet", label: "Not yet" },
];

const OUTCOME_MESSAGES: Record<ReliefOutcome, string> = {
  better: "I’m glad this created some relief.",
  "a-little": "A small shift still counts.",
  "not-yet": "That’s okay. Another practice or more support may fit better.",
};

export default function ReliefCheckIn({
  onSelect,
}: {
  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
  onSelect: (outcome: ReliefOutcome) => void;
}) {
  const [selected, setSelected] = useState<ReliefOutcome | null>(null);

  const selectOutcome = (outcome: ReliefOutcome) => {
    setSelected(outcome);
    onSelect(outcome);
  };

  return (
    <section
      aria-label="Relief check-in"
      className="rounded-xl border border-gray-200 bg-gray-50/80 p-4 text-left dark:border-gray-700 dark:bg-gray-800/50"
    >
      <h3 className="mb-1 text-center font-semibold">How do you feel now?</h3>
      <p className="mb-3 text-center text-xs">
        Your answer stays only on this device.
      </p>
      <div className="grid grid-cols-3 gap-2">
        {OPTIONS.map(({ outcome, label }) => (
          <Button
            key={outcome}
            type="button"
            variant={selected === outcome ? "calm" : "outline"}
            size="sm"
            aria-pressed={selected === outcome}
            onClick={() => selectOutcome(outcome)}
          >
            {label}
          </Button>
        ))}
      </div>
      <p className="mt-3 min-h-5 text-center text-xs" aria-live="polite">
        {selected ? OUTCOME_MESSAGES[selected] : ""}
      </p>
    </section>
  );
}
