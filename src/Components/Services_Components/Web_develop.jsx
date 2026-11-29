import ServicePage from "../ServicePage";

export default function Web_develop() {
  return (
    <ServicePage
      eyebrow="Custom web development"
      title="Web platforms engineered for real business workflows."
      description="Responsive, maintainable websites and web applications built around performance, usability and the way your team actually works."
      image="/Nike web.jpeg"
      imageAlt="Professional web commerce interface"
      outcomes={[
        { title: "Faster customer journeys", text: "Clear navigation and conversion-led experiences help visitors understand and act." },
        { title: "Maintainable code", text: "Structured implementation makes future changes easier to plan and deliver." },
        { title: "Production readiness", text: "Responsive QA, accessibility and deployment considerations are built into delivery." },
      ]}
      capabilities={[
        "Responsive website development",
        "Custom web applications",
        "E-commerce experiences",
        "CMS and content workflows",
        "API and third-party integrations",
        "Performance and accessibility",
      ]}
      process={[
        { title: "Discovery", text: "Goals and user journeys" },
        { title: "Planning", text: "Architecture and scope" },
        { title: "Design", text: "Responsive interfaces" },
        { title: "Development", text: "Structured implementation" },
        { title: "Quality", text: "Testing and refinement" },
        { title: "Launch", text: "Deployment and handover" },
      ]}
      technologies={["React", "Node.js", "Tailwind CSS", "PostgreSQL", "Cloud deployment", "REST APIs"]}
    />
  );
}
