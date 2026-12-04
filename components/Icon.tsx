import type { ReactNode } from "react";

type IconName =
  | "home"
  | "terminal"
  | "architecture"
  | "school"
  | "translate"
  | "mail"
  | "light-mode"
  | "dark-mode"
  | "arrow-forward"
  | "download"
  | "support-agent"
  | "router"
  | "settings-ethernet"
  | "alt-route"
  | "videocam"
  | "security"
  | "code"
  | "chat"
  | "location"
  | "auto-stories"
  | "dns"
  | "build"
  | "workspace-premium"
  | "shield"
  | "menu-book"
  | "trending-up";

const paths: Record<IconName, ReactNode> = {
  home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
  terminal: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m7 9 3 3-3 3m6 0h4" /></>,
  architecture: <><circle cx="12" cy="5" r="2" /><circle cx="6" cy="18" r="2" /><circle cx="18" cy="18" r="2" /><path d="M12 7v5M6 16v-4h12v4" /></>,
  school: <><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11v5c3 3 9 3 12 0v-5m4-2v7" /></>,
  translate: <><path d="M4 5h12M10 3v2m4 0c-.5 5-4 9-9 11m1-8c1 3 4 6 7 7M14 20l4-9 4 9m-6.5-3h5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  "light-mode": <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
  "dark-mode": <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />,
  "arrow-forward": <><path d="M4 12h15m-6-6 6 6-6 6" /></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5" /><path d="M5 17v4h14v-4" /></>,
  "support-agent": <><path d="M4 13v-2a8 8 0 0 1 16 0v2" /><path d="M4 12H3v5h4v-5H4Zm16 0h1v5h-4v-5h3Zm-3 6c-1 2-3 3-6 3" /></>,
  router: <><rect x="3" y="11" width="18" height="9" rx="2" /><path d="M7 15h.01M11 15h.01M15 15h.01M7 8l5-5 5 5m-5-5v8" /></>,
  "settings-ethernet": <><rect x="3" y="7" width="18" height="10" rx="2" /><path d="M7 10v4m4-4v4m4-4v4m4-4v4M3 12h18" /></>,
  "alt-route": <><circle cx="6" cy="5" r="2" /><circle cx="18" cy="19" r="2" /><path d="M6 7v3a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v1M18 5v2a3 3 0 0 1-3 3h-3" /></>,
  videocam: <><rect x="3" y="6" width="13" height="12" rx="2" /><path d="m16 10 5-3v10l-5-3" /></>,
  security: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  code: <><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-10-2 12" /></>,
  chat: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /></>,
  location: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  "auto-stories": <><path d="M12 7v14m0-14C9 5 6 5 3 6v13c3-1 6-1 9 1m0-13c3-2 6-2 9-1v13c-3-1-6-1-9 1" /></>,
  dns: <><rect x="3" y="4" width="18" height="6" rx="1" /><rect x="3" y="14" width="18" height="6" rx="1" /><path d="M7 7h.01M7 17h.01m4-10h6m-6 10h6" /></>,
  build: <><path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 12l-2-2 2.7-3.7Z" /></>,
  "workspace-premium": <><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" /></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /></>,
  "menu-book": <><path d="M12 7v14m0-14c-2-2-5-2-9-1v13c4-1 7-1 9 2m0-14c2-2 5-2 9-1v13c-4-1-7-1-9 2" /></>,
  "trending-up": <><path d="m3 17 6-6 4 4 8-8m-6 0h6v6" /></>,
};

export default function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      focusable="false"
      height="1em"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width="1em"
    >
      {paths[name]}
    </svg>
  );
}
