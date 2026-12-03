import DockClient from "@/components/DockClient";
import type { ReactNode } from "react";

// Design-loop switchers. In dev every variant renders and the dock (public/dev-switchers.js) picks one via
// data-sw-<id> on <html> (?sw_<id>=<key>); in production only each switcher's default renders.
export const DEV = process.env.NODE_ENV === "development";

export type Spec = { id: string; label: string; target: string; round: number; def: string; options: { key: string; label: string }[] };

export function Sw({ id, def, v }: { id: string; def: string; v: Record<string, ReactNode> }) {
  if (!DEV) return <>{v[def]}</>;
  return (
    <>
      {Object.entries(v).map(([k, node]) => (
        <div key={k} className={`swv swv-${id}-${k}`}>
          {node}
        </div>
      ))}
    </>
  );
}

// `all` (optional) builds the show/hide CSS from every switcher, so ones left out of the dock still render their default.
export function Dock({ specs, all }: { specs: Spec[]; all?: Spec[] }) {
  if (!DEV) return null;
  const css =
    ".swv{display:none}" +
    (all ?? specs)
      .map((s) => `html:not([data-sw-${s.id}]) .swv-${s.id}-${s.def},${s.options.map((o) => `[data-sw-${s.id}="${o.key}"] .swv-${s.id}-${o.key}`).join(",")}{display:contents}`)
      .join("");
  return (
    <>
      <style>{css}</style>
      <DockClient specs={specs} />
    </>
  );
}
