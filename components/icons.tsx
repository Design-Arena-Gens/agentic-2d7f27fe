import type { SVGProps } from "react";

function createIcon(path: JSX.Element) {
  return function Icon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        {path}
      </svg>
    );
  };
}

export const PhoneIcon = createIcon(
  <>
    <path d="M14.6 10.6a4 4 0 0 0-1.2-2.4 4 4 0 0 0-2.4-1.2" />
    <path d="M15.7 7.7a7 7 0 0 0-3.4-3.4" />
    <path d="M16.1 13.5c1.3 1.2 1.8 2.9.8 3.9l-.4.4c-1.5 1.5-7.1-.9-11.3-5.1S-.5 2.9 1 1.4l.4-.4c1-.9 2.7-.5 3.9.8l1.6 1.6c.7.7.9 1.6.7 2.4l-.6 1.5c-.2.5-.1 1 .2 1.3l3.4 3.4c.3.3.8.4 1.3.2l1.5-.6c.8-.2 1.7 0 2.4.7z" />
  </>
);

export const SearchIcon = createIcon(
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </>
);

export const SparklesIcon = createIcon(
  <>
    <path d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.1-6.1-1.4 1.4M7.3 16.7l-1.4 1.4m0-12.4 1.4 1.4m9.4 9.4 1.4 1.4" />
    <path d="M12 8a4 4 0 0 0 4 4 4 4 0 0 0-4 4 4 4 0 0 0-4-4 4 4 0 0 0 4-4" />
  </>
);

export const RadarIcon = createIcon(
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a10 10 0 0 1 10 10" />
    <path d="M12 12l6-6" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
  </>
);

export const MapPinIcon = createIcon(
  <>
    <path d="M20.4 10.6c0 5.7-8.4 11.9-8.7 12.1a1 1 0 0 1-1.1 0c-.3-.2-8.7-6.4-8.7-12.1a9.8 9.8 0 0 1 18.5-4.1 9.7 9.7 0 0 1 0 8.2Z" />
    <circle cx="11.7" cy="10.6" r="3" />
  </>
);

export const VideoIcon = createIcon(
  <>
    <rect x="3" y="5" width="14" height="14" rx="2" />
    <path d="m21 7-4 4 4 4V7Z" />
  </>
);

export const WifiIcon = createIcon(
  <>
    <path d="M12 20h.01" />
    <path d="M2 8.82a15 15 0 0 1 20 0" />
    <path d="M5.09 12.88a10 10 0 0 1 13.82 0" />
    <path d="M8.53 16.36a5 5 0 0 1 6.95 0" />
  </>
);

export const SatelliteIcon = createIcon(
  <>
    <path d="m5 11 7-7 3 3-7 7" />
    <path d="m12.8 16.2 6.3 6.3" />
    <path d="m18 12 3-3" />
    <circle cx="5" cy="19" r="3" />
  </>
);
