import ServicePage from "../ServicePage";

export default function Mobile_App() {
  return (
    <ServicePage
      eyebrow="Mobile application development"
      title="Mobile products designed for useful, everyday experiences."
      description="We build accessible mobile applications around clear user journeys, reliable architecture and maintainable delivery."
      image="/Mobileapp.jpg"
      imageAlt="Mobile application interface"
      outcomes={[
        { title: "Better user adoption", text: "Focused workflows and intuitive interfaces help people complete tasks confidently." },
        { title: "Cross-platform efficiency", text: "Shared foundations reduce duplicated work while preserving a polished user experience." },
        { title: "Reliable operations", text: "Secure APIs, testing and release planning support dependable production use." },
      ]}
      capabilities={["iOS and Android planning", "Cross-platform applications", "Mobile product architecture", "API integration", "Authentication and security", "Testing and app delivery"]}
      process={[
        { title: "Discovery", text: "Users and key journeys" },
        { title: "Architecture", text: "Platform and data plan" },
        { title: "Prototyping", text: "Validated interface flows" },
        { title: "Development", text: "Iterative implementation" },
        { title: "Quality", text: "Device and release testing" },
        { title: "Launch", text: "Store and handover support" },
      ]}
      technologies={["React Native", "Flutter", "Node.js", "PostgreSQL", "Firebase", "Cloud services"]}
    />
  );
}
