"use client";

import React, { useMemo, useState } from "react";
import {
  Calculator,
  Calendar,
  ExternalLink,
  GraduationCap,
  Info,
  Landmark,
  Wallet,
} from "lucide-react";
import type { ResourceItem } from "@/lib/types";
import { usePortal } from "@/context/PortalContext";
import { PortalBreadcrumbs } from "./PortalBreadcrumbs";
import { ResourceCard } from "./ResourceCard";

function diffYMD(fromStr: string, toStr: string) {
  const from = new Date(fromStr + "T00:00:00");
  const to = new Date(toStr + "T00:00:00");
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime()) || to < from) {
    return null;
  }
  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  let days = to.getDate() - from.getDate();

  if (days < 0) {
    const prevMonthEnd = new Date(to.getFullYear(), to.getMonth(), 0).getDate();
    days += prevMonthEnd;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }
  const totalDays = Math.floor((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24));
  const weekdaysGu = ["રવિવાર", "સોમવાર", "મંગળવાર", "બુધવાર", "ગુરુવાર", "શુક્રવાર", "શનિવાર"];
  const weekdaysEn = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return {
    years,
    months,
    days,
    totalDays,
    birthDayGu: weekdaysGu[from.getDay()],
    birthDayEn: weekdaysEn[from.getDay()],
  };
}

function getGsebGrade(pct: number): { grade: string; noteGu: string; noteEn: string } {
  if (pct >= 91) return { grade: "A1", noteGu: "શ્રેષ્ઠ (91% – 100%)", noteEn: "Outstanding (91% – 100%)" };
  if (pct >= 81) return { grade: "A2", noteGu: "અતિ ઉત્તમ (81% – 90.99%)", noteEn: "Excellent (81% – 90.99%)" };
  if (pct >= 71) return { grade: "B1", noteGu: "ખૂબ સારું (71% – 80.99%)", noteEn: "Very Good (71% – 80.99%)" };
  if (pct >= 61) return { grade: "B2", noteGu: "સારું (61% – 70.99%)", noteEn: "Good (61% – 70.99%)" };
  if (pct >= 51) return { grade: "C1", noteGu: "સંતોષકારક (51% – 60.99%)", noteEn: "Fair (51% – 60.99%)" };
  if (pct >= 41) return { grade: "C2", noteGu: "સામાન્ય (41% – 50.99%)", noteEn: "Average (41% – 50.99%)" };
  if (pct >= 33) return { grade: "D", noteGu: "પાસ (33% – 40.99%)", noteEn: "Pass (33% – 40.99%)" };
  if (pct >= 21) return { grade: "E1", noteGu: "સુધારાની જરૂર (21% – 32.99%)", noteEn: "Needs Improvement (21% – 32.99%)" };
  return { grade: "E2", noteGu: "સુધારાની જરૂર (0% – 20.99%)", noteEn: "Needs Improvement (0% – 20.99%)" };
}

