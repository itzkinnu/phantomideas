"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { asset } from "@/lib/asset";

/**
 * Filter dropdown: the open panel continues the button's border and overlays
 * the content below. Picking the selected option again clears it.
 */
const Dropdown = ({ label, options, value, onChange }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const select = (option) => {
    onChange(option === value ? "" : option);
    setOpen(false);
  };

  return (
    <div
      ref={ref}
      className="relative min-w-0 flex-1 sm:w-[248px] sm:flex-none"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className="flex h-12 w-full items-center justify-between gap-3 border border-[#080000] bg-white pr-4 pl-4 text-left text-lg sm:h-[54px] sm:pr-[19px] sm:pl-[38px] sm:text-2xl"
      >
        <span className={`truncate ${value ? "font-bold" : ""}`}>
          {value || label}
        </span>
        <Image
          src={asset("/images/chevron-down.svg")}
          alt=""
          width={30.1213}
          height={17.182}
          className={`h-auto w-5 shrink-0 transition-transform duration-300 ease-reveal sm:w-7 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <ul
        id={listId}
        aria-label={label}
        className={`absolute top-full left-0 z-30 w-full origin-top border border-t-0 border-[#080000] bg-white pb-2 transition-[opacity,transform,visibility] duration-300 ease-reveal ${
          open
            ? "visible scale-y-100 opacity-100"
            : "invisible scale-y-95 opacity-0"
        }`}
      >
        {options.map((option) => (
          <li key={option}>
            <button
              type="button"
              aria-pressed={option === value}
              onClick={() => select(option)}
              className={`w-full px-4 text-left text-lg leading-10 transition-opacity duration-200 hover:opacity-60 sm:px-[38px] sm:text-2xl sm:leading-[50px] ${
                option === value ? "font-bold" : ""
              }`}
            >
              {option}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dropdown;
