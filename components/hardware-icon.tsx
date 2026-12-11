import type { Category } from "../lib/commerce/adapter";
export function HardwareIcon({ type }: { type: Category }) {
  const art: Record<Category, React.ReactNode> = {
    gpu: <><rect x="5" y="12" width="54" height="32" rx="4"/><circle cx="21" cy="28" r="10"/><circle cx="43" cy="28" r="10"/><path d="M12 44v5h29v-5M59 16h4v25h-4"/></>,
    cpu: <><rect x="13" y="13" width="38" height="38" rx="5"/><rect x="21" y="21" width="22" height="22" rx="3"/><path d="M20 7v6m12-6v6m12-6v6M20 51v6m12-6v6m12-6v6M7 20h6m-6 12h6m-6 12h6m38-24h6m-6 12h6m-6 12h6"/></>,
    ram: <><rect x="5" y="19" width="54" height="24" rx="3"/>{[10,22,34,46].map(x=><rect key={x} x={x} y="23" width="8" height="12" rx="1"/>)}<path d="M11 43v5m8-5v5m8-5v5m10-5v5m8-5v5m8-5v5"/></>,
    ssd: <><rect x="5" y="19" width="54" height="26" rx="3"/><circle cx="11" cy="32" r="2"/><rect x="18" y="25" width="12" height="14"/><rect x="34" y="25" width="16" height="14"/><path d="M54 23v18"/></>,
    psu: <><rect x="7" y="10" width="50" height="44" rx="4"/><circle cx="30" cy="32" r="17"/><circle cx="30" cy="32" r="5"/><path d="M30 15v12m0 10v12M13 32h12m10 0h12M18 20l8 8m8 8 8 8M18 44l8-8m8-8 8-8"/></>,
    motherboard: <><rect x="9" y="7" width="46" height="50" rx="3"/><rect x="16" y="13" width="20" height="20"/><path d="M42 13v25m6-25v25M16 41h21m-21 7h21M17 33v8m19-14h6"/></>,
    case: <><rect x="14" y="5" width="36" height="54" rx="4"/><path d="M20 12h24v36H20zM20 53h11"/><circle cx="38" cy="53" r="2"/></>,
    cooling: <><rect x="4" y="11" width="56" height="42" rx="4"/><circle cx="19" cy="32" r="13"/><circle cx="45" cy="32" r="13"/><path d="M19 19v26m-13-13h26M45 19v26M32 32h26"/></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 64 64" className="hardware-icon" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{art[type]}</svg>;
}
