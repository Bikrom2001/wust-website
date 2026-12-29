import NewsRow from "@/components/news/NewsRow";
import Button from "@/components/ui/Button";
import { news } from "@/data/news";
import { links } from "@/data/site";

export default function News() {
  return (
    <section id="news" aria-labelledby="news-title" className="wrap band">
      <NewsRow stories={news} title={<h2 id="news-title" className="display text-title">Latest news from WUST</h2>}>
        <Button href={links.news}>See all news</Button>
      </NewsRow>
    </section>
  );
}
