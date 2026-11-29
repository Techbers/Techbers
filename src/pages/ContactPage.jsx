import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import emailjs from "@emailjs/browser";

export default function ContactPage() {
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", inquiry: "Business project", message: "" });
  const update = (event) => setValues({ ...values, [event.target.name]: event.target.value });
  const onSubmit = async (event) => {
    event.preventDefault();
    if (!values.name || !values.email || !values.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      setStatus("Please enter your name, a valid email and a project message.");
      return;
    }
    setSubmitting(true);
    setStatus("");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_qgme187";
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_rvou4rc";
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "9_GtpFVdH7N156TS1";

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name,
          from_email: values.email,
          reply_to: values.email,
          to_name: "Techbers",
          to_email: "techbers170@gmail.com",
          inquiry_type: values.inquiry,
          organization: "Not provided",
          service: values.inquiry,
          message: values.message,
          subject: `${values.inquiry} inquiry from ${values.name}`,
        },
        { publicKey }
      );
      setValues({ name: "", email: "", inquiry: "Business project", message: "" });
      setStatus("Thank you. Your inquiry has been sent successfully, and our team will review it shortly.");
    } catch (error) {
      const errorDetail = error?.text || error?.message || "Unknown EmailJS delivery error";
      console.error("Contact form delivery failed:", { status: error?.status, text: errorDetail, error });
      setStatus(`Email delivery failed: ${errorDetail} Please verify the EmailJS service and template settings.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <section className="inner-hero"><div className="site-shell inner-hero-grid"><div><p className="eyebrow">Contact Techbers</p><h1>Let&apos;s discuss what you want to build.</h1><p>Share a project, technical challenge or agency partnership opportunity.</p></div><div className="contact-aside"><p>Direct email</p><a href="mailto:techbers170@gmail.com">techbers170@gmail.com</a><p>Privacy</p><span>Your information is used only to respond to this inquiry.</span></div></div></section>
      <section className="section"><div className="site-shell inquiry-grid"><div><p className="eyebrow">Business inquiry</p><h2>Start a conversation</h2><p>For agency partnerships, choose the agency partnership option. For a direct software project, select business project.</p></div><form className="premium-form" onSubmit={onSubmit} noValidate><div className="form-row"><label>Name *<input name="name" value={values.name} onChange={update} required /></label><label>Business email *<input type="email" name="email" value={values.email} onChange={update} required /></label></div><label>Inquiry type<select name="inquiry" value={values.inquiry} onChange={update}><option>Business project</option><option>Agency partnership</option><option>Existing project support</option></select></label><label>Message *<textarea name="message" rows="7" value={values.message} onChange={update} required /></label><button className="button button-primary" type="submit" disabled={submitting}>{submitting ? "Sending..." : "Send Message"} <FiArrowRight /></button>{status && <p className="form-status" role="status">{status}</p>}</form></div></section>
    </main>
  );
}
