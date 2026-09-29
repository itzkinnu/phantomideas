"use client";

import { useSearchParams } from "next/navigation";
import WorkShowcase from "@/components/sections/WorkShowcase";
import Dropdown from "@/components/ui/Dropdown";
import { CATEGORIES, INDUSTRIES, WORKS, workHref } from "@/data/works";

const noop = () => {};

// Filter bar + filtered list. Stateless, so it can also render as the prerendered fallback.
export const WorkBrowserView = ({ industry = "", category = "", onChange = noop }) => {
  const items = WORKS.filter(
    (work) => (!industry || work.industry === industry) && (!category || work.category === category)
  );
  const filtered = industry || category;

  return (
    <>
      <div className="relative z-20 mt-4 flex flex-wrap items-center gap-4 sm:gap-[26px] lg:mt-[min(1.2vw,23px)]">
        <Dropdown label="Industry" options={INDUSTRIES} value={industry} onChange={(v) => onChange("industry", v)} />
        <Dropdown label="Category" options={CATEGORIES} value={category} onChange={(v) => onChange("category", v)} />
        {filtered && (
          <button
            type="button"
            onClick={() => onChange("clear")}
            className="text-base underline transition-opacity duration-300 hover:opacity-60 lg:text-xl"
          >
            Clear filters
          </button>
        )}
      </div>

      <p role="status" className="sr-only">
        {filtered ? `Showing ${items.length} of ${WORKS.length} projects` : ""}
      </p>

      {items.length ? (
        items.map((work, i) => (
          <WorkShowcase
            key={work.id}
            {...work}
            detailHref={workHref(work)}
            className={i === 0 ? "pt-10 lg:pt-[min(4.8vw,92px)]" : "pt-14 lg:pt-[min(5.63vw,108px)]"}
          />
        ))
      ) : (
        <div className="py-24 text-center lg:py-[min(8.9vw,171px)]">
          <p className="text-2xl font-bold lg:text-[min(2.08vw,40px)]">Nothing here yet.</p>
          <p className="mt-3 text-base lg:text-[min(1.25vw,24px)]">This combination is still a phantom. Try another filter.</p>
          <button
            type="button"
            onClick={() => onChange("clear")}
            className="mt-6 text-base underline transition-opacity duration-300 hover:opacity-60 lg:text-[min(1.25vw,24px)]"
          >
            Show all work
          </button>
        </div>
      )}
    </>
  );
};

// Filters live in the URL (?industry=…&category=…) so filtered views can be shared.
// history.replaceState keeps it client-side; Next syncs it with useSearchParams.
const WorkBrowser = () => {
  const params = useSearchParams();
  const industry = INDUSTRIES.includes(params.get("industry")) ? params.get("industry") : "";
  const category = CATEGORIES.includes(params.get("category")) ? params.get("category") : "";

  const handleChange = (key, value) => {
    const next = new URLSearchParams(params.toString());
    if (key === "clear") {
      next.delete("industry");
      next.delete("category");
    } else if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    const query = next.toString();
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  };

  return <WorkBrowserView industry={industry} category={category} onChange={handleChange} />;
};

export default WorkBrowser;
