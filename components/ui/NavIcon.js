const icons = {
  search: <><circle cx="10.75" cy="10.75" r="6.25" /><path d="m15.5 15.5 4.5 4.5" /></>,
  Populi: <><circle cx="12" cy="8" r="3.75" /><path d="M4.75 20a7.25 7.25 0 0 1 14.5 0" /></>,
  Canvas: <path d="M12 6.5C10 5 7.25 4.5 3.5 4.5V18c3.75 0 6.5.5 8.5 2 2-1.5 4.75-2 8.500-2V4.500c-3.750 0-6.500.5-8.500 2Zm0 0V20" />,
  info: <><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4 7.5 8 6 8-6" /></>,
  Gmail: <path d="M4 18.500V6.500l8 6.500 8-6.500v12" />,
  Microsoft: <path d="M4.500 4.500h6.250v6.250H4.500zM13.250 4.500h6.250v6.250h-6.250zM4.500 13.250h6.250v6.250H4.500zM13.250 13.250h6.250v6.250h-6.250z" />,
  News: <path d="M16.500 8.500h4v9a2 2 0 0 1-4 0v-13h-13v13a2 2 0 0 0 2 2h13M7 8.500h6M7 12h6M7 15.500h3.500" />,
  Events: <><rect x="4" y="5.500" width="16" height="14.500" rx="2" /><path d="M4 10h16M8 3.500v4M16 3.500v4M8.500 14.500l2.250 2.250 4.250-4.250" /></>,
  Forms: <><path d="M9 5H7a2 2 0 0 0-2 2v11.500a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" /><rect x="9" y="3.500" width="6" height="3.500" rx="1" /><path d="M8.500 11.500h7M8.500 15.500h4.500" /></>,
  // Dropdown groups
  campus: <path d="M3.5 20h17M5.500 20v-9.500M18.500 20v-9.500M10 20v-9.500M14 20v-9.500M3.500 10.500h17L12 4Z" />,
  people: <><circle cx="9" cy="8.500" r="3.250" /><path d="M3 19.500a6 6 0 0 1 12 0M15.500 5.500a3.250 3.250 0 0 1 0 6M17.500 14a6 6 0 0 1 3.500 5.500" /></>,
  heart: <path d="M12 20S4 15.250 4 9.500A4.250 4.250 0 0 1 12 7.500a4.250 4.250 0 0 1 8 2C20 15.250 12 20 12 20Z" />,
  briefcase: <><rect x="3.500" y="7.500" width="17" height="12" rx="2" /><path d="M9 7.500V6a1.500 1.500 0 0 1 1.500-1.500h3A1.500 1.500 0 0 1 15 6v1.500M3.500 12.500h17M12 11.500v2" /></>,
  laptop: <><rect x="5" y="5" width="14" height="10" rx="1.500" /><path d="M2.500 18.500h19M10.500 8.500 8.750 10l1.750 1.500M13.500 8.500l1.750 1.500-1.750 1.500" /></>,
  cap: <path d="m12 4.500 10 4.750L12 14 2 9.250 12 4.500ZM6.250 11.500v5c1.500 1.500 3.500 2.250 5.750 2.250s4.250-.750 5.750-2.250v-5M22 9.250v5.500" />,
  shield: <path d="M12 3.500 5 6v5.500c0 4.250 2.750 7.250 7 9 4.250-1.750 7-4.750 7-9V6l-7-2.500ZM9 12l2.250 2.250L15.250 10" />,
  route: <path d="M12 3.500v17M9 20.500h6M12 5h5.500L20 7.250 17.500 9.500H12M12 11.500H6.500L4 13.750 6.500 16H12" />,
  chat: <path d="M5.500 4.500h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H12l-4.500 4v-4h-2a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2ZM8 9h8M8 12.250h5" />,
  card: <><rect x="3" y="5.500" width="18" height="13" rx="2" /><path d="M3 10h18M6.500 14.500h4" /></>,
  coin: <><circle cx="12" cy="12" r="8.500" /><path d="M14.750 9.250c-.5-.9-1.500-1.250-2.750-1.250-1.500 0-2.750.65-2.750 2s1.250 1.750 2.750 2 2.750.65 2.750 2-1.250 2-2.750 2c-1.250 0-2.250-.35-2.750-1.250M12 6.500V8M12 16v1.500" /></>,
  home: <path d="M4 11 12 4.500 20 11M6 9.500V19.500h12V9.500M10 19.500v-5h4v5" />,
  plane: <path d="M20.500 3.500 3.500 10.500l6.500 3.500 3.500 6.500 7-17ZM10 14l4-4" />,
  cycle: <path d="M19.500 9A8 8 0 0 0 5.250 7.500L3.500 9.500M3.500 5v4.500H8M4.500 15a8 8 0 0 0 14.250 1.500l1.750-2M20.500 19v-4.500H16" />,
  flag: <path d="M5.500 21V4M5.500 5c4-2 7 2 13 0v9c-6 2-9-2-13 0" />,
  medal: <><circle cx="12" cy="9" r="5.500" /><path d="m8.500 13.500-1.500 7 5-2.500 5 2.500-1.500-7M12 6.750l.7 1.450 1.550.2-1.150 1.100.3 1.600-1.400-.75-1.400.75.3-1.600-1.150-1.100 1.550-.2Z" /></>,
  bell: <path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15L6 16.500ZM10 20.500h4" />,
  globe: <><circle cx="12" cy="12" r="8.500" /><path d="M3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17" /></>,
  arrow: <path d="M6 18 18 6M8.5 6H18v9.5" />,
  // `beam-pen` makes the pen write, `beam-trace` is the light that travels along the faint `beam-edge`. See .beam in app/globals.css.
  apply: <><path className="beam-edge" d="M18.5 9V5.5a2 2 0 0 0-2-2h-10a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2H10" /><path className="beam-trace" pathLength="100" d="M18.5 9V5.5a2 2 0 0 0-2-2h-10a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2H10" /><path d="M8 8h7M8 12h4" /><path className="beam-pen" d="m13.25 20.75.7-3.2 5.3-5.3a1.75 1.75 0 0 1 2.5 2.5l-5.3 5.3-3.2.7Z" /></>,
};

/** Line icons for the header and the phone menu. Most names match a label in data/navigation.js. */
export default function NavIcon({ name, className = "" }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-none stroke-current stroke-[1.75] ${className}`} strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}
