import { SOCIALS } from "../data/content";
import { Magnetic } from "./Magnetic";

const StrokeIcon = ({ size = 15, children }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const InstagramIcon = ({ size }) => (
  <StrokeIcon size={size}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </StrokeIcon>
);

const LinkedinIcon = ({ size }) => (
  <StrokeIcon size={size}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V9h4" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </StrokeIcon>
);

const XIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644z" />
  </svg>
);

const ICONS = { Instagram: InstagramIcon, LinkedIn: LinkedinIcon, X: XIcon };

export const SocialRow = ({ className = "", iconClassName = "" }) => (
  <div className={`flex gap-3 ${className}`} data-testid="social-links">
    {SOCIALS.map((s) => {
      const Icon = ICONS[s.name];
      if (!Icon) return null;
      return (
        <Magnetic key={s.name}>
          <a
            data-testid={`social-link-${s.name.toLowerCase()}`}
            data-hover
            href={s.url || "#"}
            target={s.url ? "_blank" : undefined}
            rel={s.url ? "noopener noreferrer" : undefined}
            aria-label={s.name}
            className={`flex h-11 w-11 items-center justify-center border border-white/15 text-white/60 transition-all duration-300 hover:border-[#E50914] hover:bg-[#E50914] hover:text-white ${iconClassName}`}
          >
            <Icon size={15} />
          </a>
        </Magnetic>
      );
    })}
  </div>
);
