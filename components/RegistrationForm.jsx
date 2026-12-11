"use client";

import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/lib/site";
import { WhatsappIcon } from "./Icons";

// Fields follow the organiser's registration sheet. Nothing is stored or sent to a server:
// on submit the details are put into a WhatsApp message to the organisers.
const countries = ["India", "Other"];
const participantTypes = ["Culinary student", "Professional chef", "Home cook / food enthusiast", "Other"];
const experienceLevels = ["Beginner / student", "Less than 1 year", "1–3 years", "4–6 years", "More than 6 years"];
const cuisines = ["Indian", "Italian", "French", "Chinese", "Japanese", "Continental", "Bakery & pastry", "Fusion", "Other"];
const competitionCategories = ["Vegetarian", "Non-vegetarian", "Bakery & pastry", "Live cooking", "Student category", "Open category"];

const initial = {
  name: "",
  age: "",
  email: "",
  phone: "",
  city: "",
  country: "India",
  type: "",
  organisation: "",
  experience: "",
  cuisine: "",
  category: "",
  dish: "",
  description: "",
  diet: "",
  consent: false,
};

// trim, collapse whitespace and cap the length of every value before it goes into the message
const clean = (v, max) =>
  String(v)
    .replace(/[*_~`]/g, "") // WhatsApp formatting marks would break the message layout
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

const inputCls =
  "mt-1.5 w-full rounded-xl border border-gold/40 bg-white px-4 py-2.5 text-[15px] font-normal text-ink placeholder:text-ink/40 shadow-sm transition outline-none focus:border-forest focus:ring-4 focus:ring-forest/15";
const labelCls = "block text-sm font-semibold text-ink";

function Step({ no, children }) {
  return (
    <h3 className="flex items-center gap-3 border-b border-gold/30 pb-2 font-display text-xl font-bold text-forest-dark sm:col-span-2">
      <span className="text-gold">{no}</span> — {children}
    </h3>
  );
}

function Field({ label, required, children, className = "" }) {
  return (
    <label className={`${labelCls} ${className}`}>
      {label} {required && <span className="text-maroon">*</span>}
      {children}
    </label>
  );
}

// Custom dropdown (the native <select> list can't be styled). Keyboard: arrows, Home/End, Enter/Space, Esc, type a letter.
// A hidden required input keeps the browser's own "please fill in" validation working.
function Select({ name, value, onChange, options, placeholder, required = true }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const id = useId();
  const listId = `${id}-list`;

  // close when clicking outside
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // keep the highlighted option scrolled into view
  useEffect(() => {
    if (open && active >= 0) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const choose = (i) => {
    onChange({ target: { name, value: options[i], type: "select" } });
    setOpen(false);
  };

  const openList = () => {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };

  const onKeyDown = (e) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(options.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(options.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (active >= 0) choose(active);
    } else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
    } else if (e.key.length === 1) {
      const i = options.findIndex((o) => o.toLowerCase().startsWith(e.key.toLowerCase()));
      if (i >= 0) setActive(i);
    }
  };

  return (
    <div ref={rootRef} className="relative mt-1.5">
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open && active >= 0 ? `${id}-opt-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={`${inputCls.replace("mt-1.5 ", "")} flex items-center justify-between gap-3 text-left font-normal ${open ? "border-forest ring-4 ring-forest/15" : ""}`}
      >
        <span className={value ? "text-ink" : "text-ink/40"}>{value || placeholder}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`h-5 w-5 shrink-0 text-maroon transition duration-200 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {/* hidden field so the form's required check still covers this dropdown */}
      <input
        tabIndex={-1}
        aria-hidden="true"
        required={required}
        name={name}
        value={value}
        onChange={() => {}}
        className="pointer-events-none absolute bottom-0 left-1/2 h-px w-px opacity-0"
      />

      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        className={`absolute inset-x-0 top-full z-30 mt-2 max-h-64 origin-top overflow-auto rounded-2xl border border-gold/40 bg-white p-1.5 shadow-[0_20px_40px_-12px_rgba(43,26,18,0.35)] transition duration-150 ${
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
        }`}
      >
        {options.map((o, i) => {
          const selected = o === value;
          return (
            <li
              key={o}
              id={`${id}-opt-${i}`}
              role="option"
              aria-selected={selected}
              onMouseEnter={() => setActive(i)}
              onClick={(e) => {
                // the dropdown sits inside a <label>: without this the click bubbles up,
                // the label "clicks" the toggle button again and the list re-opens
                e.preventDefault();
                e.stopPropagation();
                choose(i);
              }}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-[15px] transition-colors ${
                i === active ? "bg-forest/10 text-forest-dark" : "text-ink"
              } ${selected ? "font-semibold text-forest-dark" : ""}`}
            >
              {o}
              {selected && (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-forest" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="m5 12 5 5 9-10" />
                </svg>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function RegistrationForm() {
  const [form, setForm] = useState(initial);
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }

    const divider = "━━━━━━━━━━━━━━━━━━";
    const row = (label, value) => `▪️ *${label}:* ${value}`;
    const diet = clean(form.diet, 150) || "None";

    // WhatsApp formatting: *bold*, _italic_
    const lines = [
      `🍳 *ODISHA MASTER CHEF ${site.edition}*`,
      "*Participant Registration*",
      divider,
      "",
      "👤 *PERSONAL DETAILS*",
      row("Name", clean(form.name, 80)),
      row("Age", clean(form.age, 3)),
      row("Mobile", clean(form.phone, 18)),
      row("Email", clean(form.email, 120)),
      row("City", clean(form.city, 60)),
      row("Country", clean(form.country, 60) || "India"),
      "",
      "👨‍🍳 *CULINARY BACKGROUND*",
      row("Participant type", clean(form.type, 60)),
      row("College / hotel / organisation", clean(form.organisation, 100)),
      row("Cooking experience", clean(form.experience, 40)),
      row("Speciality cuisine", clean(form.cuisine, 40)),
      "",
      "🏆 *COMPETITION ENTRY*",
      row("Category", clean(form.category, 60)),
      row("Proposed dish", clean(form.dish, 100)),
      "▪️ *About the dish:*",
      `_${clean(form.description, 600)}_`,
      row("Dietary needs / allergies", diet),
      "",
      divider,
      "✅ I confirm the above details are accurate.",
      `📅 Audition: ${site.auditionDateFull}, ${site.auditionTime} · ${site.venue}, Bhubaneswar`,
    ];

    const url = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <Step no="01">Personal details</Step>
      <Field label="Full name" required>
        <input name="name" value={form.name} onChange={onChange} required maxLength={80} autoComplete="name" placeholder="Your full name" className={inputCls} />
      </Field>
      <Field label="Age" required>
        <input name="age" type="number" value={form.age} onChange={onChange} required min={16} max={100} placeholder="Your age" className={inputCls} />
      </Field>
      <Field label="Mobile number" required>
        <input name="phone" type="tel" value={form.phone} onChange={onChange} required pattern="[0-9+()\- ]{8,18}" maxLength={18} autoComplete="tel" placeholder="Your contact number" className={inputCls} />
      </Field>
      <Field label="Email address" required>
        <input name="email" type="email" value={form.email} onChange={onChange} required maxLength={120} autoComplete="email" placeholder="name@example.com" className={inputCls} />
      </Field>
      <Field label="City" required>
        <input name="city" value={form.city} onChange={onChange} required maxLength={60} autoComplete="address-level2" placeholder="City / town" className={inputCls} />
      </Field>
      <Field label="Country">
        <Select name="country" value={form.country} onChange={onChange} options={countries} placeholder="Select country" required={false} />
      </Field>
      <Step no="02">Culinary background</Step>
      <Field label="Participant type" required>
        <Select name="type" value={form.type} onChange={onChange} options={participantTypes} placeholder="Select one" />
      </Field>
      <Field label="College / hotel / organisation" required className="sm:col-span-2">
        <input name="organisation" value={form.organisation} onChange={onChange} required maxLength={100} placeholder="Institution or workplace" className={inputCls} />
      </Field>
      <Field label="Cooking experience" required>
        <Select name="experience" value={form.experience} onChange={onChange} options={experienceLevels} placeholder="Select experience" />
      </Field>
      <Field label="Speciality cuisine" required>
        <Select name="cuisine" value={form.cuisine} onChange={onChange} options={cuisines} placeholder="Choose cuisine" />
      </Field>
      <Step no="03">Competition entry</Step>
      <Field label="Competition category" required>
        <Select name="category" value={form.category} onChange={onChange} options={competitionCategories} placeholder="Select category" />
      </Field>
      <Field label="Proposed dish name" required>
        <input name="dish" value={form.dish} onChange={onChange} required maxLength={100} placeholder="Name of your signature dish" className={inputCls} />
      </Field>
      <Field label="Tell us about your dish" required className="sm:col-span-2">
        <textarea name="description" value={form.description} onChange={onChange} required maxLength={600} rows={4} placeholder="Main ingredients, cooking method and what makes your dish special..." className={`${inputCls} resize-y`} />
      </Field>
      <Field label="Allergies / dietary needs (optional)" className="sm:col-span-2">
        <input name="diet" value={form.diet} onChange={onChange} maxLength={150} placeholder="e.g. nut allergy, vegetarian" className={inputCls} />
      </Field>

      <label className="flex items-start gap-3 text-[13px] leading-relaxed text-ink/80 sm:col-span-2 sm:text-sm">
        <input type="checkbox" name="consent" checked={form.consent} onChange={onChange} required className="mt-0.5 h-5 w-5 shrink-0 accent-forest" />
        I confirm that the information provided is accurate and agree to be contacted by the competition organisers about my
        registration.
      </label>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="btn-shine inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-b from-forest-light to-forest-dark px-5 py-3.5 text-base font-bold whitespace-nowrap sm:w-auto sm:px-8 sm:text-lg text-white shadow-lg shadow-forest/30 ring-2 ring-gold-light/60 transition hover:-translate-y-0.5"
        >
          <WhatsappIcon className="h-5 w-5 sm:h-6 sm:w-6" /> Submit on WhatsApp
        </button>
        <p className="mt-3 text-center text-[13px] text-ink/60 sm:text-left sm:text-sm">
          Your details open in WhatsApp as a message to the organisers. Nothing is saved on this website.
        </p>
        {sent && (
          <p role="status" className="mt-4 rounded-xl border border-forest/20 bg-forest/5 px-4 py-3 text-sm font-medium text-forest-dark">
            WhatsApp has opened with your details. Please press <strong>Send</strong> there to complete your registration.
          </p>
        )}
      </div>
    </form>
  );
}
