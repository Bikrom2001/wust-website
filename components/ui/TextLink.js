import Link from "next/link";

export default function TextLink({ href, className = "", children }) {
  return <Link href={href} className={`link inline-block py-1 font-semibold ${className}`}>{children}</Link>;
}
