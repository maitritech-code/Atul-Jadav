"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { usePortal } from "@/context/PortalContext";

export interface BreadcrumbCrumb {
  labelGu: string;
  labelEn: string;
  href?: string;
}

export function PortalBreadcrumbs({ items }: { items: BreadcrumbCrumb[] }) {
  const { lang } = usePortal();

  return (
    <nav aria-label="Breadcrumb" className="mb-4 no-print">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-600">
        <li>
          <Link
            href="/"
            className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-teal-700"
          >
            <Home className="h-3.5 w-3.5" />
            <span>{lang === "gu" ? "મુખ્ય પૃષ્ઠ" : "Home"}</span>
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={idx} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            {item.href ? (
              <Link
                href={item.href}
                className="font-medium text-slate-600 hover:text-teal-700"
              >
                {lang === "gu" ? item.labelGu : item.labelEn}
              </Link>
            ) : (
              <span className="font-semibold text-[#0f2342] line-clamp-1">
                {lang === "gu" ? item.labelGu : item.labelEn}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
