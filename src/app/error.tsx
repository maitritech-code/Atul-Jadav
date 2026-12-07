"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-4">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-700">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h2 className="text-2xl font-bold text-[#0f2342]">
        માફ કરશો, પૃષ્ઠ લોડ કરવામાં ત્રુટિ આવી
      </h2>
      <p className="text-sm text-slate-600">
        {error?.message || "Something went wrong while loading this page."}
      </p>
      <div className="flex items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0f2342] px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          ફરી પ્રયાસ કરો / Retry
        </button>
        <Link
          href="/"
          className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          મુખ્ય પૃષ્ઠ
        </Link>
      </div>
    </div>
  );
}
