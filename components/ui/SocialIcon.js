const socialIcons = {
  LinkedIn: <path d="M5 9.500h3V19H5zM6.500 4.500a1.750 1.750 0 1 1 0 3.500 1.750 1.750 0 0 1 0-3.500ZM10 9.500h2.900v1.300c.5-.9 1.600-1.550 3-1.550 2.600 0 3.600 1.600 3.600 4.200V19h-3v-5c0-1.300-.4-2.150-1.550-2.150-1.200 0-1.950.85-1.950 2.250V19h-3z" />,
  Instagram: <path fillRule="evenodd" d="M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Zm0 1.800A2.200 2.200 0 0 0 5.800 8v8A2.200 2.200 0 0 0 8 18.200h8a2.200 2.200 0 0 0 2.200-2.200V8A2.200 2.200 0 0 0 16 5.800H8Zm4 2.300a3.900 3.900 0 1 1 0 7.800 3.900 3.900 0 0 1 0-7.800Zm0 1.700a2.200 2.200 0 1 0 0 4.400 2.200 2.200 0 0 0 0-4.400Zm4.200-2.900a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />,
  Facebook: <path d="M13.600 20v-7h2.350l.4-2.800H13.600V8.500c0-.8.300-1.400 1.450-1.400h1.450V4.600c-.3 0-1.150-.1-2.100-.1-2.150 0-3.600 1.300-3.600 3.700v2H8.400V13h2.400v7z" />,
  YouTube: <path fillRule="evenodd" d="M5.500 6h13A2.500 2.500 0 0 1 21 8.500v7a2.500 2.500 0 0 1-2.500 2.500h-13A2.500 2.500 0 0 1 3 15.500v-7A2.500 2.500 0 0 1 5.500 6Zm4.700 3v6l5.200-3z" />,
  X: <path fillRule="evenodd" d="M4 4.500h4.700l3.700 5 4.300-5h2.200l-5.500 6.400L20 19.500h-4.700l-4-5.400-4.700 5.400H4.400l5.900-6.800zM7.100 6.200l8.900 11.600h1L8 6.200z" />,
};

/** The mark of a social network. `name` matches a label in `social` in data/site.js. */
export default function SocialIcon({ name, className = "" }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-current ${className}`}>{socialIcons[name]}</svg>;
}
