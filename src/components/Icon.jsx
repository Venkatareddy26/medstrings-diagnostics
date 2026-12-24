const drawings = {
  logout: <path d="M10 4H4v16h6M9 12h12m-5-5 5 5-5 5" />,
  video: <path d="M3 6h12v12H3zM15 10.5 21 7v10l-6-3.5" />,
  clinic: <path d="M4 21V6h16v15M2 21h20M9 21v-5h6v5M12 9v4M10 11h4M9 6V3h6v3" />,
  user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 3.5-6 8-6s8 2 8 6" />,
  stethoscope: <path d="M5 3H3v5a5 5 0 0 0 10 0V3h-2M8 13v3a5 5 0 0 0 10 0v-2M18 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />,
  pill: <path d="m10.5 20.5 10-10a4.9 4.9 0 0 0-7-7l-10 10a4.9 4.9 0 0 0 7 7ZM8.5 8.5l7 7" />,
  syringe: <path d="m18 2 4 4M20 4l-3 3M14 4l6 6M16 6 6 16v3h3L19 9M6 18l-4 4M9 13l2 2M12 10l2 2" />,
  card: <path d="M3 5h18v14H3zM3 10h18M7 15h4" />,
  tooth: <path d="M12 5C9 3 4 3 4 8c0 4 2 5 2 8 0 2 .5 5 2 5 2 0 1.500-6 4-6s2 6 4 6c1.500 0 2-3 2-5 0-3 2-4 2-8 0-5-5-5-8-3Z" />,
  apple: <path d="M12 7c-3-2-8-1-8 5 0 5 3 9 5.500 9 1 0 1.500-.5 2.500-.5s1.500.5 2.500.5c2.500 0 5.500-4 5.500-9 0-6-5-7-8-5ZM12 7c0-2 1-4 3-5" />,
  joint: <path d="M8 2v5a4 4 0 0 0 8 0V2M8 22v-4a4 4 0 0 1 8 0v4M9.500 12.500h5M4 9l-2 3 2 3M20 9l2 3-2 3" />,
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
