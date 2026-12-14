const drawings = {
  message: (
    <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5ZM8 9h8M8 13h5" />
  ),
  "arrow-right": <path d="M4 12h16m-6-6 6 6-6 6" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  phone: (
    <>
      <path d="m8 3 3 5-2.5 2.5a14 14 0 0 0 5 5L16 13l5 3-1 4c-1 3-8 0-12-4S1 5 4 4z" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  chevron: (
    <>
      <path d="m7 10 5 5 5-5" />
    </>
  ),
  bag: (
    <>
      <path d="M5 7h14l1 14H4L5 7Z" />
      <path d="M8 8V6a4 4 0 0 1 8 0v2" />
    </>
  ),
  "check-circle": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  check: (
    <>
      <path d="m5 12 4 4 10-10" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12M6 18 18 6" />
    </>
  ),
  microscope: (
    <>
      <path d="m9 3 5 3-5 9-5-3 5-9ZM8 15l-1 2M14 9c7 0 9 11-1 11H6M4 22h16M14 20v2" />
    </>
  ),
  heart: (
    <>
      <path d="M20 5c-3-3-6-1-8 1-2-2-5-4-8-1-5 5 8 15 8 15S25 10 20 5Z" />
      <path d="M3 12h5l2-4 3 8 2-4h6" />
    </>
  ),
  drop: (
    <>
      <path d="M12 2S4 11 4 15a8 8 0 0 0 16 0c0-4-8-13-8-13Z" />
      <path d="M8 15a4 4 0 0 0 4 4" />
    </>
  ),
  kidney: (
    <>
      <path d="M8 3C2 3 1 16 6 20c4 3 8-3 5-6-2-2-4 0-3-4 1-4 2-7 0-7ZM16 3c6 0 7 13 2 17-4 3-8-3-5-6 2-2 4 0 3-4-1-4-2-7 0-7Z" />
    </>
  ),
  liver: (
    <>
      <path d="M3 11c2-5 7-6 13-6 4 0 6 3 5 6-1 3-5 2-8 5-4 4-11 5-10-5Z" />
      <path d="M15 5c-2 4 0 7-2 11" />
    </>
  ),
  shield: (
    <>
      <path d="m12 3 8 3v6c0 6-8 10-8 10s-8-4-8-10V6l8-3Z" />
      <path d="M8 12h8M12 8v8" />
    </>
  ),
  flower: (
    <>
      <path d="M12 9C7 1 3 5 7 11c-8-1-8 5 0 5-2 8 5 9 5 1 5 8 10 3 5-2 8-2 6-8-1-5 3-7-3-9-4-1Z" />
    </>
  ),
  fullbody: (
    <>
      <circle cx="12" cy="4" r="2" />
      <path d="M8 22v-7L5 9h14l-3 6v7M8 9V7h8v2M12 15v7" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H5v20h14V7l-5-5ZM14 2v6h5M8 12h8M8 16h8" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4" />
    </>
  ),
  home: (
    <>
      <path d="m3 10 9-7 9 7M5 9v12h14V9M9 21v-8h6v8" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 3v5M17 3v5M3 11h18M8 15h2M14 15h2M8 18h2" />
    </>
  ),
  headset: (
    <>
      <path d="M4 14v-3a8 8 0 0 1 16 0v6c0 4-4 5-8 5M4 12H2v7h5v-7H4ZM20 12h2v7h-5v-7h3Z" />
    </>
  ),
};

export default function Icon({ name, ...props }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      {drawings[name] || drawings.shield}
    </svg>
  );
}
