"use client";

import { useEffect } from "react";
import type { Spec } from "@/components/Switch";

type DockApi = { reset: () => void; add: (spec: unknown) => void };

// Registers this page's switchers in the dev dock. Each page resets the dock first, so moving between
// pages never leaves another page's switchers behind (Next keeps the dock script loaded across routes).
export default function DockClient({ specs }: { specs: Spec[] }) {
  useEffect(() => {
    let cancelled = false;
    const register = () => {
      const api = (window as unknown as { DesignSwitchers?: DockApi }).DesignSwitchers;
      if (!api) {
        if (!document.querySelector("script[data-sw-loader]")) {
          const tag = document.createElement("script");
          tag.src = "/dev-switchers.js";
          tag.dataset.swLoader = "1";
          document.head.appendChild(tag);
        }
        if (!cancelled) setTimeout(register, 50);
        return;
      }
      api.reset();
      specs.forEach((s) => api.add({ id: s.id, label: s.label, target: s.target, round: s.round, options: s.options, default: s.def }));
    };
    register();
    return () => {
      cancelled = true;
      (window as unknown as { DesignSwitchers?: DockApi }).DesignSwitchers?.reset();
    };
  }, [specs]);
  return null;
}
