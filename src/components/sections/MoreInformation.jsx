"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { asset } from "@/lib/asset";

// "More information ⌄" toggle revealing the project facts, animated by grid-row height
const MoreInformation = ({ details = {}, html }) => {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="mt-[1.46em]">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-3 transition-opacity duration-300 hover:opacity-60"
      >
        More information
        <Image
          src={asset("/images/chevron-down.svg")}
          alt=""
          width={30.1213}
          height={17.182}
          className={`h-auto w-5 transition-transform duration-500 ease-reveal lg:w-7 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        id={panelId}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-reveal ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden" inert={!open}>
          <dl className="grid grid-cols-[max-content_1fr] gap-x-8 gap-y-2 pt-6">
            {Object.entries(details).map(([term, value]) => (
              <div key={term} className="contents">
                <dt className="font-bold">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {html && (
            <div
              className="space-y-[1em] pt-4"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default MoreInformation;
