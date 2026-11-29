import ServicePage from "../ServicePage";

export default function AI_Based() {
  return (
    <ServicePage
      eyebrow="AI-powered applications"
      title="Practical AI connected to real business workflows."
      description="Purposeful AI features built around useful data, clear controls and measurable operational outcomes rather than experimentation for its own sake."
      image="/ChatBoat.jpg"
      imageAlt="AI application interface"
      outcomes={[
        { title: "Useful automation", text: "AI supports repetitive work and decision-making without removing necessary human control." },
        { title: "Better information access", text: "Search, chat and recommendation experiences help people find the right information faster." },
        { title: "Responsible implementation", text: "Data boundaries, review points and maintainable integrations are considered from the start." },
      ]}
      capabilities={["AI chat and assistant experiences", "Document and knowledge search", "Recommendation systems", "Natural language processing", "Workflow automation", "AI integration and evaluation"]}
      process={[
        { title: "Use case", text: "Value and workflow" },
        { title: "Data review", text: "Sources and boundaries" },
        { title: "Prototype", text: "Fast validation" },
        { title: "Integration", text: "Product implementation" },
        { title: "Evaluation", text: "Quality and controls" },
        { title: "Operations", text: "Support and iteration" },
      ]}
      technologies={["Python", "OpenAI APIs", "Vector search", "Node.js", "PostgreSQL", "Cloud services"]}
    />
  );
}
