import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-5">
      <p className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
        404 — Page Not Found
      </p>
      <h1 className="text-3xl font-bold text-[#0f2342]">
        આ પૃષ્ઠ ઉપલબ્ધ નથી | Page Not Found
      </h1>
      <p className="text-sm sm:text-base text-slate-600">
        તમે શોધી રહેલ પૃષ્ઠ ખસેડવામાં આવ્યું હોઈ શકે છે અથવા લિંક ખોટી છે. તમામ ૧૭૩ શૈક્ષણિક લેખો અને પરિપત્રો શોધવા નીચેના બટનનો ઉપયોગ કરો.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0f2342] px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
        >
          <ArrowLeft className="h-4 w-4" />
          મુખ્ય પૃષ્ઠ પર જાઓ
        </Link>
        <Link
          href="/resources"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0f2342] hover:bg-slate-50"
        >
          <Search className="h-4 w-4 text-teal-700" />
          સાહિત્ય શોધો
        </Link>
      </div>
    </div>
  );
}
