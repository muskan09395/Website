import type { IconName } from './site';

const paths: Record<IconName, React.ReactNode> = {
  chart: (
    <>
      <circle cx="24" cy="24" r="20" />
      <circle cx="24" cy="24" r="13.5" />
      <circle cx="24" cy="24" r="4" />
      <path d="M24 4v16M24 28v16M4 24h16M28 24h16M9.9 9.9l11.3 11.3M26.8 26.8l11.3 11.3M38.1 9.9 26.8 21.2M21.2 26.8 9.9 38.1" />
    </>
  ),
  career: (
    <>
      <rect x="5" y="13" width="38" height="28" rx="3" />
      <path d="M17 13V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M5 23c6 4 11 5 15 5M43 23c-6 4-11 5-15 5" />
      <circle cx="24" cy="28" r="3.5" />
    </>
  ),
  heart: <path d="M24 42C12 33 5 26 5 17.5A10 10 0 0 1 24 13a10 10 0 0 1 19 4.5C43 26 36 33 24 42Z" />,
  star: (
    <path d="M24 2l2.6 15.5L34 14l-3.5 7.4L46 24l-15.5 2.6L34 34l-7.4-3.5L24 46l-2.6-15.5L14 34l3.5-7.4L2 24l15.5-2.6L14 14l7.4 3.5Z" />
  ),
  whatsapp: (
    <>
      <path d="M6 42l2.7-9.7A19 19 0 1 1 15.8 39.3Z" />
      <path d="M17.5 14.5c-2 1.5-2.5 4-1.3 6.8 2.3 5.2 6 8.8 11.3 10.6 2.7.9 4.9.1 6-1.9.5-1 .4-1.7-.3-2.1l-3.7-1.9c-.7-.3-1.2-.2-1.7.4l-1.3 1.5c-3-1.3-5-3.3-6.3-6.1l1.3-1.6c.4-.5.4-1 .2-1.6l-1.6-3.6c-.5-1-1.5-1.2-2.6-.5Z" />
    </>
  ),
  mail: (
    <>
      <rect x="4" y="9" width="40" height="30" rx="3" />
      <path d="M5 11l19 16 19-16" />
    </>
  ),
  instagram: (
    <>
      <rect x="6" y="6" width="36" height="36" rx="10" />
      <circle cx="24" cy="24" r="8.5" />
      <circle cx="34.5" cy="13.5" r="1" />
    </>
  ),
};

export default function Icon({ name, size = 48 }: { name: IconName; size?: number }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
