"use client";

import { parseDebitCreditAmount } from "@/lib/calculators/number-utils";

import { memo, useCallback, useMemo, useRef, useState } from "react";
import { useCurrency } from "@/components/currency/CurrencyProvider";
import { analyzeTrialBalance } from "@/lib/calculators/trial-balance";
import type { TrialBalanceRow } from "@/lib/calculators/trial-balance";
import { Check, Minus, Plus, TriangleAlert, X } from "lucide-react";
import { compactToolInputClass, toolButtonClass } from "@/components/tools/ToolWorkspace";
import styles from "./TrialBalanceCalculator.module.css";

type BalanceSide = "debit" | "credit";

type EditableTrialBalanceRow = {
  id: string;
  side?: BalanceSide;
  accountName: string;
  debit: string;
  credit: string;
};

const initialRows: EditableTrialBalanceRow[] = [
  { id: "row-1", accountName: "", debit: "", credit: "" }
];

const exampleRows: EditableTrialBalanceRow[] = [
  { id: "cash", accountName: "Cash", debit: "8500", credit: "" },
  { id: "receivables", accountName: "Accounts receivable", debit: "2400", credit: "" },
  { id: "equipment", accountName: "Equipment", debit: "6000", credit: "" },
  { id: "payables", accountName: "Accounts payable", debit: "", credit: "1800" },
  { id: "capital", accountName: "Owner’s capital", debit: "", credit: "10000" },
  { id: "revenue", accountName: "Service revenue", debit: "", credit: "7500" },
  { id: "rent", accountName: "Rent expense", debit: "1200", credit: "" },
  { id: "wages", accountName: "Wages expense", debit: "1200", credit: "" }
];

const invalidAmountMessage = "Please enter valid numeric debit and credit amounts.";
const amountInputClass = `${compactToolInputClass} text-right font-medium tabular-nums`;

type TrialBalanceRowField = "accountName" | BalanceSide;

