"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export type SelectMenuOption<T extends string> = {
  label: string;
  value: T;
};

export type SelectMenuGroup<T extends string> = {
  label: string;
  options: SelectMenuOption<T>[];
};

type SelectMenuProps<T extends string> = {
  "aria-describedby"?: string;
  ariaLabel?: string;
  className?: string;
  id?: string;
  onChange: (value: T) => void;
  size?: "compact" | "regular";
  value: T;
} & (
  | { options: SelectMenuOption<T>[]; groups?: never }
  | { groups: SelectMenuGroup<T>[]; options?: never }
);

/**
 * Tool listbox with a shared keyboard order across flat and grouped options.
 */
export function SelectMenu<T extends string>({
  "aria-describedby": describedBy,
  ariaLabel,
  className,
  groups,
  id,
  onChange,
  options: flatOptions,
  size = "compact",
  value
}: SelectMenuProps<T>) {
  const options = flatOptions ?? groups?.flatMap((group) => group.options) ?? [];
  const [isOpen, setIsOpen] = useState(false);
  const selectedIndex = options.findIndex((option) => option.value === value);
  const initialIndex = Math.max(selectedIndex, 0);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const openingIndex = useRef<number | null>(null);
  const typeahead = useRef({ text: "", time: 0 });
  const reactId = useId();
  const triggerId = id ?? `${reactId}-trigger`;
  const listboxId = `${reactId}-listbox`;
  const valueId = `${reactId}-value`;
  const descriptions = [describedBy, ariaLabel ? valueId : undefined].filter(Boolean).join(" ");
  const selectedOption = options[selectedIndex];

  useEffect(() => {
    setActiveIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    if (options.length === 0) {
      setIsOpen(false);
      return;
    }

    optionRefs.current[openingIndex.current ?? initialIndex]?.focus();
    openingIndex.current = null;

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);

    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [initialIndex, isOpen, options.length]);

  function openMenu(index = initialIndex) {
    typeahead.current = { text: "", time: 0 };
    openingIndex.current = index;
    setActiveIndex(index);
    setIsOpen(true);
  }

  function selectAt(index: number) {
    const option = options[index];

    if (!option) {
      return;
    }

    if (option.value !== value) onChange(option.value);
    setIsOpen(false);
    buttonRef.current?.focus();
  }

  function moveFocus(index: number) {
    const nextIndex = Math.min(Math.max(index, 0), options.length - 1);

    setActiveIndex(nextIndex);
    optionRefs.current[nextIndex]?.focus();
  }

  function handleButtonKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openMenu();
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      openMenu(event.key === "Home" ? 0 : options.length - 1);
    } else if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
      event.preventDefault();
      if (!event.repeat) openMenu();
    } else if (event.key === "Escape") {
      setIsOpen(false);
    }
  }

  function renderOption(option: SelectMenuOption<T>, index: number) {
    const isSelected = option.value === value;
    return (
      <button
        aria-selected={isSelected}
        className={`flex min-h-11 w-full items-center justify-between gap-3 px-3 py-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none ${size === "regular" ? "text-base" : "text-sm sm:min-h-0"} ${
          isSelected ? "bg-surface-subtle font-semibold text-slate-900" : "font-medium text-slate-700 hover:bg-surface-subtle hover:text-slate-950"
        }`}
        key={option.value}
        onClick={() => selectAt(index)}
        onFocus={() => setActiveIndex(index)}
        onKeyDown={(event) => handleOptionKeyDown(event, index)}
        ref={(element) => { optionRefs.current[index] = element; }}
        role="option"
        tabIndex={activeIndex === index ? 0 : -1}
        type="button"
      >
        <span className="min-w-0 break-words">{option.label}</span>
        {isSelected ? <Check aria-hidden="true" className="h-4 w-4 shrink-0" /> : null}
      </button>
    );
  }

  function handleOptionKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveFocus(index + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      moveFocus(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      moveFocus(0);
    } else if (event.key === "End") {
      event.preventDefault();
      moveFocus(options.length - 1);
    } else if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
      event.preventDefault();
      if (!event.repeat) selectAt(index);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
      buttonRef.current?.focus();
    } else if (
      event.key.length === 1 &&
      !event.altKey && !event.ctrlKey && !event.metaKey && !event.nativeEvent.isComposing
    ) {
      const time = Date.now();
      const char = event.key.toLocaleLowerCase();
      const text = (time - typeahead.current.time < 500 ? typeahead.current.text : "") + char;
      typeahead.current = { text, time };
      const query = [...text].every((letter) => letter === char) ? char : text;
      const start = query.length === 1 ? 1 : 0;
      for (let offset = start; offset < options.length + start; offset++) {
        const match = (index + offset) % options.length;
        if (options[match].label.toLocaleLowerCase().startsWith(query)) {
          event.preventDefault();
          moveFocus(match);
          break;
        }
      }
    } else if (event.key === "Tab" && event.shiftKey) {
      event.preventDefault();
      setIsOpen(false);
      buttonRef.current?.focus();
    }
  }

  return (
    <div
      className={`relative min-w-0 ${className ?? ""}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
      ref={rootRef}
    >
      <button
        aria-controls={isOpen ? listboxId : undefined}
        aria-describedby={descriptions || undefined}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        className={`control-field inline-flex h-11 w-full min-w-0 items-center justify-between gap-3 overflow-hidden rounded-lg px-3 text-left disabled:opacity-40 ${size === "regular" ? "text-base" : "text-sm sm:h-10"}`}
        disabled={options.length === 0}
        id={triggerId}
        onClick={() => isOpen ? setIsOpen(false) : openMenu()}
        onKeyDown={handleButtonKeyDown}
        ref={buttonRef}
        type="button"
      >
        <span className="block min-w-0 flex-1 truncate" id={valueId}>{selectedOption?.label ?? "Select"}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-slate-500 disclosure-chevron ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen ? (
        <div
          aria-labelledby={triggerId}
          className="popover-enter absolute start-0 top-full z-popover mt-2 max-h-72 w-full overflow-y-auto overscroll-contain rounded-lg border border-slate-200 bg-surface py-1.5 shadow-popover"
          id={listboxId}
          role="listbox"
        >
          {groups ? groups.filter((group) => group.options.length > 0).map((group) => (
            <div aria-label={group.label} key={group.label} role="group">
              <p aria-hidden="true" className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600">{group.label}</p>
              {group.options.map((option) => renderOption(option, options.indexOf(option)))}
            </div>
          )) : options.map(renderOption)}
        </div>
      ) : null}
    </div>
  );
}
