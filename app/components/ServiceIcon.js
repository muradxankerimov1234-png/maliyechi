export default function ServiceIcon({ name, size = 24 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "accounting":
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M8 7h8M8 11h8M8 15h5" />
          <path d="M16 15l1.5 1.5L20 14" />
        </svg>
      );
    case "tax":
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M8 7h8" />
          <circle cx="9" cy="12" r="1.2" />
          <circle cx="15" cy="16" r="1.2" />
          <path d="M15 10l-6 8" />
        </svg>
      );
    case "audit":
      return (
        <svg {...common}>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M15.5 15.5L21 21" />
          <path d="M8 10.5l1.8 1.8 3.4-3.6" />
        </svg>
      );
    case "advisory":
      return (
        <svg {...common}>
          <path d="M4 19h16" />
          <path d="M6 16v-5M11 16V7M16 16v-8" />
          <path d="M6 11l5-4 5 3" />
        </svg>
      );
    case "legal":
      return (
        <svg {...common}>
          <path d="M12 3v18M7 21h10" />
          <path d="M5 7h14M7 7l-3 6a3 3 0 006 0L7 7zM17 7l-3 6a3 3 0 006 0l-3-6z" />
        </svg>
      );
    case "hr":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
          <path d="M16 6.5a2.5 2.5 0 010 5M18 14.5c1.9.7 3 2.3 3 4.5" />
        </svg>
      );
    case "company":
      return (
        <svg {...common}>
          <path d="M4 21V6l8-3 8 3v15" />
          <path d="M8 9h2M14 9h2M8 13h2M14 13h2M10 21v-4h4v4" />
        </svg>
      );
    case "experience":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.5 2" />
        </svg>
      );
    case "trust":
      return (
        <svg {...common}>
          <path d="M12 3l8 3v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V6l8-3z" />
          <path d="M8.5 12l2.3 2.3 4.7-4.8" />
        </svg>
      );
    case "support":
      return (
        <svg {...common}>
          <path d="M4 13v-1a8 8 0 0116 0v1" />
          <rect x="3" y="13" width="4" height="6" rx="1.5" />
          <rect x="17" y="13" width="4" height="6" rx="1.5" />
          <path d="M19 19a4 4 0 01-4 2h-2" />
        </svg>
      );
    default:
      return null;
  }
}