const TrialBalanceRowEditor = memo(function TrialBalanceRowEditor({
  canRemove,
  currency,
  index,
  match,
  onRemove,
  onSideChange,
  onUpdate,
  row
}: {
  canRemove: boolean;
  currency: string;
  index: number;
  match: boolean;
  onRemove: (id: string) => void;
  onSideChange: (id: string, side: BalanceSide) => void;
  onUpdate: (id: string, field: TrialBalanceRowField, value: string) => void;
  row: EditableTrialBalanceRow;
}) {
  const parsedDebit = parseDebitCreditAmount(row.debit);
  const parsedCredit = parseDebitCreditAmount(row.credit);
  const hasDebit = parsedDebit !== null && parsedDebit > 0;
  const hasCredit = parsedCredit !== null && parsedCredit > 0;
  const side = row.side ?? (row.credit !== "" ? "credit" : "debit");

  function amountInput(field: BalanceSide, mobile = false) {
    const disabled = field === "debit" ? hasCredit : hasDebit;
    return (
      <input
        aria-label={`Row ${index + 1} ${field} amount${mobile ? ` (${currency})` : ""}`}
        aria-invalid={(field === "debit" ? parsedDebit : parsedCredit) === null || undefined}
        className={`${amountInputClass} ${mobile ? "max-lg:text-base" : ""} ${match && !disabled ? "ring-2 ring-warning" : ""}`}
        disabled={disabled}
        inputMode="decimal"
        min="0"
        onChange={(event) => onUpdate(row.id, field, event.target.value)}
        placeholder="0.00"
        step="0.01"
        type="number"
        value={row[field]}
      />
    );
  }

  return (
    <div className="min-w-0 border-t border-slate-200 pt-3 first:border-t-0 first:pt-0 lg:border-0 lg:p-0">
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_2.75rem] gap-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_2.75rem] lg:gap-3">
        <div className="min-w-0">
          <input
            aria-label={`Row ${index + 1} account name`}
            className={`${compactToolInputClass} max-lg:text-base`}
            onChange={(event) => onUpdate(row.id, "accountName", event.target.value)}
            placeholder="Account name"
            value={row.accountName}
          />
        </div>
        <div className="hidden min-w-0 lg:block">{amountInput("debit")}</div>
        <div className="hidden min-w-0 lg:block">{amountInput("credit")}</div>
        <div className="flex items-end lg:items-center">
          <button
            aria-label={`Remove row ${index + 1}`}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-50 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
            disabled={!canRemove}
            onClick={() => onRemove(row.id)}
            type="button"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
        <div className="col-span-2 flex min-w-0 flex-wrap items-center gap-2 lg:hidden">
          <div role="group" aria-label={`Row ${index + 1} balance side`} className="flex rounded-lg">
            {(["debit", "credit"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={side === option}
                className={`${side === option ? "action-primary" : "action-secondary"} h-11 px-3 text-sm font-semibold capitalize first:rounded-l-lg last:rounded-r-lg focus-visible:z-10`}
                onClick={() => onSideChange(row.id, option)}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="min-w-0 flex-[1_1_7rem]">{amountInput(side, true)}</div>
        </div>
      </div>
    </div>
  );
});

export function TrialBalanceCalculator() {
  const [rows, setRows] = useState<EditableTrialBalanceRow[]>(initialRows);
  const [previousRows, setPreviousRows] = useState<EditableTrialBalanceRow[] | null>(null);
  const exampleButton = useRef<HTMLButtonElement>(null);
  const { currency, formatCurrency } = useCurrency();

  const calculation = useMemo(() => {
    const parsedRows = rows.map((row) => ({
      row,
      debit: parseDebitCreditAmount(row.debit),
      credit: parseDebitCreditAmount(row.credit)
    }));

    if (parsedRows.some((row) => row.debit === null || row.credit === null)) {
      return {
        ...analyzeTrialBalance([]),
        message: invalidAmountMessage
      };
    }

    const calculationRows: TrialBalanceRow[] = parsedRows.map(({ row, debit, credit }) => ({
      id: row.id,
      accountName: row.accountName,
      debit: debit ?? 0,
      credit: credit ?? 0
    }));

    return {
      ...analyzeTrialBalance(calculationRows),
      message: ""
    };
  }, [rows]);

  const result = calculation.result;
  const lowerSide = calculation.higherSide === "debit" ? "credit" : "debit";
  const matchedRows = rows.flatMap((row, index) =>
    calculation.matches.has(row.id) ? [index + 1] : []
  );
  const hasAmounts = rows.some((row) => row.debit.trim() !== "" || row.credit.trim() !== "");
  const hasResult = hasAmounts && !calculation.message;
  const statusLabel = calculation.message
    ? "Check your entries"
    : !hasAmounts
      ? "Waiting for entries"
      : result.isBalanced ? "Balanced" : "Not balanced";
  const StatusIcon = calculation.message || (hasAmounts && !result.isBalanced)
    ? TriangleAlert
    : hasAmounts ? Check : Minus;
  const statusMessage = calculation.message
    ? "Correct the invalid amount to see your result."
    : !hasAmounts
      ? "Enter a debit or credit amount to see the totals."
      : result.isBalanced
        ? "Total debits equal total credits."
        : result.difference === 0
          ? "The totals differ by less than 0.01. Check amounts with more than two decimal places."
          : `${calculation.higherSide === "debit" ? "Debit" : "Credit"} total is ${formatCurrency(result.difference)} higher than ${lowerSide} total.`;

  function loadExample() {
    if (!previousRows) setPreviousRows(rows);
    setRows(exampleRows);
  }

  const updateRow = useCallback((
    id: string,
    field: TrialBalanceRowField,
    value: string
  ) => {
    if ((field === "debit" || field === "credit") && value.includes("-")) {
      return;
    }

    setRows((currentRows) =>
      currentRows.map((row) => {
        if (row.id !== id) {
          return row;
        }

        if (field === "accountName") return { ...row, accountName: value };
        const opposite = field === "debit" ? "credit" : "debit";
        return {
          ...row,
          side: value === "" && row[opposite] !== "" ? opposite : field,
          [field]: value,
          [opposite]: value === "" ? row[opposite] : ""
        };
      })
    );
  }, []);

  const changeSide = useCallback((id: string, side: BalanceSide) => {
    setRows((currentRows) => currentRows.map((row) => {
      if (row.id !== id) return row;
      const amount = row.debit || row.credit;
      return {
        ...row,
        side,
        debit: side === "debit" ? amount : "",
        credit: side === "credit" ? amount : ""
      };
    }));
  }, []);

  function addRow() {
    const id = `row-${Date.now()}`;
    setRows((currentRows) => [
      ...currentRows,
      {
        id,
        accountName: "",
        debit: "",
        credit: ""
      }
    ]);
  }

  const removeRow = useCallback((id: string) => {
    setRows((currentRows) => currentRows.filter((row) => row.id !== id));
  }, []);

  return (
    <section aria-labelledby="trial-balance-calculator-heading" className="grid min-w-0 border-y border-slate-200 bg-white sm:rounded-lg sm:border lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
      <h2 className="sr-only" id="trial-balance-calculator-heading">Trial balance entries and result</h2>
      <div className={`${styles.summary} sticky z-tool-sticky flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-slate-200 bg-surface-subtle px-3 py-2 text-sm lg:hidden`}>
        <span className="flex items-center gap-2 font-semibold text-slate-950">
          <StatusIcon aria-hidden="true" className={`h-4 w-4 shrink-0 ${StatusIcon === Check ? "text-positive" : StatusIcon === TriangleAlert ? "text-warning" : "text-slate-600"}`} />
          {statusLabel}
        </span>
        <span className="min-w-0 break-words text-right text-slate-600">
          Difference <strong className="tabular-nums text-slate-950">{hasResult ? formatCurrency(result.difference) : "—"}</strong>
        </span>
      </div>
      <div className={`${styles.editor} min-w-0 py-5 sm:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-slate-950">Account balances</h3>
          <button ref={exampleButton} type="button" className={toolButtonClass} onClick={loadExample}>
            Load Example
          </button>
        </div>
        {previousRows && (
          <button
            type="button"
            className="mt-2 min-h-11 text-sm font-medium underline underline-offset-4"
            onClick={() => {
              setRows(previousRows);
              setPreviousRows(null);
              exampleButton.current?.focus();
            }}
          >
            Restore previous entries
          </button>
        )}
        <p className="mt-2 text-sm leading-6 text-slate-600 lg:hidden">Choose Debit or Credit and enter the amount in {currency}.</p>
        <p className="mt-2 hidden text-sm leading-6 text-slate-600 lg:block">Enter each account balance in either Debit or Credit.</p>
        <div className="mt-6 space-y-4">
          <div className="hidden grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_2.75rem] gap-3 border-b border-slate-200 pb-3 text-sm font-medium text-slate-600 lg:grid">
            <span>Account name</span>
            <span className="text-right">Debit ({currency})</span>
            <span className="text-right">Credit ({currency})</span>
            <span className="sr-only">Remove</span>
          </div>

          <div className="flex flex-col gap-3">
            {rows.map((row, index) => (
              <TrialBalanceRowEditor
                canRemove={rows.length > 1}
                currency={currency}
                index={index}
                match={calculation.matches.has(row.id)}
                key={row.id}
                onRemove={removeRow}
                onSideChange={changeSide}
                onUpdate={updateRow}
                row={row}
              />
            ))}
          </div>

          <div>
            <button
              type="button"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2"
              onClick={addRow}
            >
              <Plus aria-hidden="true" className="h-4 w-4" />
              Add row
            </button>
          </div>
        </div>

        {calculation.message ? (
          <p className="mt-5 text-sm font-medium text-slate-900" role="alert">{calculation.message}</p>
        ) : null}

      </div>
      <div className="tool-result-pane min-w-0 border-t border-slate-200 px-4 py-5 sm:p-6 lg:rounded-bl-none lg:rounded-tr-[var(--result-inset-radius)] lg:border-l lg:border-t-0">
        <div className="lg:sticky lg:top-24" aria-live="polite" aria-atomic="true">
          <h3 className="text-base font-semibold text-slate-950">Your result</h3>
          <p className="mt-6 flex items-center gap-2 text-base font-semibold text-slate-950">
            <StatusIcon aria-hidden="true" className={`h-4 w-4 shrink-0 ${StatusIcon === Check ? "text-positive" : StatusIcon === TriangleAlert ? "text-warning" : "text-slate-600"}`} />
            {statusLabel}
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{statusMessage}</p>
          <dl className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
            {([
              ["Total debit", result.totalDebit],
              ["Total credit", result.totalCredit],
              ["Difference", result.difference]
            ] as const).map(([label, value]) => (
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4" key={label}>
                <dt className="text-sm text-slate-600">{label}</dt>
                <dd className="min-w-0 max-w-full break-words text-base font-semibold tabular-nums text-slate-950">{hasResult ? formatCurrency(value) : "—"}</dd>
              </div>
            ))}
          </dl>
          {!result.isBalanced && (
            <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm leading-6 text-slate-700">
              <h4 className="font-semibold text-slate-950">What to check</h4>
              {calculation.exactCents ? (
                <>
                  <p>Look for a missing {lowerSide} balance of {formatCurrency(result.difference)}.</p>
                  {calculation.hasHalf && (
                    <p>
                      {matchedRows.length > 0
                        ? `Highlighted ${matchedRows.length === 1 ? "row" : "rows"} ${matchedRows.join(", ")}. `
                        : ""}
                      Could a {formatCurrency(result.difference / 2)} {calculation.higherSide} belong on the {lowerSide} side?
                    </p>
                  )}
                  {calculation.possibleTransposition && (
                    <p>The difference in cents is divisible by 9. Check for swapped digits.</p>
                  )}
                </>
              ) : (
                <p>Check for missing balances and amounts with more than two decimal places.</p>
              )}
            </div>
          )}
          <p className="mt-4 text-xs leading-5 text-slate-500">Matching totals do not rule out every accounting error.</p>
        </div>
      </div>
    </section>
  );
}
