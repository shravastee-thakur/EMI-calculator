import { useState } from "react";
import { validateLoanInputs, calculateEMI } from "../utils/emiCalculator.js";

export default function EmiCalculator() {
  const [principal, setPrincipal] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("5");
  const [tenureUnit, setTenureUnit] = useState("years");

  const numericInputs = {
    principal: principal.trim() === "" ? NaN : Number(principal),
    annualRate: rate.trim() === "" ? NaN : Number(rate),
    tenureMonths:
      tenure.trim() === ""
        ? NaN
        : tenureUnit === "years"
          ? Number(tenure) * 12
          : Number(tenure),
  };

  const { isValid, errors } = validateLoanInputs(numericInputs);
  const result = isValid ? calculateEMI(numericInputs) : null;

  const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const interestRatio =
    result && result.totalPayable > 0
      ? Math.round((result.totalInterest / result.totalPayable) * 100)
      : 0;

  return (
    <div className="w-full max-w-md mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm p-4">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-indigo-600">
          Loan EMI Calculator
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Calculate monthly installments and total interest payable.
        </p>
      </div>

      <div className="space-y-4">
        {/* Loan Amount */}
        <div>
          <label
            htmlFor="principal"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Loan Amount (₹)
          </label>
          <input
            id="principal"
            type="number"
            min="1"
            step="1000"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            aria-invalid={!!errors.principal}
            className={`w-full px-3.5 py-2 rounded-lg border text-slate-900 focus:outline-none focus:ring-2 ${
              errors.principal
                ? "border-red-500 focus:ring-red-200"
                : "border-slate-300 focus:ring-indigo-200 focus:border-indigo-500"
            }`}
            placeholder="e.g. 500000"
          />
          {errors.principal && (
            <p className="text-xs text-red-600 mt-1">{errors.principal}</p>
          )}
        </div>

        {/* Interest Rate */}
        <div>
          <label
            htmlFor="rate"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            Annual Interest Rate (%)
          </label>
          <input
            id="rate"
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            aria-invalid={!!errors.annualRate}
            className={`w-full px-3.5 py-2 rounded-lg border text-slate-900 focus:outline-none focus:ring-2 ${
              errors.annualRate
                ? "border-red-500 focus:ring-red-200"
                : "border-slate-300 focus:ring-indigo-200 focus:border-indigo-500"
            }`}
            placeholder="e.g. 8.5"
          />
          {errors.annualRate && (
            <p className="text-xs text-red-600 mt-1">{errors.annualRate}</p>
          )}
        </div>

        {/* Tenure + Unit Toggle */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="tenure"
              className="block text-sm font-medium text-slate-700"
            >
              Loan Tenure
            </label>
            <div className="inline-flex rounded-md border border-slate-200 p-0.5 bg-slate-50 text-xs">
              <button
                type="button"
                onClick={() => setTenureUnit("years")}
                className={`px-2.5 py-1 rounded font-medium transition ${
                  tenureUnit === "years"
                    ? "bg-white text-indigo-600 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Years
              </button>
              <button
                type="button"
                onClick={() => setTenureUnit("months")}
                className={`px-2.5 py-1 rounded font-medium transition ${
                  tenureUnit === "months"
                    ? "bg-white text-indigo-600 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Months
              </button>
            </div>
          </div>
          <input
            id="tenure"
            type="number"
            min="1"
            step="1"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
            aria-invalid={!!errors.tenure}
            className={`w-full px-3.5 py-2 rounded-lg border text-slate-900 focus:outline-none focus:ring-2 ${
              errors.tenure
                ? "border-red-500 focus:ring-red-200"
                : "border-slate-300 focus:ring-indigo-200 focus:border-indigo-500"
            }`}
            placeholder={tenureUnit === "years" ? "e.g. 5" : "e.g. 60"}
          />
          {errors.tenure && (
            <p className="text-xs text-red-600 mt-1">{errors.tenure}</p>
          )}
        </div>
      </div>

      {/* Output Summary Card */}
      <div className="mt-3 pt-2 border-t border-slate-100">
        <div className="bg-slate-50 rounded-xl p-4 space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-slate-600">Monthly EMI</span>
            <span className="text-2xl font-bold text-indigo-600">
              {result ? formatINR(result.monthlyEmi) : "—"}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Total Interest</span>
            <span className="font-semibold text-slate-900">
              {result ? formatINR(result.totalInterest) : "—"}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Total Payable</span>
            <span className="font-medium text-slate-700">
              {result ? formatINR(result.totalPayable) : "—"}
            </span>
          </div>

          {/* Principal vs Interest Ratio Bar */}
          {result && (
            <div className="pt-2">
              <div className="w-full h-2 bg-indigo-200 rounded-full overflow-hidden flex">
                <div
                  className="bg-indigo-600 h-full transition-all duration-300"
                  style={{ width: `${100 - interestRatio}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                <span>Principal ({100 - interestRatio}%)</span>
                <span>Interest ({interestRatio}%)</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
