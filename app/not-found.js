import Button from "@/components/ui/Button";
import TextLink from "@/components/ui/TextLink";
import { links } from "@/data/site";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap band">
      <h1 className="max-w-[14ch] display text-title">We can’t find that page</h1>
      <p className="mt-6 max-w-[52ch] text-slate">The address may have changed. Search the site, or go back to the homepage.</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Button href="/">Go to the homepage</Button>
        <TextLink href={links.search}>Search WUST</TextLink>
      </div>
    </section>
  );
}
