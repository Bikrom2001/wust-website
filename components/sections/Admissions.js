import InquiryForm from "@/components/admissions/InquiryForm";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { inquiry } from "@/data/admissions";
import { links, site } from "@/data/site";

/** Admissions contact details on a photo, with the request form on a white card that overlaps it. */
export default function Admissions() {
  return (
    <section id="admissions" aria-labelledby="admissions-title" className="wrap band">
      <div className="lg:grid lg:grid-cols-12">
        <div className="on-dark relative isolate flex flex-col justify-end overflow-hidden rounded-card bg-navy text-white lg:col-[1/9] lg:row-start-1">
          <div className="absolute inset-x-0 top-0 -z-10 h-84 sm:h-110 lg:h-full">
            <Photo stretch name={inquiry.photo} focus="12% 40%" sizes="(min-width: 64rem) 60vw, 100vw" className="h-full" />
            <div className="ask-shade absolute inset-0" />
          </div>
          <div className="p-6 pb-24 pt-62 sm:p-10 sm:pb-28 sm:pt-80 lg:max-w-[calc(75%-1rem)] lg:p-12">
            <h2 id="admissions-title" className="display text-title">{inquiry.title}</h2>
            <p className="mt-4 max-w-[38ch] text-lg leading-relaxed">{inquiry.text}</p>
            <address className="mt-6 grid gap-1 not-italic leading-relaxed">
              <a href={site.phone.href} className="display-sm justify-self-start text-2xl underline-offset-4 hover:underline">{site.phone.label}</a>
              <a href={`mailto:${inquiry.email}`} className="link justify-self-start py-0.5 font-semibold">{inquiry.email}</a>
              <p className="mt-2 text-[0.9375rem] text-haze">{inquiry.hours.map((h) => <span key={h} className="block">{h}</span>)}</p>
            </address>
            <Button href={links.apply} tone="gold" className="mt-7">Start an application</Button>
          </div>
        </div>

        <div className="relative mx-3 -mt-14 rounded-card bg-white p-5 shadow-[0_1.5rem_4rem_-1.5rem_rgb(23_38_79/0.45)] sm:mx-8 sm:p-9 lg:col-[7/13] lg:row-start-1 lg:mx-0 lg:my-12">
          <InquiryForm />
        </div>
      </div>
    </section>
  );
}
