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
  // `beam-pen` makes the pen write. See .beam in app/globals.css.
  apply: <><path d="M18.5 9V5.5a2 2 0 0 0-2-2h-10a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2H10M8 8h7M8 12h4" /><path className="beam-pen" d="m13.25 20.75.7-3.2 5.3-5.3a1.75 1.75 0 0 1 2.5 2.5l-5.3 5.3-3.2.7Z" /></>,
};

/** Line icons for the header and the phone menu. Most names match a label in data/navigation.js. */
export default function NavIcon({ name, className = "" }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-none stroke-current stroke-[1.75] ${className}`} strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}
