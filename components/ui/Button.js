import Link from "next/link";

const tones = {
  blue: "bg-blue text-white hover:bg-primary-hover",
  gold: "bg-gold text-navy hover:bg-white",
  clear: "border-2 border-white text-white hover:bg-white hover:text-navy",
};

export default function Button({ href, tone = "blue", className = "", children }) {
  return (
    <Link href={href} className={`inline-flex min-h-13 items-center justify-center rounded-lg px-7 text-base font-semibold leading-tight transition-colors duration-150 ${tones[tone]} ${className}`}>
      {children}
    </Link>
  );
}
