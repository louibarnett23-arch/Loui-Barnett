interface IconProps {
  className?: string;
}

function makeIcon(paths: string[]) {
  return function Icon({ className }: IconProps) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {paths.map((d, index) => (
          <path key={index} d={d} />
        ))}
      </svg>
    );
  };
}

export const MenuIcon = makeIcon(["M4 6h16", "M4 12h16", "M4 18h16"]);
export const CloseIcon = makeIcon(["M18 6 6 18", "M6 6l12 12"]);
export const ArrowRightIcon = makeIcon(["M5 12h14", "M12 5l7 7-7 7"]);
export const ArrowUpRightIcon = makeIcon(["M7 7h10v10", "M7 17 17 7"]);
export const DownloadIcon = makeIcon([
  "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
  "M7 10l5 5 5-5",
  "M12 15V3",
]);
export const PrintIcon = makeIcon([
  "M6 9V2h12v7",
  "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
  "M6 14h12v8H6z",
]);
export const MailIcon = makeIcon([
  "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  "m22 7-10 7L2 7",
]);
