import { useState } from "react";
import { FiArrowRight, FiCheck, FiChevronDown } from "react-icons/fi";
import emailjs from "@emailjs/browser";

const models = [
  ["White-label development", "We build in the background while your agency remains the visible client partner."],
  ["Project-based development", "A defined technical scope, estimate and delivery plan for individual initiatives."],
  ["Ongoing engineering support", "A reliable technical capacity for retainer work, iterations and continued improvements."],
];

const faqs = [
  ["Can you work under our agency brand?", "Yes. White-label engagement terms can be established around your brand and client-facing boundaries."],
  ["Can you communicate directly with our clients?", "That is configurable. We can communicate only with your team or participate directly when the agency approves."],
  ["How do you handle confidentiality?", "Mutual NDA arrangements, access controls and written communication boundaries can be established before work begins."],
  ["Can we start with one project?", "Yes. A single project is an appropriate way to establish scope, communication and delivery expectations."],
  ["What technologies do you support?", "The stack is selected to fit the product and team context, including React, Node.js, Python, databases and cloud services."],
  ["How do you estimate project costs?", "Estimates are based on documented requirements, technical complexity, integrations and the agreed delivery model."],
  ["Can you provide ongoing development support?", "Yes. Ongoing support can cover maintenance, feature delivery, QA, integrations and technical improvements."],
];

export default function AgencyPage() {
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", agency: "", website: "", type: "", services: "", description: "", timeline: "", model: "" });
  const update = (event) => setValues({ ...values, [event.target.name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email);
    if (!values.name || !values.email || !values.agency || !values.description || !values.timeline || !values.model || !emailValid) {
      setStatus("Please complete the required fields with a valid business email.");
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
          subject: `Agency partnership inquiry from ${values.agency}`,
          agency_name: values.agency,
          organization: values.agency,
          agency_website: values.website,
          agency_type: values.type,
          services_required: values.services,
          service: values.services || "Agency partnership",
          project_description: values.description,
          expected_timeline: values.timeline,
          collaboration_model: values.model,
          message: values.description,
        },
        { publicKey }
      );
      setValues({ name: "", email: "", agency: "", website: "", type: "", services: "", description: "", timeline: "", model: "" });
      setStatus("Thank you. Your partnership inquiry has been submitted successfully. Our team will review the details and respond shortly.");
    } catch (error) {
      const errorDetail = error?.text || error?.message || "Unknown EmailJS delivery error";
      console.error("Agency inquiry delivery failed:", { status: error?.status, text: errorDetail, error });
      setStatus(`Email delivery failed: ${errorDetail} Please verify the EmailJS service and template settings.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <section className="inner-hero agency-hero"><div className="site-shell inner-hero-grid"><div><p className="eyebrow">White-label technology partner</p><h1>Your Clients. Your Brand. <span>Our Engineering.</span></h1><p>Deliver more ambitious digital projects with a reliable development partner working alongside your agency.</p><a className="button button-primary" href="#partnership-inquiry">Discuss a Partnership <FiArrowRight /></a></div><div className="partner-panel"><div className="partner-row"><b>Agency</b><span>Client relationship</span></div><div className="partner-flow"><i /> <i /> <i /></div><div className="partner-row"><b>Techbers</b><span>Engineering delivery</span></div></div></div></section>

      <section className="section"><div className="site-shell split-section"><div><p className="eyebrow">The challenge</p><h2>Agency growth should not be limited by delivery capacity</h2></div><div className="challenge-grid">{["Limited in-house engineering capacity","Complex projects outside existing expertise","Difficulty managing technical delivery","High costs of maintaining large teams","Unpredictable project workloads"].map((item) => <p key={item}><FiCheck /> {item}</p>)}</div></div></section>

      <section className="section section-tint"><div className="site-shell"><div className="section-heading"><p className="eyebrow">Our solution</p><h2>Technical delivery that extends your agency</h2></div><div className="model-grid">{models.map(([title, text], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="section"><div className="site-shell split-section"><div><p className="eyebrow">Confidentiality and client protection</p><h2>Clear boundaries protect every relationship</h2></div><div className="check-grid">{["Mutual NDA arrangements","Written client communication boundaries","Non-solicitation arrangements where agreed","Clear intellectual property ownership","Secure project access","Documented handover"].map((item) => <p key={item}><FiCheck /> {item}</p>)}</div></div></section>

      <section className="section section-dark"><div className="site-shell"><div className="section-heading light"><p className="eyebrow">Development capabilities</p><h2>Product engineering across the stack</h2></div><div className="capability-grid">{["Web applications","SaaS platforms","API development","AI features","E-commerce","Business automation","Mobile applications","DevOps and deployment"].map((item) => <p key={item}>{item}</p>)}</div></div></section>

      <section className="section"><div className="site-shell"><div className="section-heading"><p className="eyebrow">How we collaborate</p><h2>Visible decisions. Structured delivery.</h2></div><div className="process-grid">{["Discovery","Estimation","Development","Communication","Testing","Handover"].map((title, i) => <article key={title}><span>{i + 1}</span><h3>{title}</h3></article>)}</div></div></section>

      <section className="section section-tint"><div className="site-shell faq-grid"><div><p className="eyebrow">FAQ</p><h2>Questions agencies commonly ask</h2></div><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<FiChevronDown /></summary><p>{answer}</p></details>)}</div></div></section>

      <section className="section" id="partnership-inquiry"><div className="site-shell inquiry-grid"><div><p className="eyebrow">Partnership inquiry</p><h2>Tell us what you need to deliver</h2><p>Share the basics of your agency and upcoming project needs. This form prepares an inquiry in your email application.</p></div><form className="premium-form" onSubmit={submit} noValidate>
        <div className="form-row"><label>Name *<input name="name" value={values.name} onChange={update} required /></label><label>Business email *<input type="email" name="email" value={values.email} onChange={update} required /></label></div>
        <div className="form-row"><label>Agency name *<input name="agency" value={values.agency} onChange={update} required /></label><label>Agency website<input name="website" value={values.website} onChange={update} /></label></div>
        <div className="form-row"><label>Agency type<select name="type" value={values.type} onChange={update}><option value="">Select type</option><option>Digital Agency</option><option>Marketing Agency</option><option>Creative Studio</option><option>SaaS Consultancy</option><option>Other</option></select></label><label>Services required<input name="services" value={values.services} onChange={update} /></label></div>
        <label>Project description *<textarea name="description" rows="5" value={values.description} onChange={update} required /></label>
        <div className="form-row"><label>Expected timeline *<input name="timeline" value={values.timeline} onChange={update} required /></label><label>Preferred collaboration model *<select name="model" value={values.model} onChange={update} required><option value="">Select model</option><option>White-label development</option><option>Project-based development</option><option>Ongoing engineering support</option></select></label></div>
        <button className="button button-primary" type="submit" disabled={submitting}>{submitting ? "Sending..." : "Send Partnership Inquiry"} <FiArrowRight /></button>{status && <p className="form-status" role="status">{status}</p>}
      </form></div></section>
    </main>
  );
}