export function CalculatorsClient({
  toolResources,
}: {
  toolResources: ResourceItem[];
}) {
  const { lang } = usePortal();

  // 1. Age Calculator state
  const [dob, setDob] = useState("2012-06-15");
  const [refDate, setRefDate] = useState("2026-06-01");
  const ageResult = useMemo(() => diffYMD(dob, refDate), [dob, refDate]);

  // 2. GSEB Grade Calculator state
  const [obtainedMarks, setObtainedMarks] = useState(465);
  const [totalMarks, setTotalMarks] = useState(600);
  const gradeResult = useMemo(() => {
    if (totalMarks <= 0 || obtainedMarks < 0 || obtainedMarks > totalMarks) return null;
    const pct = (obtainedMarks / totalMarks) * 100;
    return {
      pct: pct.toFixed(2),
      ...getGsebGrade(pct),
    };
  }, [obtainedMarks, totalMarks]);

  // 3. Loan EMI Calculator state
  const [principal, setPrincipal] = useState(500000);
  const [annualRate, setAnnualRate] = useState(8.5);
  const [tenureMonths, setTenureMonths] = useState(60);
  const emiResult = useMemo(() => {
    if (principal <= 0 || tenureMonths <= 0 || annualRate < 0) return null;
    if (annualRate === 0) {
      const emi = principal / tenureMonths;
      return { emi, totalPayable: principal, totalInterest: 0 };
    }
    const r = annualRate / 12 / 100;
    const factor = Math.pow(1 + r, tenureMonths);
    const emi = (principal * r * factor) / (factor - 1);
    const totalPayable = emi * tenureMonths;
    const totalInterest = totalPayable - principal;
    return { emi, totalPayable, totalInterest };
  }, [principal, annualRate, tenureMonths]);

  // 4. Salary & DA Estimator state (fully user-configurable, no unverified hardcoded rates)
  const [basicPay, setBasicPay] = useState(44900);
  const [daPercent, setDaPercent] = useState(53);
  const [hraPercent, setHraPercent] = useState(9);
  const [medicalAllowance, setMedicalAllowance] = useState(1000);
  const [deductions, setDeductions] = useState(5200);

  const salaryResult = useMemo(() => {
    const da = Math.round((basicPay * daPercent) / 100);
    const hra = Math.round((basicPay * hraPercent) / 100);
    const gross = basicPay + da + hra + medicalAllowance;
    const net = Math.max(0, gross - deductions);
    return { da, hra, gross, net };
  }, [basicPay, daPercent, hraPercent, medicalAllowance, deductions]);

  // 5. Retirement Date & Service Tenure Calculator
  const [empDob, setEmpDob] = useState("1975-08-15");
  const [doj, setDoj] = useState("2000-07-01");
  const [retireAge, setRetireAge] = useState<58 | 60>(58);

  const retireResult = useMemo(() => {
    const d = new Date(empDob + "T00:00:00");
    if (Number.isNaN(d.getTime())) return null;
    const retYear = d.getFullYear() + retireAge;
    const retMonth = d.getMonth();
    // Standard rule: end of the month in which employee attains retirement age (if born on 1st, previous month end)
    const isFirstOfMonth = d.getDate() === 1;
    const retireDateObj = isFirstOfMonth
      ? new Date(retYear, retMonth, 0)
      : new Date(retYear, retMonth + 1, 0);
    const yyyy = retireDateObj.getFullYear();
    const mm = String(retireDateObj.getMonth() + 1).padStart(2, "0");
    const dd = String(retireDateObj.getDate()).padStart(2, "0");
    const retireDateStr = `${yyyy}-${mm}-${dd}`;
    const serviceSpan = diffYMD(doj, retireDateStr);
    return { retireDateStr, serviceSpan, isFirstOfMonth };
  }, [empDob, doj, retireAge]);

  const fmtInr = (n: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-8">
      <PortalBreadcrumbs
        items={[
          {
            labelGu: "કેલ્ક્યુલેટર અને સોફ્ટવેર",
            labelEn: "Calculators & Tools",
          },
        ]}
      />

      <div className="rounded-2xl bg-gradient-to-br from-[#0f2342] via-[#163059] to-[#0f766e] p-6 sm:p-8 text-white shadow-sm">
        <span className="inline-block rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-0.5 text-xs font-semibold text-amber-200 mb-2">
          {lang === "gu"
            ? "૫ ઓનલાઇન કેલ્ક્યુલેટર્સ + બ્લોગના એક્સેલ સોફ્ટવેર"
            : "5 Interactive Web Calculators + Migrated Excel Utilities"}
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold">
          {lang === "gu"
            ? "કેલ્ક્યુલેટર, એક્સેલ શીટ્સ અને ઉપયોગી સોફ્ટવેર"
            : "Calculators, Excel Sheets & School Software"}
        </h1>
        <p className="mt-2 max-w-3xl text-sm sm:text-base text-slate-200">
          {lang === "gu"
            ? "મૂળ બ્લોગ પરના લોકપ્રિય એક્સેલ સાધનો (Age Calculator, Grade Finder, Loan EMI, Salary/Tax) પરથી તૈયાર કરેલા પારદર્શક ઓનલાઇન કેલ્ક્યુલેટર્સ — દરેક સાધનમાં ગણતરીના સૂત્રો અને ધારણાઓ સ્પષ્ટ દર્શાવેલ છે."
            : "Transparent web calculators modeled on the blog's popular Excel utilities (Age, Grade, EMI, Salary/Retirement), with explicit formulas and official verification notices."}
        </p>
      </div>

      {/* Transparency Notice */}
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs sm:text-sm text-amber-950 flex items-start gap-2.5">
        <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
        <p>
          {lang === "gu"
            ? "નોંધ: આ વેબ કેલ્ક્યુલેટર્સ પ્રાથમિક અંદાજ અને શૈક્ષણિક સહાય માટે છે. સત્તાવાર પગાર બિલ, ઇન્કમટેક્સ, પેન્શન, પ્રવેશ વય કે બોર્ડ ગ્રેડ માટે સંબંધિત સરકારી ઠરાવ / DDO કચેરી અથવા નીચે આપેલ મૂળ એક્સેલ શીટ્સ સાથે ચકાસણી કરવી."
            : "Disclosure: These web calculators provide indicative estimates. Always verify official payroll, tax, pension, admission age, or board grades against official Government Resolutions, DDO orders, or the linked source Excel sheets."}
        </p>
      </div>

      {/* 5 Interactive Calculators */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 1. Age Calculator */}
        <section
          id="age"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 border border-teal-200">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0f2342]">
                {lang === "gu"
                  ? "૧. ઉંમર ગણન યંત્ર (Age Calculator)"
                  : "1. Age & Cut-off Date Calculator"}
              </h2>
              <p className="text-xs text-slate-500">
                {lang === "gu"
                  ? "શાળા પ્રવેશ (૧ જૂન) અથવા કોઈ પણ તારીખે ચોક્કસ ઉંમર ગણો"
                  : "Exact calendar age in years, months, and days"}
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "જન્મ તારીખ (Date of Birth)" : "Date of Birth"}
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "ગણતરીની તારીખ (Reference Date)" : "As of Date"}
              <input
                type="date"
                value={refDate}
                onChange={(e) => setRefDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
          </div>

          {ageResult ? (
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
              <p className="text-lg font-bold text-[#0f2342]">
                {ageResult.years} {lang === "gu" ? "વર્ષ" : "Years"},{" "}
                {ageResult.months} {lang === "gu" ? "માસ" : "Months"},{" "}
                {ageResult.days} {lang === "gu" ? "દિવસ" : "Days"}
              </p>
              <p className="text-xs text-slate-600">
                {lang === "gu"
                  ? `જન્મ દિવસ: ${ageResult.birthDayGu} • કુલ દિવસો: ${ageResult.totalDays.toLocaleString()}`
                  : `Birth Weekday: ${ageResult.birthDayEn} • Total Days: ${ageResult.totalDays.toLocaleString()}`}
              </p>
            </div>
          ) : (
            <p className="text-xs text-rose-700">
              {lang === "gu"
                ? "ગણતરીની તારીખ જન્મ તારીખ કરતાં પછીની હોવી જોઈએ."
                : "Reference date must be on or after the date of birth."}
            </p>
          )}
          <p className="text-[11px] text-slate-500">
            {lang === "gu"
              ? "સૂત્ર: વાસ્તવિક ગ્રેગોરિયન કેલેન્ડર મહિના અને લીપ વર્ષ મુજબ ગણતરી."
              : "Formula: Exact Gregorian calendar month/day difference accounting for leap years."}
          </p>
        </section>

        {/* 2. GSEB Grade & Percentage Calculator */}
        <section
          id="grade"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 border border-blue-200">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0f2342]">
                {lang === "gu"
                  ? "૨. GSEB ટકાવારી અને ગ્રેડ કેલ્ક્યુલેટર"
                  : "2. GSEB Percentage & Grade Calculator"}
              </h2>
              <p className="text-xs text-slate-500">
                {lang === "gu"
                  ? "મેળવેલ ગુણ પરથી ટકાવારી અને A1 થી E2 ગ્રેડ જાણો"
                  : "Calculate percentage and standard A1–E2 grade band"}
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "મેળવેલ કુલ ગુણ (Obtained)" : "Obtained Marks"}
              <input
                type="number"
                min={0}
                value={obtainedMarks}
                onChange={(e) => setObtainedMarks(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "કુલ ગુણ (Max Marks)" : "Total Marks"}
              <input
                type="number"
                min={1}
                value={totalMarks}
                onChange={(e) => setTotalMarks(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
          </div>

          {gradeResult ? (
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">
                  {lang === "gu" ? "ટકાવારી (Percentage)" : "Percentage"}
                </p>
                <p className="text-2xl font-bold text-[#0f2342]">{gradeResult.pct}%</p>
                <p className="text-xs text-slate-600">
                  {lang === "gu" ? gradeResult.noteGu : gradeResult.noteEn}
                </p>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0f2342] text-2xl font-extrabold text-amber-300">
                {gradeResult.grade}
              </div>
            </div>
          ) : (
            <p className="text-xs text-rose-700">
              {lang === "gu"
                ? "માન્ય ગુણ દાખલ કરો (મેળવેલ ગુણ <= કુલ ગુણ)."
                : "Enter valid marks (obtained <= total)."}
            </p>
          )}
          <p className="text-[11px] text-slate-500">
            {lang === "gu"
              ? "ધારણા: પ્રમાણિત GSEB ૯-પોઇન્ટ સ્કેલ (A1: 91+, A2: 81–90, B1: 71–80, B2: 61–70, C1: 51–60, C2: 41–50, D: 33–40). પર્સેન્ટાઇલ રેન્ક વિદ્યાર્થી સમૂહના ડેટા પર આધારિત હોવાથી તે માટે બોર્ડ/પરિણામ એક્સેલ શીટ વાપરવી."
              : "Assumption: Standard 9-point GSEB grade bands (A1: 91+, ..., D: 33–40). Percentile Rank depends on cohort distribution; use the linked Excel result software for cohort PR."}
          </p>
        </section>

        {/* 3. Loan & EMI Calculator */}
        <section
          id="emi"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
              <Landmark className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0f2342]">
                {lang === "gu"
                  ? "૩. લોન અને EMI વ્યાજ કેલ્ક્યુલેટર"
                  : "3. Loan & EMI Calculator"}
              </h2>
              <p className="text-xs text-slate-500">
                {lang === "gu"
                  ? "વાહન, મકાન કે વ્યક્તિગત લોનનો માસિક હપ્તો અને કુલ વ્યાજ"
                  : "Monthly EMI, total interest, and total repayment"}
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "લોન રકમ (₹)" : "Principal (₹)"}
              <input
                type="number"
                min={1000}
                step={5000}
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "વાર્ષિક વ્યાજ (%)" : "Interest Rate (% p.a.)"}
              <input
                type="number"
                min={0}
                max={40}
                step={0.1}
                value={annualRate}
                onChange={(e) => setAnnualRate(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "મુદત (મહિના)" : "Tenure (Months)"}
              <input
                type="number"
                min={1}
                max={480}
                value={tenureMonths}
                onChange={(e) => setTenureMonths(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
          </div>

          {emiResult && (
            <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 border border-slate-200 p-4 text-center">
              <div>
                <p className="text-[11px] text-slate-500">
                  {lang === "gu" ? "માસિક હપ્તો (EMI)" : "Monthly EMI"}
                </p>
                <p className="text-base sm:text-lg font-bold text-[#0f2342]">
                  {fmtInr(emiResult.emi)}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">
                  {lang === "gu" ? "કુલ વ્યાજ" : "Total Interest"}
                </p>
                <p className="text-base sm:text-lg font-bold text-amber-700">
                  {fmtInr(emiResult.totalInterest)}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">
                  {lang === "gu" ? "કુલ ચૂકવણી" : "Total Payable"}
                </p>
                <p className="text-base sm:text-lg font-bold text-teal-700">
                  {fmtInr(emiResult.totalPayable)}
                </p>
              </div>
            </div>
          )}
          <p className="text-[11px] text-slate-500">
            {lang === "gu"
              ? "સૂત્ર: માનક ઘટતા વ્યાજ (Reducing Balance) EMI = P × r × (1+r)ⁿ / ((1+r)ⁿ - 1)."
              : "Formula: Standard reducing-balance EMI = P × r × (1+r)^n / ((1+r)^n - 1)."}
          </p>
        </section>

        {/* 4. Salary & DA Estimator */}
        <section
          id="salary"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0f2342]">
                {lang === "gu"
                  ? "૪. પગાર અને DA અંદાજ સાધન (Salary Estimator)"
                  : "4. Salary & DA Estimator (Editable Rates)"}
              </h2>
              <p className="text-xs text-slate-500">
                {lang === "gu"
                  ? "મૂળ પગાર, મોંઘવારી ભથ્થું (%), HRA (%) અને કપાત દાખલ કરી અંદાજિત પગાર ગણો"
                  : "Enter your Basic Pay, current DA%, HRA%, and deductions"}
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "મૂળ પગાર (Basic ₹)" : "Basic Pay (₹)"}
              <input
                type="number"
                min={0}
                step={100}
                value={basicPay}
                onChange={(e) => setBasicPay(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "મોંઘવારી ભથ્થું (DA %)" : "DA (%)"}
              <input
                type="number"
                min={0}
                max={200}
                value={daPercent}
                onChange={(e) => setDaPercent(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "ઘરભાડા ભથ્થું (HRA %)" : "HRA (%)"}
              <input
                type="number"
                min={0}
                max={50}
                value={hraPercent}
                onChange={(e) => setHraPercent(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "મેડિકલ / અન્ય ભથ્થા (₹)" : "Medical / Other Allowances (₹)"}
              <input
                type="number"
                min={0}
                value={medicalAllowance}
                onChange={(e) => setMedicalAllowance(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "કુલ કપાત (GPF/NPS/PT/TDS ₹)" : "Total Deductions (₹)"}
              <input
                type="number"
                min={0}
                value={deductions}
                onChange={(e) => setDeductions(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-xl bg-slate-50 border border-slate-200 p-3 text-center">
            <div>
              <p className="text-[11px] text-slate-500">DA</p>
              <p className="text-sm font-bold text-[#0f2342]">{fmtInr(salaryResult.da)}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">HRA</p>
              <p className="text-sm font-bold text-[#0f2342]">{fmtInr(salaryResult.hra)}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">
                {lang === "gu" ? "કુલ પગાર (Gross)" : "Gross"}
              </p>
              <p className="text-sm font-bold text-teal-700">{fmtInr(salaryResult.gross)}</p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">
                {lang === "gu" ? "હાથ પર પગાર (Net)" : "Net Pay"}
              </p>
              <p className="text-sm font-bold text-emerald-700">{fmtInr(salaryResult.net)}</p>
            </div>
          </div>
          <p className="text-[11px] text-slate-500">
            {lang === "gu"
              ? "ધારણા: DA અને HRA ના ટકા વપરાશકર્તા દ્વારા ભરેલા દર મુજબ ગણાય છે. વર્તમાન સરકારી DA/HRA દર અને FY 26-27 ઇન્કમટેક્સ માટે મૂળ બ્લોગની 'INCOME TAX 26-27' એક્સેલ શીટ ચકાસો."
              : "Assumption: Uses user-entered DA% & HRA% applied to Basic Pay. Always verify current DA/HRA G.R. rates and Income Tax slabs via the linked FY 26-27 Excel sheets."}
          </p>
        </section>

        {/* 5. Retirement Date & Service Tenure Calculator */}
        <section
          id="retirement"
          className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#0f2342]">
                {lang === "gu"
                  ? "૫. નિવૃત્તિ તારીખ અને નોકરી અવધિ કેલ્ક્યુલેટર (Retirement & Service Tenure)"
                  : "5. Retirement Date & Service Tenure Estimator"}
              </h2>
              <p className="text-xs text-slate-500">
                {lang === "gu"
                  ? "જન્મ તારીખ અને જોડાવાની તારીખ મુજબ વયનિવૃત્તિ માસની અંતિમ તારીખ અને કુલ સેવા અવધિ"
                  : "Superannuation month-end date and total service span"}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "કર્મચારી જન્મ તારીખ" : "Employee Date of Birth"}
              <input
                type="date"
                value={empDob}
                onChange={(e) => setEmpDob(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "નોકરીમાં જોડાયાની તારીખ" : "Date of Joining"}
              <input
                type="date"
                value={doj}
                onChange={(e) => setDoj(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
              />
            </label>
            <label className="block text-xs font-semibold text-slate-700">
              {lang === "gu" ? "નિવૃત્તિ વય (વર્ષ)" : "Superannuation Age"}
              <select
                value={retireAge}
                onChange={(e) => setRetireAge(Number(e.target.value) as 58 | 60)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                <option value={58}>58 {lang === "gu" ? "વર્ષ" : "Years"}</option>
                <option value={60}>60 {lang === "gu" ? "વર્ષ" : "Years"}</option>
              </select>
            </label>
          </div>

          {retireResult && (
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">
                  {lang === "gu" ? "અંદાજિત વયનિવૃત્તિ તારીખ" : "Estimated Retirement Date"}
                </p>
                <p className="text-xl font-bold text-[#0f2342]">
                  {retireResult.retireDateStr}
                </p>
              </div>
              {retireResult.serviceSpan && (
                <div>
                  <p className="text-xs text-slate-500">
                    {lang === "gu" ? "કુલ સેવા અવધિ" : "Total Service Tenure"}
                  </p>
                  <p className="text-lg font-bold text-teal-700">
                    {retireResult.serviceSpan.years} {lang === "gu" ? "વર્ષ" : "Yrs"},{" "}
                    {retireResult.serviceSpan.months} {lang === "gu" ? "માસ" : "Mos"},{" "}
                    {retireResult.serviceSpan.days} {lang === "gu" ? "દિવસ" : "Days"}
                  </p>
                </div>
              )}
            </div>
          )}
          <p className="text-[11px] text-slate-500">
            {lang === "gu"
              ? "ધારણા: ૧ લી તારીખે જન્મ હોય તો આગલા મહિનાની અંતિમ તારીખ અને અન્ય તારીખે તે જ મહિનાની અંતિમ તારીખ ગણવામાં આવેલ છે. આપના કેડર મુજબ લાગુ પડતા GCSR/નિવૃત્તિ વય નિયમ (૫૮ કે ૬૦ વર્ષ) કચેરીમાંથી ચકાસવા."
              : "Assumption: Month-end of superannuation month (or previous month-end if DOB is 1st). Verify applicable cadre retirement age (58 vs 60) under current GCSR/Government rules."}
          </p>
        </section>
      </div>

      {/* Original Migrated Software, Excel & Tax Resources */}
      <section className="space-y-4 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-[#0f2342]">
              {lang === "gu"
                ? `મૂળ બ્લોગના સોફ્ટવેર અને એક્સેલ સાધનો (${toolResources.length})`
                : `Migrated Blog Software & Excel Utilities (${toolResources.length})`}
            </h2>
            <p className="text-sm text-slate-600">
              {lang === "gu"
                ? "Income Tax 26-27, પરિણામ સોફ્ટવેર, E-GR, ટાઈમટેબલ અને ઉપયોગી એક્સેલ ફાઇલો"
                : "Original Income Tax 26-27, Result software, E-GR, Timetable & Excel sheets"}
            </p>
          </div>
          <a
            href="https://atuljadav.blogspot.com/p/result-software.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:underline"
          >
            <span>{lang === "gu" ? "મૂળ Software પેજ" : "Original Software Page"}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {toolResources.map((item) => (
            <ResourceCard key={item.slug} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
