"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

export function ToolDirectoryLink({ href, children, prefetch = false }: { href: string; children: ReactNode; prefetch?: boolean }) {
  const router = useRouter();

  function prefetchOnIntent() {
    if (!prefetch) router.prefetch(href);
  }

  return (
    <Link
      className="-mx-2 block rounded px-2 py-2.5 text-base leading-6 text-slate-700 underline-offset-4 transition-colors hover:text-slate-950 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      href={href}
      onFocus={prefetchOnIntent}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") prefetchOnIntent();
      }}
      prefetch={prefetch ? undefined : false}
    >
      {children}
    </Link>
  );
}
