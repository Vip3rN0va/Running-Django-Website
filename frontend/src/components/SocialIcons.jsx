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

const YoutubeIcon = ({ size }) => (
  <StrokeIcon size={size}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.92 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </StrokeIcon>
);

const FacebookIcon = ({ size }) => (
  <StrokeIcon size={size}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </StrokeIcon>
);

const ICONS = {
  Instagram: InstagramIcon,
  LinkedIn: LinkedinIcon,
  YouTube: YoutubeIcon,
  Facebook: FacebookIcon,
};

export const SocialRow = ({ className = "", iconClassName = "" }) => {
  const links = SOCIALS.filter((s) => s.url && ICONS[s.name]);
  return (
    <div className={`flex gap-3 ${className}`} data-testid="social-links">
      {links.map((s) => {
        const Icon = ICONS[s.name];
        return (
          <Magnetic key={s.name}>
            <a
              data-testid={`social-link-${s.name.toLowerCase()}`}
              data-hover
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              title={s.name}
              className={`flex h-11 w-11 items-center justify-center border border-white/15 text-white/60 transition-all duration-300 hover:border-[#E50914] hover:bg-[#E50914] hover:text-white ${iconClassName}`}
            >
              <Icon size={15} />
            </a>
          </Magnetic>
        );
      })}
    </div>
  );
};
