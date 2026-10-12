"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import WorkShowcase from "@/components/sections/WorkShowcase";
import Dropdown from "@/components/ui/Dropdown";
import { API_URL, fullSize } from "@/lib/apiUrl";
import { useLive } from "@/lib/live";
import { asset } from "@/lib/asset";

const noop = () => {};

// Page numbers to show: first, last and a window around the current page, with gaps as null
const pageList = (current, total) => {
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);
  return sorted.flatMap((p, i) =>
    i && p - sorted[i - 1] > 1 ? [null, p] : [p],
  );
};

const BUTTON =
  "grid size-10 place-items-center rounded-full border border-transparent text-base font-medium transition-all duration-300 ease-reveal sm:size-11 lg:size-[min(3.33vw,56px)] lg:text-[min(1.15vw,22px)]";

const ArrowButton = ({ direction, disabled, onClick }) => (
  <button
    type="button"
    aria-label={direction === "prev" ? "Previous page" : "Next page"}
    disabled={disabled}
    onClick={onClick}
    className={`${BUTTON} group border-black/25 hover:border-black hover:bg-black disabled:pointer-events-none disabled:opacity-25`}
  >
    <Image
      src={asset("/images/arrow-sm.svg")}
      alt=""
      width={49}
      height={14.7279}
      className={`h-auto w-5 transition-[transform,filter] duration-300 group-hover:invert lg:w-[min(1.8vw,30px)] ${
        direction === "prev"
          ? "rotate-180 group-hover:-translate-x-0.5"
          : "group-hover:translate-x-0.5"
      }`}
    />
  </button>
);

const Pagination = ({ page, totalPages, onChange }) => {
  if (totalPages < 2) return null;

  return (
    <nav
      aria-label="Work pages"
      className="mt-16 flex flex-wrap items-center justify-center gap-2 sm:gap-3 lg:mt-[min(5.63vw,108px)]"
    >
      <ArrowButton
        direction="prev"
        disabled={page <= 1}
        onClick={() => onChange("page", page - 1)}
      />

      {pageList(page, totalPages).map((p, i) =>
        p === null ? (
          <span
            key={`gap-${i}`}
            aria-hidden="true"
            className="w-5 text-center text-black/40"
          >
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            aria-label={`Page ${p}`}
            aria-current={p === page ? "page" : undefined}
            onClick={() => onChange("page", p)}
            className={`${BUTTON} ${
              p === page
                ? "bg-black font-bold text-white"
                : "hover:border-black/25 hover:bg-black/5"
            }`}
          >
            {p}
          </button>
        ),
      )}

      <ArrowButton
        direction="next"
        disabled={page >= totalPages}
        onClick={() => onChange("page", page + 1)}
      />
    </nav>
  );
};

