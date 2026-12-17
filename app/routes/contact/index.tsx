import { useState, type ChangeEvent, type FormEvent } from "react";
import Reveal from "~/components/reveal";

const FORMSPREE_URL = "https://formspree.io/f/xnpvvzkl";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactForm = {
  name: string;
  email: string;
  subject: string;
  message: string;
};
type FormErrors = Partial<Record<keyof ContactForm, string>>;
type Status = "idle" | "sending" | "success" | "error";

const EMPTY_FORM: ContactForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const FIELDS = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
] as const;

function validate(data: ContactForm): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Please fill in your name";
  if (!data.email.trim()) errors.email = "Please fill in your email";
  else if (!EMAIL_REGEX.test(data.email))
    errors.email = "That email doesn\u2019t look valid";
  if (!data.subject.trim()) errors.subject = "Please fill in a subject";
  if (!data.message.trim()) errors.message = "Please write a message";
  return errors;
}

const inputClass =
  "mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-950/50 px-4 py-2.5 text-zinc-100 " +
  "placeholder:text-zinc-500 transition focus:border-indigo-400 focus:outline-none " +
  "focus:ring-2 focus:ring-indigo-400/40 aria-[invalid=true]:border-red-400";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [formData, setFormData] = useState<ContactForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // clear that field's error as soon as the user edits it
    if (errors[name as keyof ContactForm]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const found = validate(formData);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
        setFormData(EMPTY_FORM);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <Reveal className="mx-auto mt-12 max-w-3xl rounded-3xl border border-zinc-800 bg-zinc-900 px-6 py-10 sm:px-10">
      <h1 className="mb-2 text-center text-3xl font-bold tracking-tight text-zinc-50">
        <span aria-hidden="true">📩</span> Contact me
      </h1>
      <p className="mb-8 text-center text-zinc-400">
        Have a project or question? Send me a message.
      </p>

      <form
        action={FORMSPREE_URL}
        method="post"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6"
      >
        {FIELDS.map(({ name, label, type, autoComplete }) => (
          <div key={name}>
            <label
              htmlFor={name}
              className="block text-sm font-medium text-zinc-300"
            >
              {label}
            </label>
            <input
              id={name}
              name={name}
              type={type}
              autoComplete={autoComplete}
              value={formData[name]}
              onChange={handleChange}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `${name}-error` : undefined}
              className={inputClass}
            />
            {errors[name] && (
              <p id={`${name}-error`} className="mt-1 text-sm text-red-400">
                {errors[name]}
              </p>
            )}
          </div>
        ))}

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-zinc-300"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={inputClass}
          />
          {errors.message && (
            <p id="message-error" className="mt-1 text-sm text-red-400">
              {errors.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full rounded-lg bg-indigo-400 py-2.5 font-semibold text-zinc-950 transition duration-200
                     hover:bg-indigo-300 motion-safe:hover:-translate-y-0.5
                     disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0
                     focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>

        {status === "success" && (
          <p
            role="status"
            className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-center text-emerald-300"
          >
            Thanks! Your message was sent.
          </p>
        )}
        {status === "error" && (
          <p
            role="alert"
            className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-center text-red-300"
          >
            Something went wrong. Please try again.
          </p>
        )}
      </form>
    </Reveal>
  );
}
