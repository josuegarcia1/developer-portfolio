import type { ReactNode } from "react";

const paths: Record<string, ReactNode> = {
 code:<><path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/></>,
 monitor:<><rect x="3" y="3" width="18" height="13" rx="2"/><path d="M12 16v5M7 21h10"/></>,
 server:<><rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/></>,
 phone:<><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></>,
 chip:<><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 9h6v6H9zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></>,
 layers:<><path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5"/></>,
 calendar:<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 10h18"/></>,
 rocket:<><path d="M12 15 9 12c2-5 6-9 12-9 0 6-4 10-9 12ZM9 12H5l-3 5 6-1M12 15v4l-5 3 1-6M5 19l-2 2"/><circle cx="16" cy="8" r="2"/></>,
 mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
 pin:<><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
 arrow:<><path d="M4 12h15m-6-6 6 6-6 6"/></>,
 external:<><path d="M13 3h8v8m0-8L10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"/></>,
 github:<><path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1-.1-2-1-3 3-.3 6-1.5 6-6a5 5 0 0 0-1.5-3.5c.2-.8.2-2-.2-3.5-1.5 0-3 1-4 2a14 14 0 0 0-5 0c-1-1-2.5-2-4-2-.4 1.5-.4 2.7-.2 3.5A5 5 0 0 0 3.6 9c0 4.5 3 5.7 6 6-.8 1-1 2-1 3v4"/></>,
 linkedin:<><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7h.01M12 17v-7m0 3c0-4 5-4 5 0v4"/></>,
 target:<><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
 chart:<><path d="M3 3v18h18M7 15l4-5 4 2 5-7"/></>,
 people:<><circle cx="9" cy="7" r="3"/><path d="M3 21v-4a6 6 0 0 1 12 0v4M16 4a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v3"/></>,
 menu:<><path d="M4 6h16M4 12h16M4 18h16"/></>,
 download:<><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></>,
};
export function Icon({name,size=22}:{name:string;size?:number}){return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}>{paths[name]??paths.code}</svg>}
