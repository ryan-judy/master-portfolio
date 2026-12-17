interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "h-8 w-8" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Solid ink architectural seal */}
      <rect width="36" height="36" fill="#171614" />
      {/* Terracotta press-proof base accent */}
      <rect y="33" width="36" height="3" fill="#B23A24" />
      {/* Custom geometric-editorial R */}
      <path
        d="M8.5 25V10.5H14.2C16.7 10.5 18.1 11.9 18.1 14.1C18.1 16.3 16.7 17.7 14.2 17.7H8.5M13.8 17.7L18 25"
        stroke="#F6F3EC"
        strokeWidth="2.3"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Custom geometric-editorial J */}
      <path
        d="M22.2 10.5H28M26 10.5V20.5C26 23.6 24.3 25.3 21.8 25.3C20.7 25.3 19.9 24.9 19.4 24.3"
        stroke="#F6F3EC"
        strokeWidth="2.3"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
