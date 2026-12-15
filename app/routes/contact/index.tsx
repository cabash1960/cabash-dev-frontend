import { useState } from "react";
import type { Route } from "./+types";
import { Form } from "react-router";

// export async function action({ request }: Route.ActionArgs) {
//   const formData = await request.formData();
//   const name = formData.get("name") as string;
//   const email = formData.get("email") as string;
//   const subject = formData.get("subject") as string;
//   const message = formData.get("message") as string;
//
//   const errors: Record<string, string> = {};
//
//   if (!name) errors.name = "Name is required";
//   if (!email) {
//     errors.email = "Email is required";
//   } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//     errors.email = "invalid email format";
//   }
//   if (!subject) errors.subject = "Subject is required";
//   if (!message) errors.message = "Message is required";
//
//   if (Object.keys(errors).length > 0) {
//     return { errors };
//   }
//   const data = {
//     name,
//     email,
//     subject,
//     message,
//   };
//
//   return { message: "Form submitted succesfully ", data };
// }
interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
type FormError = Partial<Record<keyof FormData, string>>;
export default function Contact({ actionData }: Route.ComponentProps) {
  // const errors = actionData?.errors;
  const [status, setstatus] = useState("");
  const [formData, setformData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormError>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validate(data: FormData) {
    const error: FormError = {};
    if (!data.email) error.email = "please fill in an email";
    else if (!EMAIL_REGEX.test(data.email)) error.email = "invalid email";

    if (!data.name) error.name = "please fill in a name";
    if (!data.subject) error.subject = "please fill in a subject";
    if (!data.message) error.message = "please fill in a message";
    return error;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const error = validate(formData);
    setErrors(error);
    if (Object.keys(errors).length > 0) return;

    try {
      setstatus("sending");
      const res = await fetch("https://formspree.io/f/xnpvvzkl", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setstatus("success");
        setformData({ name: "", email: "", subject: "", message: "" });
      } else {
        setstatus("error");
      }
    } catch {
      setstatus("error");
    }
  }
  return (
    <div className="max-w-3xl mx-auto mt-12 px-6 py-8 bg-gray-900">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">
        📩Contact me
      </h2>
      {/*{actionData?.message ? (
        <p className="mb-6 bg-green-700 p-4 text-green-100 text-center rounded-lg border border-green-500 shadow-md">
          {actionData.message}
        </p>
      ) : null}*/}
      <form
        action="https://formspree.io/f/xnpvvzkl"
        method="post"
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-300"
          >
            Full Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            value={formData.name}
            onChange={(e) => setformData({ ...formData, name: e.target.value })}
            className="w-full mt-1 px-4 py-2 border border-gray-800 text-gray-100"
          />
          {errors?.name && (
            <p className="text-red-400 text-sm mt-1">{errors.name}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-300"
          >
            Email
          </label>
          <input
            type="text"
            name="email"
            id="email"
            value={formData.email}
            onChange={(e) =>
              setformData({ ...formData, email: e.target.value })
            }
            className="w-full mt-1 px-4 py-2 border border-gray-800 text-gray-100"
          />
          {errors?.email && (
            <p className="text-red-400 text-sm mt-1">{errors.email}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="subject"
            className="block text-sm font-medium text-gray-300"
          >
            Subject
          </label>
          <input
            type="text"
            name="subject"
            id="subject"
            value={formData.subject}
            onChange={(e) =>
              setformData({ ...formData, subject: e.target.value })
            }
            className="w-full mt-1 px-4 py-2 border border-gray-800 text-gray-100"
          />
          {errors?.subject && (
            <p className="text-red-400 text-sm mt-1">{errors.subject}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-gray-300"
          >
            Message
          </label>
          <textarea
            name="message"
            id="message"
            value={formData.message}
            onChange={(e) =>
              setformData({ ...formData, message: e.target.value })
            }
            className="w-full mt-1 px-4 py-2 border border-gray-800 text-gray-100"
          />
          {errors?.message && (
            <p className="text-red-400 text-sm mt-1">{errors.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full bg-blue-600 text-white py-2 rounded-lg cursor-pointer hover:bg-blue-700"
        >
          Send Message
        </button>
        {status === "success" && <p>Thanks! Your message was sent.</p>}
        {status === "error" && <p>Something went wrong. Please try again.</p>}
      </form>
    </div>
  );
}
