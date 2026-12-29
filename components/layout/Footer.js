import Image from "next/image";
import { footerNav } from "@/data/navigation";
import { site, social } from "@/data/site";
import { images } from "@/data/images";
import SocialIcon from "@/components/ui/SocialIcon";

const contactIcons = {
  place: <><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  phone: <path d="M5 4h3.5l1.8 4.5-2.2 1.6a12 12 0 0 0 5.8 5.8l1.6-2.2L20 15.500V19a1.500 1.500 0 0 1-1.600 1.500A15.500 15.500 0 0 1 3.500 5.600 1.500 1.500 0 0 1 5 4Z" />,
  fax: <><path d="M7 8V3.500h10V8M7 17H4V9.500A1.500 1.500 0 0 1 5.500 8h13A1.500 1.500 0 0 1 20 9.500V17h-3" /><path d="M7 14h10v6.500H7z" /></>,
  mail: <><rect x="3.500" y="5.500" width="17" height="13" rx="1.500" /><path d="m4 7 8 6 8-6" /></>,
};

function Contact({ icon, children }) {
  return (
    <li className="flex gap-3.5">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-0.5 size-5 shrink-0 fill-none stroke-gold stroke-[1.75]" strokeLinejoin="round" strokeLinecap="round">{contactIcons[icon]}</svg>
      <span>{children}</span>
    </li>
  );
}

const quiet = "underline-offset-4 hover:underline";

/** Contact details and four short link columns over a faint world map. */
export default function Footer() {
  const { address, phone, email, supportEmail, fax } = site;

  return (
    <footer className="footer-map on-dark wrap bg-navy text-white">
      <div className="grid gap-x-10 gap-y-12 py-14 lg:grid-cols-[17rem_1fr] lg:gap-x-16 lg:py-18 xl:gap-x-28">
        <div>
          <Image {...images.logoWhite} sizes="320px" className="h-auto w-64" />
          <address className="mt-7 not-italic leading-snug">
            <ul className="grid gap-3.5">
              <Contact icon="place">{address.street}<br />{address.city}, {address.state} {address.zip}</Contact>
              <Contact icon="phone"><a href={phone.href} className={quiet}>{phone.label}</a></Contact>
              <Contact icon="fax">Fax {fax}</Contact>
              <Contact icon="mail"><a href={`mailto:${email}`} className={quiet}>{email}</a></Contact>
              <Contact icon="mail"><a href={`mailto:${supportEmail}`} className={quiet}>{supportEmail}</a></Contact>
            </ul>
          </address>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {footerNav.map((group) => (
            <div key={group.title}>
              <h2 className="display-sm text-lg">{group.title}</h2>
              <ul className="mt-3.5 grid gap-1">
                {group.items.map((i) => <li key={i.label}><a href={i.href} className="inline-block py-1.5 leading-snug text-haze underline-offset-4 transition-colors hover:text-white hover:underline">{i.label}</a></li>)}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="flex flex-col-reverse gap-6 border-t border-white/20 py-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.9375rem] text-haze">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <ul className="flex gap-2.5">
          {social.map((s) => (
            <li key={s.label}>
              <a href={s.href} aria-label={`WUST on ${s.label}`} className="grid size-11 place-items-center rounded-full border border-white/35 transition-colors hover:border-gold hover:bg-gold hover:text-navy">
                <SocialIcon name={s.label} className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
