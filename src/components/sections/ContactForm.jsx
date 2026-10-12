"use client";

import Image from "next/image";
import { useState } from "react";
import { CONTACT } from "@/data/contact";
import { asset } from "@/lib/asset";

// Static export has no server, so submissions go to a form service (Formspree,
// Web3Forms, your own API…). Without one configured the form falls back to the
// visitor's email app with the message pre-filled.
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

const INTERESTS = [
  "SWAT — ideas in 48 hours",
  "Fashion",
  "Design",
  "Something else",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim()) errors.name = "Tell us who you are.";
  if (!EMAIL_PATTERN.test(email.trim()))
    errors.email = "We need a valid email to reply.";
  if (message.trim().length < 10)
    errors.message = "Give us a little more to go on (10+ characters).";
  return errors;
};

const inputClass =
  "w-full border-b border-black/30 bg-transparent py-3 text-lg outline-none transition-colors duration-300 placeholder:text-black/35 focus:border-black aria-invalid:border-red-600 lg:text-[min(1.25vw,24px)]";

const Field = ({ id, label, error, optional, children }) => (
  <div>
    <label htmlFor={id} className="text-sm font-bold lg:text-base">
      {label}
      {optional && (
        <span className="font-normal text-black/50"> (optional)</span>
      )}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-2 text-sm text-red-600">
        {error}
      </p>
    )}
  </div>
);

const ContactForm = () => {
  const [values, setValues] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });
  const [interests, setInterests] = useState([]);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto | error

  const update = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const toggleInterest = (item) =>
    setInterests((list) =>
      list.includes(item) ? list.filter((i) => i !== item) : [...list, item],
    );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    // Honeypot: real people never see or fill this field
    if (form.elements.website.value) return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      form.elements[Object.keys(found)[0]]?.focus();
      return;
    }

    const payload = { ...values, interests: interests.join(", ") };

    if (!ENDPOINT) {
      const body = [
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        payload.company && `Company: ${payload.company}`,
        payload.phone && `Phone: ${payload.phone}`,
        payload.interests && `Interested in: ${payload.interests}`,
        "",
        payload.message,
      ]
        .filter((line) => line !== false && line !== "")
        .join("\n");
      const subject = encodeURIComponent(`New enquiry from ${payload.name}`);
      window.open(
        `${CONTACT.email.href}?subject=${subject}&body=${encodeURIComponent(body)}`,
        "_self",
      );
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent" || status === "mailto") {
    return (
      <div role="status" className="border-t border-black pt-8">
        <p className="text-3xl font-bold lg:text-[min(2.5vw,48px)]">
          Message received.
        </p>
        <p className="mt-4 text-base lg:text-[min(1.25vw,24px)]">
          {status === "sent"
            ? "The hunt begins. We'll be in touch shortly."
            : "Your email app should have opened with the message ready — just hit send."}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 text-base underline transition-opacity duration-300 hover:opacity-60 lg:text-[min(1.25vw,24px)]"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="space-y-8 lg:space-y-10"
    >
      <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
        <Field id="name" label="Name" error={errors.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={update}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClass}
            placeholder="Your name"
          />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass}
            placeholder="you@company.com"
          />
        </Field>
        <Field id="company" label="Company" optional>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={update}
            className={inputClass}
            placeholder="Brand or company"
          />
        </Field>
        <Field id="phone" label="Phone" optional>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={update}
            className={inputClass}
            placeholder="+91"
          />
        </Field>
      </div>

      <fieldset>
        <legend className="text-sm font-bold lg:text-base">
          What are you after?
        </legend>
        <div className="mt-4 flex flex-wrap gap-3">
          {INTERESTS.map((item) => {
            const selected = interests.includes(item);
            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                onClick={() => toggleInterest(item)}
                className={`rounded-full border border-black px-5 py-2 text-sm transition-colors duration-300 lg:text-base ${
                  selected ? "bg-black text-white" : "hover:bg-black/5"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </fieldset>

      <Field
        id="message"
        label="Tell us what you're stuck on"
        error={errors.message}
      >
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={update}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${inputClass} resize-none`}
          placeholder="The brief, the problem, the deadline…"
        />
      </Field>

      {/* Honeypot, hidden from people and assistive tech */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-4 rounded-full bg-black px-8 py-4 text-base font-bold text-white transition-opacity duration-300 disabled:opacity-60 lg:text-[min(1.25vw,24px)]"
        >
          {status === "sending" ? "Sending…" : "Send it"}
          <Image
            src={asset("/images/arrow-lg.svg")}
            alt=""
            width={81}
            height={14.7279}
            className="h-auto w-10 transition-transform duration-500 ease-reveal group-hover:translate-x-2"
          />
        </button>

        {status === "error" && (
          <p role="alert" className="text-sm text-red-600 lg:text-base">
            Something went wrong. Try again, or email us at{" "}
            <a href={CONTACT.email.href} className="underline">
              {CONTACT.email.label}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
};

export default ContactForm;
