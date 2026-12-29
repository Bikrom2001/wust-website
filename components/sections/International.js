import Button from "@/components/ui/Button";
import { internationalGuide } from "@/data/campus";
import { points } from "@/data/worldmap";

// Where each label sits relative to its point.
const labels = {
  Mongolian: [12, -8, "start"],
  Pakistani: [-10, -12, "end"],
  Nepalese: [6, -14, "start"],
  Indian: [-10, 24, "end"],
  Bangladesh: [13, 3, "start"],
  Vietnamese: [12, 14, "start"],
  African: [14, 5, "start"],
};

function route([x, y]) {
  const [cx, cy] = points.campus;
  const lift = 60 + Math.abs(x - cx) * 0.2;
  return `M${x} ${y}Q${(x + cx) / 2} ${Math.min(y, cy) - lift} ${cx} ${cy}`;
}

/** A dotted map, so it does not repeat the solid one in the footer. */
function CommunityMap() {
  return (
    <svg viewBox="150 40 860 420" role="img" aria-labelledby="map-title" className="map-fade h-auto w-full">
      <title id="map-title">Map with lines from Mongolia, Pakistan, Nepal, India, Bangladesh, Vietnam and Africa to the WUST campus near Washington, D.C.</title>
      <image href="/world-dots.svg" x="150" y="40" width="860" height="420" />
      {Object.keys(labels).map((k) => <path key={k} d={route(points[k])} fill="none" className="stroke-blue" strokeWidth="1.75" />)}
      {Object.entries(labels).map(([k, [dx, dy, anchor]]) => (
        <g key={k}>
          <circle cx={points[k][0]} cy={points[k][1]} r="5" className="fill-blue stroke-white stroke-2" />
          <text x={points[k][0] + dx} y={points[k][1] + dy} textAnchor={anchor} className="map-label max-sm:hidden">{k}</text>
        </g>
      ))}
      <circle cx={points.campus[0]} cy={points.campus[1]} r="10" className="fill-gold stroke-white stroke-3" />
      <text x={points.campus[0] + 2} y={points.campus[1] + 36} textAnchor="middle" className="map-label map-label-campus">WUST</text>
    </svg>
  );
}

export default function International() {
  return (
    <section id="international" aria-labelledby="international-title" className="wrap band overflow-hidden bg-mist">
      <div className="grid items-center gap-x-10 gap-y-8 lg:grid-cols-[4fr_8fr]">
        <div>
          <h2 id="international-title" className="display max-w-[14ch] text-title">Someone from home is already here</h2>
          <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-slate">
            Seven national and regional student associations, plus one for every international student, help you settle in.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href="https://wust.edu/international-admission">International admission</Button>
            <a href="https://wust.edu/student-associations" className="link py-1 font-semibold">Meet the associations</a>
          </div>
        </div>
        <div className="-mx-(--gutter) lg:ml-0 lg:mr-[calc(var(--gutter)*-0.6)]"><CommunityMap />
          <p className="mt-3 px-(--gutter) text-slate sm:hidden">Associations: African, Bangladesh, Indian, International, Mongolian, Nepalese, Pakistani and Vietnamese.</p>
        </div>
      </div>

      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:gap-5 xl:grid-cols-4">
        {internationalGuide.map((g) => (
          <li key={g.title} className="flex flex-col rounded-card bg-white p-6 xl:p-7">
            <h3 className="display-sm text-sub">{g.title}</h3>
            <p className="mt-3 text-slate">{g.text}</p>
            <a href={g.href} className="link mt-auto self-start pt-5 font-semibold text-blue">{g.link}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
