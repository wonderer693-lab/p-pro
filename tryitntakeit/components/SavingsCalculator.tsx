"use client";

import { useState } from "react";

interface Props {
  expensiveName: string;
  expensivePrice: number;
  alternativeName: string;
  alternativePrice: number;
  alternativeLink: string;
  variant?: "sticky" | "inline";
  showHeading?: boolean;
}

export default function SavingsCalculator({
  expensiveName,
  expensivePrice,
  alternativeName,
  alternativePrice,
  alternativeLink,
  variant = "sticky",
  showHeading = true,
}: Props) {
  const [seats, setSeats] = useState(5);
  const noHeading = showHeading === false;
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const monthlyDiff = expensivePrice - alternativePrice;
  const annualSavings = Math.round(monthlyDiff * seats * 12);

  const inner = (
    <>
      <div className="flex items-center gap-3">
        <span className="whitespace-nowrap text-xs font-medium text-slate-700 sm:text-sm">
          Team size:
        </span>
        <input
          type="range"
          min={1}
          max={50}
          value={seats}
          onChange={(e) => setSeats(Number(e.target.value))}
          className="accent-emerald-500 w-20 sm:w-32"
        />
        <span className="w-6 text-center text-sm font-semibold text-slate-900">
          {seats}
        </span>
      </div>
      <div className="text-xs leading-tight sm:text-sm">
        <span className="text-slate-500">Save </span>
        <span className="text-base font-bold text-emerald-600 sm:text-lg">
          ${annualSavings.toLocaleString()}/yr
        </span>
        <span className="hidden text-slate-400 sm:inline">
          {" "}
          switching from {expensiveName}
        </span>
      </div>
      <div className="text-[10px] text-slate-400 leading-tight">
        (${expensivePrice} - ${alternativePrice}) &times; {seats} seat{seats > 1 ? "s" : ""} &times; 12 months = ${annualSavings.toLocaleString()}/yr
      </div>
      <a
        href={alternativeLink}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="btn-primary !px-3 !py-1.5 whitespace-nowrap text-xs sm:!px-4 sm:!py-2 sm:text-sm"
      >
        Try {alternativeName} &rarr;
      </a>
    </>
  );

  if (variant === "inline") {
    return (
      <div className="card-glass p-5">
        {!noHeading && (
          <h3 className="mb-3 font-semibold text-slate-800">
            How Much Can You Save?
          </h3>
        )}
        <div className="flex flex-wrap items-center gap-4">{inner}</div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-emerald-200 bg-white/95 shadow-lg backdrop-blur-xl animate-slide-up">
      <div className="mx-auto max-w-5xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {inner}
          <button
            onClick={() => setVisible(false)}
            className="shrink-0 p-1 text-slate-400 hover:text-slate-600"
            aria-label="Close savings calculator"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
