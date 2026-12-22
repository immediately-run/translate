import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
  strokeWidth?: number | string;
};

function IconBase({ children, size = 24, strokeWidth = 2, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

function Sparkles(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3l1.9 4.1L18 9l-4.1 1.9L12 15l-1.9-4.1L6 9l4.1-1.9L12 3z" />
      <path d="M5 14l.9 2.1L8 17l-2.1.9L5 20l-.9-2.1L2 17l2.1-.9L5 14z" />
      <path d="M19 13l1.2 2.8L23 17l-2.8 1.2L19 21l-1.2-2.8L15 17l2.8-1.2L19 13z" />
    </IconBase>
  );
}

function Languages(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 5h7" />
      <path d="M7 5c0 6 5 10 5 10" />
      <path d="M5 11c1.5 0 4.5-1 7-4" />
      <path d="M13 19h7" />
      <path d="M16.5 7l4 12" />
      <path d="M14.5 13h4" />
    </IconBase>
  );
}

function ArrowRightLeft(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M17 4l4 4-4 4" />
      <path d="M3 8h18" />
      <path d="M7 20l-4-4 4-4" />
      <path d="M21 16H3" />
    </IconBase>
  );
}

function LoaderCircle(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M21 12a9 9 0 1 1-6.2-8.56" />
    </IconBase>
  );
}

function Square(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="6" y="6" width="12" height="12" rx="1" />
    </IconBase>
  );
}

function Copy(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="9" y="9" width="10" height="10" rx="2" />
      <path d="M15 9V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
    </IconBase>
  );
}

function Sun(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </IconBase>
  );
}

function Moon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </IconBase>
  );
}

export {
  ArrowRightLeft,
  Copy,
  Languages,
  LoaderCircle,
  Moon,
  Sparkles,
  Square,
  Sun,
};