// Filter bar + list + pagination. Stateless, so it can also render as the prerendered fallback.
export const WorkBrowserView = ({
  terms,
  data,
  industry = "",
  category = "",
  loading = false,
  error = false,
  onChange = noop,
}) => {
  const { posts, pagination } = data;
  const filtered = industry || category;

  return (
    <>
      <div className="relative z-20 mt-4 flex flex-wrap items-center gap-4 sm:gap-[26px] lg:mt-[min(1.2vw,23px)]">
        <Dropdown
          label="Industry"
          options={terms.industries.map((t) => t.name)}
          value={industry}
          onChange={(v) => onChange("industry", v)}
        />
        <Dropdown
          label="Category"
          options={terms.categories.map((t) => t.name)}
          value={category}
          onChange={(v) => onChange("category", v)}
        />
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
        {loading
          ? "Loading projects"
          : filtered
            ? `Showing ${pagination.total} projects`
            : ""}
      </p>

      <div
        className={`transition-opacity duration-300 ${loading ? "opacity-40" : ""}`}
        aria-busy={loading}
      >
        {error ? (
          <p className="py-24 text-center text-base lg:py-[min(8.9vw,171px)] lg:text-[min(1.25vw,24px)]">
            We couldn&apos;t load the work right now. Please try again.
          </p>
        ) : posts.length ? (
          posts.map((work, i) => (
            <WorkShowcase
              key={work.id}
              id={work.slug}
              image={fullSize(work.featured_image.url)}
              imageAlt={work.featured_image.alt || work.title}
              imageWidth={1600}
              imageHeight={900}
              title={work.title}
              lines={work.excerpt ? [work.excerpt] : []}
              detailHref={`/work/${work.slug}`}
              className={
                i === 0
                  ? "pt-10 lg:pt-[min(4.8vw,92px)]"
                  : "pt-14 lg:pt-[min(5.63vw,108px)]"
              }
            />
          ))
        ) : (
          <div className="py-24 text-center lg:py-[min(8.9vw,171px)]">
            <p className="text-2xl font-bold lg:text-[min(2.08vw,40px)]">
              Nothing here yet.
            </p>
            <p className="mt-3 text-base lg:text-[min(1.25vw,24px)]">
              This combination is still a phantom. Try another filter.
            </p>
            <button
              type="button"
              onClick={() => onChange("clear")}
              className="mt-6 text-base underline transition-opacity duration-300 hover:opacity-60 lg:text-[min(1.25vw,24px)]"
            >
              Show all work
            </button>
          </div>
        )}
      </div>

      {!error && (
        <Pagination
          page={pagination.page}
          totalPages={pagination.total_pages}
          onChange={onChange}
        />
      )}
    </>
  );
};

// Filters and page live in the URL (?industry=…&category=…&page=…) so views can be shared.
// history.replaceState keeps it client-side; Next syncs it with useSearchParams.
// The prerendered page 1 is used as is; any filter or other page is fetched from the WordPress API,
// which does the filtering and pagination.
const WorkBrowser = ({ terms, initial }) => {
  // Page 1 without filters is built in, then refreshed from the API so new/edited posts show right away
  const firstPage = useLive("/work/", initial);
  const params = useSearchParams();
  const findTerm = (list, name) => list.find((t) => t.name === name);

  const industry =
    findTerm(terms.industries, params.get("industry"))?.name ?? "";
  const category =
    findTerm(terms.categories, params.get("category"))?.name ?? "";
  const page = Math.max(1, parseInt(params.get("page"), 10) || 1);
  const isInitial = !industry && !category && page === 1;

  // `key` is the filter/page the stored result belongs to; a mismatch means a request is in flight
  const key = `${industry}|${category}|${page}`;
  const [result, setResult] = useState({
    key: "",
    data: initial,
    error: false,
  });
  const loading = !isInitial && result.key !== key;

  useEffect(() => {
    if (isInitial) return;

    const query = new URLSearchParams();
    if (industry)
      query.set("industry", findTerm(terms.industries, industry).slug);
    if (category)
      query.set("category", findTerm(terms.categories, category).slug);
    if (page > 1) query.set("page", page);

    const controller = new AbortController();
    fetch(`${API_URL}/work/?${query}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setResult({ key, data, error: false }))
      .catch((err) => {
        if (err.name !== "AbortError")
          setResult((r) => ({ ...r, key, error: true }));
      });
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [industry, category, page]);

  const handleChange = (key, value) => {
    const next = new URLSearchParams(params.toString());
    if (key === "clear") {
      next.delete("industry");
      next.delete("category");
      next.delete("page");
    } else {
      if (value) next.set(key, value);
      else next.delete(key);
      // A new filter starts from the first page; so does going back to page 1
      if (key !== "page" || value === 1) next.delete("page");
    }
    const query = next.toString();
    window.history.replaceState(
      null,
      "",
      query ? `?${query}` : window.location.pathname,
    );
    if (key === "page") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <WorkBrowserView
      terms={terms}
      industry={industry}
      category={category}
      onChange={handleChange}
      data={isInitial ? firstPage : result.data}
      loading={loading}
      error={!isInitial && result.key === key && result.error}
    />
  );
};

export default WorkBrowser;
