import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import "./Contact.css";
import type { ContactFormData } from "../types";

const initialForm: ContactFormData = {
  name: "",
  email: "",
  message: "",
};

function Contact() {
  const [form, setForm] = useState<ContactFormData>(initialForm);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSubmitted(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form data:", form);
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <section className="contact" id="contact">
      <h2 className="section-title">Contact</h2>
      <p className="contact-intro">
        Have a project, an opportunity, or just want to say hi? Send me a
        message.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Message
          <textarea
            name="message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit" className="btn btn-primary">
          Send Message
        </button>

        {submitted && (
          <p className="form-success">Thanks! Your message was received.</p>
        )}
      </form>
    </section>
  );
}

export default Contact;