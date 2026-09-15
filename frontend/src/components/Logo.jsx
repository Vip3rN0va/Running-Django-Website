export const Logo = ({ className = "h-9 w-auto", testId = "brand-logo" }) => (
  <img
    src="/logo.png"
    alt="Running Django Events"
    className={`object-contain ${className}`}
    data-testid={testId}
    draggable={false}
  />
);
