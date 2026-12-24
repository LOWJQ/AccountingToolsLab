"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Menu,
  Search,
  X
} from "lucide-react";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState
} from "react";
import { useCurrency } from "@/components/currency/CurrencyProvider";
import {
  getCompactCurrencyLabel,
  isCurrencyCode,
  type CurrencyOption
} from "@/lib/currency";
import type { NavigationMenu, NavigationMenuKey, NavigationMenus } from "@/types/navigation";

type DesktopMenuKey = NavigationMenuKey;

/**
 * Currency display names and country lists exist only to populate this
 * dropdown, so they load on demand instead of on every page view. Warmed on
 * hover/focus, which means the list is almost always ready by the time the
 * panel opens; a direct tap falls back to a brief loading row.
 */
type CurrencySearchModule = typeof import("@/lib/currency-search");

let currencySearchPromise: Promise<CurrencySearchModule> | null = null;

function loadCurrencySearch(): Promise<CurrencySearchModule> {
  currencySearchPromise ??= import("@/lib/currency-search").catch((error) => {
    currencySearchPromise = null;
    throw error;
  });

  return currencySearchPromise;
}

function CurrencySelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [currencySearch, setCurrencySearch] = useState<CurrencySearchModule | null>(null);
  const [currencyLoadFailed, setCurrencyLoadFailed] = useState(false);
  const currencyLoadPending = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const listboxId = useId();
  const searchInputId = useId();
  const currentCurrencyId = useId();
  const { currency, setCurrency } = useCurrency();
  const selectedLabel = getCompactCurrencyLabel(currency);
  const filteredCurrencies = useMemo<CurrencyOption[]>(
    () => currencySearch?.searchCurrencies(searchQuery) ?? [],
    [currencySearch, searchQuery]
  );
  const selectedIndex = Math.max(filteredCurrencies.findIndex((option) => option.code === currency), 0);
  const activeCurrency = filteredCurrencies[activeIndex];
  const activeOptionId = activeCurrency ? `${listboxId}-${activeCurrency.code}` : undefined;

  const prefetchCurrencySearch = useCallback(() => {
    if (currencySearch || currencyLoadPending.current) return;

    currencyLoadPending.current = true;
    setCurrencyLoadFailed(false);
    void loadCurrencySearch()
      .then((currencyModule) => setCurrencySearch(() => currencyModule))
      .catch(() => setCurrencyLoadFailed(true))
      .finally(() => { currencyLoadPending.current = false; });
  }, [currencySearch]);

  function openSelector(index = selectedIndex) {
    prefetchCurrencySearch();
    setIsOpen(true);
    setActiveIndex(index);
    window.requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
  }

  function closeSelector({ returnFocus = true }: { returnFocus?: boolean } = {}) {
    setIsOpen(false);

    if (returnFocus) {
      window.requestAnimationFrame(() => {
        buttonRef.current?.focus();
      });
    }
  }

  function selectCurrency(index: number) {
    const option = filteredCurrencies[index];

    if (!option || !isCurrencyCode(option.code)) {
      return;
    }

    setCurrency(option.code);
    setSearchQuery("");
    closeSelector();
  }

  function moveActiveOption(index: number) {
    const lastIndex = filteredCurrencies.length - 1;

    if (lastIndex < 0) {
      setActiveIndex(0);
      return;
    }

    const nextIndex = Math.min(Math.max(index, 0), lastIndex);
    setActiveIndex(nextIndex);
    optionRefs.current[nextIndex]?.scrollIntoView({ block: "nearest" });
  }

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        closeSelector({ returnFocus: false });
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  useEffect(() => {
    const nextSelectedIndex = filteredCurrencies.findIndex((option) => option.code === currency);
    setActiveIndex(nextSelectedIndex >= 0 ? nextSelectedIndex : 0);
  }, [currency, filteredCurrencies]);

  function handleButtonKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.repeat) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openSelector(isOpen ? Math.min(activeIndex + 1, filteredCurrencies.length - 1) : selectedIndex);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openSelector(isOpen ? Math.max(activeIndex - 1, 0) : selectedIndex);
    } else if (event.key === "Home") {
      event.preventDefault();
      openSelector(0);
    } else if (event.key === "End") {
      event.preventDefault();
      openSelector(filteredCurrencies.length - 1);
    } else if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
      event.preventDefault();
      openSelector(isOpen ? activeIndex : selectedIndex);
    } else if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      closeSelector();
    }
  }

  function handleSearchKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveActiveOption(activeIndex + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      moveActiveOption(activeIndex - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (!event.repeat) selectCurrency(activeIndex);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setSearchQuery("");
      closeSelector();
    }
  }

  return (
    <div className="grid min-w-0 grid-cols-[1fr_auto] items-center gap-x-3 md:relative md:inline-flex" onBlur={(event) => {
      if (isOpen && !event.currentTarget.contains(event.relatedTarget)) {
        setSearchQuery("");
        closeSelector({ returnFocus: false });
      }
    }} ref={rootRef}>
      <span className="text-sm font-medium text-stone-600 md:hidden">Currency</span>
      <button
        aria-controls={isOpen ? listboxId : undefined}
        aria-describedby={currentCurrencyId}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Select currency"
        className="inline-flex h-11 w-32 items-center justify-between gap-1.5 rounded-full border border-stone-200 bg-stone-50 px-3 text-sm font-semibold text-stone-800 transition-colors hover:border-stone-300 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none md:h-10"
        onClick={() => {
          if (isOpen) {
            closeSelector();
          } else {
            setSearchQuery("");
            openSelector(selectedIndex);
          }
        }}
        onFocus={prefetchCurrencySearch}
        onKeyDown={handleButtonKeyDown}
        onPointerEnter={prefetchCurrencySearch}
        ref={buttonRef}
        type="button"
      >
        <span className="whitespace-nowrap" id={currentCurrencyId}>{selectedLabel}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 text-stone-500 disclosure-chevron ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen ? (
        <div className="popover-enter header-currency-panel col-span-2 mt-2 min-w-0 overflow-hidden rounded-lg border border-stone-200 bg-surface md:absolute md:end-0 md:top-full md:z-header-currency md:shadow-popover">
          <div className="border-b border-stone-100 p-3">
            <label className="relative block" htmlFor={searchInputId}>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              />
              <input
                aria-activedescendant={activeOptionId}
                aria-autocomplete="list"
                aria-controls={listboxId}
                aria-expanded={filteredCurrencies.length > 0}
                aria-label="Search currencies"
                autoComplete="off"
                className="h-11 w-full rounded-md border border-control-border bg-surface py-2 pl-9 pr-3 text-base text-stone-800 outline-none transition-colors placeholder:text-slate-500 focus:border-focus focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none md:h-10 sm:text-sm"
                id={searchInputId}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search code, name, country"
                ref={searchInputRef}
                role="combobox"
                value={searchQuery}
              />
            </label>
          </div>

          <div aria-label="Currencies" className="header-currency-options overflow-y-auto overscroll-contain py-1.5" hidden={filteredCurrencies.length === 0} id={listboxId} role="listbox" tabIndex={-1}>
            {filteredCurrencies.map((option, index) => {
                const isActive = activeIndex === index;
                const isSelected = option.code === currency;
                const optionId = `${listboxId}-${option.code}`;

                return (
                  <button
                    aria-selected={isSelected}
                    className={`grid min-h-11 w-full grid-cols-[1fr_auto] items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors ${
                      isSelected
                        ? "bg-slate-50 text-slate-800"
                        : isActive
                          ? "bg-stone-50 text-stone-950"
                          : "text-stone-700 hover:bg-stone-50 hover:text-stone-950"
                    } ${isActive ? "outline outline-2 -outline-offset-2 outline-focus" : ""}`}
                    id={optionId}
                    key={option.code}
                    onClick={() => {
                      selectCurrency(index);
                    }}
                    onMouseEnter={() => setActiveIndex(index)}
                    ref={(element) => {
                      optionRefs.current[index] = element;
                    }}
                    role="option"
                    tabIndex={-1}
                    type="button"
                  >
                    <span className="min-w-0">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="shrink-0 font-semibold text-stone-950">{option.code}</span>
                        <span className="shrink-0 text-stone-500">{option.symbol}</span>
                        <span className="min-w-0 truncate font-medium">{option.name}</span>
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-stone-500">
                        {option.countries.join(", ")}
                      </span>
                    </span>
                    {isSelected ? <Check aria-hidden="true" className="h-4 w-4 text-slate-700" /> : null}
                  </button>
                );
            })}
          </div>
          <div className={filteredCurrencies.length === 0 ? "px-3 py-5 text-center text-sm text-stone-600" : "sr-only"}>
            <p role="status">
              {currencyLoadFailed ? "Could not load currencies." : !currencySearch ? "Loading currencies…" : filteredCurrencies.length === 0 ? "No currencies found." : ""}
            </p>
            {currencyLoadFailed ? (
              <button className="mt-2 min-h-11 rounded-md px-3 font-semibold text-stone-950 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus" onClick={() => {
                searchInputRef.current?.focus({ preventScroll: true });
                prefetchCurrencySearch();
              }} type="button">Retry currency search</button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function MegaMenuPanel({
  id,
  menu,
  onNavigate,
  panelRef,
  surfaceRef
}: {
  id: string;
  menu: NavigationMenu;
  onNavigate: () => void;
  panelRef: RefObject<HTMLDivElement>;
  surfaceRef: RefObject<HTMLDivElement>;
}) {
  return (
    <div className="absolute inset-x-0 top-full z-header-menu pt-1" id={id} ref={panelRef}>
      <div className="page-frame">
        <div
          className="popover-enter header-menu-scroll border border-stone-200 bg-white shadow-popover [--menu-offset:0.25rem]"
          ref={surfaceRef}
        >
          <div className="grid lg:grid-cols-[280px_minmax(0,1fr)]">
            <div className="border-b border-stone-100 bg-stone-50/70 p-6 lg:border-b-0 lg:border-r">
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                {menu.eyebrow}
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-stone-950">
                {menu.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-stone-600">{menu.summary}</p>
            </div>

            <div className="min-w-0 p-5 sm:p-6 lg:p-8">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {menu.items.map((item) => (
                  <Link
                    className="group rounded-2xl border border-transparent p-4 transition-colors hover:border-stone-200 hover:bg-stone-50 focus:outline-none focus:ring-4 focus:ring-slate-100"
                    href={item.href}
                    key={item.href}
                    onClick={onNavigate}
                  >
                    <p className="text-sm font-semibold text-stone-950 transition-colors group-hover:text-teal-700">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-stone-500">{item.description}</p>
                  </Link>
                ))}
              </div>

              <div className="mt-4 border-t border-stone-100 pt-4">
                <Link
                  className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800 focus:outline-none focus:ring-4 focus:ring-slate-100"
                  href={menu.viewAllHref}
                  onClick={onNavigate}
                >
                  {menu.viewAllLabel}
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Header({ menus }: { menus: NavigationMenus }) {
  const [desktopMenu, setDesktopMenu] = useState<DesktopMenuKey | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<DesktopMenuKey | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const desktopNavRef = useRef<HTMLDivElement>(null);
  const desktopMenuPanelRef = useRef<HTMLDivElement>(null);
  const desktopMenuSurfaceRef = useRef<HTMLDivElement>(null);
  const desktopMenuOverlayRef = useRef<HTMLButtonElement>(null);
  const toolsButtonRef = useRef<HTMLButtonElement>(null);
  const guidesButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const desktopMenuId = useId();
  const mobileMenuId = useId();

  function closeAllMenus() {
    setDesktopMenu(null);
    setIsMobileMenuOpen(false);
    setMobileExpandedSection(null);
  }

  function openDesktopMenu(menu: DesktopMenuKey, focusFirstLink = false) {
    setDesktopMenu(menu);
    if (focusFirstLink) {
      window.requestAnimationFrame(() => {
        desktopMenuSurfaceRef.current?.querySelector("a")?.focus({ preventScroll: true });
      });
    }
  }

  function handleDesktopMenuKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>, menu: DesktopMenuKey) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openDesktopMenu(menu, true);
    }
  }

  useEffect(() => {
    if (!desktopMenu && !isMobileMenuOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        closeAllMenus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [desktopMenu, isMobileMenuOpen]);

  useEffect(() => {
    if (!desktopMenu && !isMobileMenuOpen) {
      return;
    }

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) {
        const desktopTrigger = desktopMenu === "tools" ? toolsButtonRef : guidesButtonRef;
        const restoreDesktopFocus = desktopMenu && desktopNavRef.current?.contains(document.activeElement);
        closeAllMenus();
        if (isMobileMenuOpen) mobileMenuButtonRef.current?.focus();
        else if (restoreDesktopFocus) desktopTrigger.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [desktopMenu, isMobileMenuOpen]);

  useEffect(() => {
    if (!desktopMenu) {
      return;
    }

    function handlePointerMove(event: PointerEvent) {
      const target = event.target as Node;
      const activeButton =
        desktopMenu === "tools" ? toolsButtonRef.current : guidesButtonRef.current;
      const targetMenu = toolsButtonRef.current?.contains(target)
        ? "tools"
        : guidesButtonRef.current?.contains(target)
          ? "guides"
          : null;
      if (targetMenu) {
        if (targetMenu !== desktopMenu) setDesktopMenu(targetMenu);
        return;
      }
      if (desktopMenuSurfaceRef.current?.contains(target)) return;

      const activeButtonRect = activeButton?.getBoundingClientRect();
      const surfaceRect = desktopMenuSurfaceRef.current?.getBoundingClientRect();
      const bridgeTop = Math.min(
        activeButtonRect?.bottom ?? Number.POSITIVE_INFINITY,
        headerRef.current?.getBoundingClientRect().bottom ?? Number.POSITIVE_INFINITY
      );
      const isBetweenActiveButtonAndPanel =
        activeButtonRect &&
        surfaceRect &&
        event.clientX >= surfaceRect.left &&
        event.clientX <= surfaceRect.right &&
        event.clientY >= bridgeTop &&
        event.clientY <= surfaceRect.top + 12;

      if (!isBetweenActiveButtonAndPanel) setDesktopMenu(null);
    }

    document.addEventListener("pointermove", handlePointerMove);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
    };
  }, [desktopMenu]);

  useEffect(() => {
    if (!desktopMenu) {
      return;
    }

    function handleWindowScroll() {
      setDesktopMenu(null);
    }

    window.addEventListener("scroll", handleWindowScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleWindowScroll);
    };
  }, [desktopMenu]);

  useEffect(() => {
    const element = headerRef.current;
    if (!element) return;
    const header: HTMLElement = element;

    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId = 0;
    let headerOffset = 0;
    let headerHeight = header.getBoundingClientRect().height;
    let previousScrollY = window.scrollY;
    let lastOffset: number | undefined;
    let lastHeight: number | undefined;

    function applyHeaderOffset(nextOffset: number) {
      headerOffset = Math.min(Math.max(nextOffset, 0), headerHeight);
      const nextVisibleHeight = headerHeight - headerOffset;
      if (headerOffset === lastOffset && headerHeight === lastHeight) return;
      lastOffset = headerOffset;
      lastHeight = headerHeight;
      if (lastHeight !== headerHeight) {
        document.documentElement.style.setProperty("--site-header-height", `${headerHeight}px`);
      }
      header.style.setProperty("--header-offset", `${headerOffset}px`);
      document.documentElement.style.setProperty(
        "--site-header-visible-height",
        `${nextVisibleHeight}px`
      );
    }

    function updateHeaderOffset() {
      frameId = 0;

      const currentScrollY = Math.max(0, window.scrollY);
      const scrollDelta = currentScrollY - previousScrollY;
      previousScrollY = currentScrollY;
      const hasKeyboardFocus = header.contains(document.activeElement) && document.activeElement?.matches(":focus-visible");
      applyHeaderOffset(currentScrollY === 0 || hasKeyboardFocus ? 0 : headerOffset + scrollDelta);
    }

    function handleScroll() {
      if (frameId) {
        return;
      }

      frameId = window.requestAnimationFrame(updateHeaderOffset);
    }

    function syncScrollMode() {
      window.removeEventListener("scroll", handleScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      previousScrollY = Math.max(0, window.scrollY);
      applyHeaderOffset(0);
      if (desktopQuery.matches && !reducedMotion.matches) {
        window.addEventListener("scroll", handleScroll, { passive: true });
      }
    }

    function revealOnKeyboardFocus(event: FocusEvent) {
      if (event.target instanceof HTMLElement && event.target.matches(":focus-visible")) {
        applyHeaderOffset(0);
      }
    }

    function handleBreakpointChange() {
      setDesktopMenu(null);
      setIsMobileMenuOpen(false);
      setMobileExpandedSection(null);
      syncScrollMode();
    }

    const heightObserver = new ResizeObserver(([entry]) => {
      headerHeight = entry.borderBoxSize?.[0]?.blockSize ?? header.offsetHeight;
      applyHeaderOffset(headerOffset);
    });
    heightObserver.observe(header, { box: "border-box" });
    desktopQuery.addEventListener("change", handleBreakpointChange);
    reducedMotion.addEventListener("change", syncScrollMode);
    header.addEventListener("focusin", revealOnKeyboardFocus);
    syncScrollMode();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      desktopQuery.removeEventListener("change", handleBreakpointChange);
      reducedMotion.removeEventListener("change", syncScrollMode);
      header.removeEventListener("focusin", revealOnKeyboardFocus);
      heightObserver.disconnect();
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      header.style.removeProperty("--header-offset");
      document.documentElement.style.removeProperty("--site-header-visible-height");
      document.documentElement.style.removeProperty("--site-header-height");
    };
  }, []);

  function handleDesktopBlur() {
    window.requestAnimationFrame(() => {
      if (!desktopNavRef.current?.contains(document.activeElement)) {
        setDesktopMenu(null);
      }
    });
  }

  return (
    <>
      {desktopMenu ? (
        <button
          aria-label="Close navigation menu"
          className="fixed inset-x-0 bottom-0 top-[var(--site-header-height)] z-popover hidden cursor-default bg-slate-950/20 md:block"
          onClick={() => setDesktopMenu(null)}
          ref={desktopMenuOverlayRef}
          tabIndex={-1}
          type="button"
        />
      ) : null}

      <header
        className="site-header sticky top-0 z-header border-b border-stone-200 bg-surface"
        ref={headerRef}
        style={{
          transform: "translateY(calc(-1 * var(--header-offset, 0px)))"
        }}
      >
      <div className="page-frame flex h-16 min-w-0 items-center gap-3 sm:gap-4">
        <Link className="flex min-w-0 items-center md:shrink-0" href="/" aria-label="AccountingToolsLab home">
          <Image
            alt="AccountingToolsLab"
            className="h-auto w-[170px] max-w-full sm:w-[220px]"
            height={52}
            priority
            src="/logo-optimized.png"
            width={220}
          />
        </Link>

        <div
          className="hidden flex-1 md:block"
          onBlurCapture={handleDesktopBlur}
          ref={desktopNavRef}
        >
          <nav aria-label="Primary navigation" className="flex items-center justify-center gap-2 text-sm font-medium text-stone-600">
            <button
              aria-controls={desktopMenu === "tools" ? desktopMenuId : undefined}
              aria-expanded={desktopMenu === "tools"}
              className={`inline-flex h-10 items-center gap-1 rounded-full px-4 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none ${
                desktopMenu === "tools"
                  ? "bg-stone-100 text-stone-950"
                  : "hover:bg-stone-50 hover:text-stone-950"
              }`}
              onClick={(event) => openDesktopMenu("tools", event.detail === 0)}
              onKeyDown={(event) => handleDesktopMenuKeyDown(event, "tools")}
              onMouseEnter={() => openDesktopMenu("tools")}
              ref={toolsButtonRef}
              type="button"
            >
              <span>Tools</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 disclosure-chevron ${desktopMenu === "tools" ? "rotate-180" : ""}`}
              />
            </button>

            <button
              aria-controls={desktopMenu === "guides" ? desktopMenuId : undefined}
              aria-expanded={desktopMenu === "guides"}
              className={`inline-flex h-10 items-center gap-1 rounded-full px-4 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none ${
                desktopMenu === "guides"
                  ? "bg-stone-100 text-stone-950"
                  : "hover:bg-stone-50 hover:text-stone-950"
              }`}
              onClick={(event) => openDesktopMenu("guides", event.detail === 0)}
              onKeyDown={(event) => handleDesktopMenuKeyDown(event, "guides")}
              onMouseEnter={() => openDesktopMenu("guides")}
              ref={guidesButtonRef}
              type="button"
            >
              <span>Guides</span>
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 disclosure-chevron ${desktopMenu === "guides" ? "rotate-180" : ""}`}
              />
            </button>

            <Link
              className="inline-flex h-10 items-center rounded-full px-4 transition-colors hover:bg-stone-50 hover:text-stone-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none"
              href="/about"
              onMouseEnter={() => setDesktopMenu(null)}
            >
              About
            </Link>
          </nav>

          {desktopMenu ? (
            <MegaMenuPanel
              id={desktopMenuId}
              menu={menus[desktopMenu]}
              onNavigate={() => setDesktopMenu(null)}
              panelRef={desktopMenuPanelRef}
              surfaceRef={desktopMenuSurfaceRef}
            />
          ) : null}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <div className="hidden md:block">
            <CurrencySelector />
          </div>

          <button
            aria-expanded={isMobileMenuOpen}
            aria-controls={isMobileMenuOpen ? mobileMenuId : undefined}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-2 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-50 hover:text-stone-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 md:hidden"
            onClick={() => {
              setIsMobileMenuOpen((current) => !current);
              setDesktopMenu(null);
            }}
            ref={mobileMenuButtonRef}
            type="button"
          >
            {isMobileMenuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
            <span>{isMobileMenuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {isMobileMenuOpen ? (
        <nav aria-label="Mobile navigation" id={mobileMenuId} className="popover-enter header-menu-scroll page-gutters absolute inset-x-0 top-full z-header-menu border-b border-stone-200 bg-white pb-[max(1rem,env(safe-area-inset-bottom,0px))] shadow-popover md:hidden">
          <div className="flex flex-col text-base text-stone-600">
            <div className="min-h-16 border-b border-stone-200 py-3">
              <CurrencySelector />
            </div>

            {(["tools", "guides"] as DesktopMenuKey[]).map((sectionKey) => {
              const menu = menus[sectionKey];
              const isExpanded = mobileExpandedSection === sectionKey;

              return (
                <div className="border-b border-stone-100 last:border-b-0" key={sectionKey}>
                  <button
                    aria-expanded={isExpanded}
                    aria-controls={isExpanded ? `${mobileMenuId}-${sectionKey}` : undefined}
                    className="flex min-h-12 w-full items-center justify-between py-4 text-left text-base font-semibold text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-500"
                    onClick={() =>
                      setMobileExpandedSection((current) =>
                        current === sectionKey ? null : sectionKey
                      )
                    }
                    type="button"
                  >
                    <span className="flex items-center gap-2">
                      {menu.eyebrow}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 text-stone-500 disclosure-chevron ${isExpanded ? "rotate-180" : ""}`}
                    />
                  </button>

                  {isExpanded ? (
                    <div className="grid pb-3" id={`${mobileMenuId}-${sectionKey}`}>
                      <Link className="flex min-h-11 items-center rounded px-3 text-sm font-semibold text-teal-700 hover:bg-stone-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700" href={menu.viewAllHref} onClick={() => closeAllMenus()}>{menu.viewAllLabel}<ChevronRight aria-hidden="true" className="ml-auto h-4 w-4" /></Link>
                      {menu.items.map((item) => (
                        <Link
                          className="flex min-h-11 items-center rounded px-3 py-2 text-sm transition-colors hover:bg-stone-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-500"
                          href={item.href}
                          key={item.href}
                          onClick={() => closeAllMenus()}
                        >
                          <span className="font-medium text-stone-900">{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}

            <Link
              className="flex min-h-12 items-center py-4 text-base font-semibold text-stone-900 transition-colors hover:text-stone-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-500"
              href="/about"
              onClick={() => closeAllMenus()}
            >
              About
            </Link>
          </div>
        </nav>
      ) : null}
      </header>
    </>
  );
}
