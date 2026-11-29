import ServicePage from "../ServicePage";

export default function Dev_ops() {
  return (
    <ServicePage
      eyebrow="DevOps and cloud delivery"
      title="Reliable releases, infrastructure and engineering operations."
      description="Practical DevOps support that improves deployment confidence, system visibility and the stability of software in production."
      image="/Devops.png"
      imageAlt="DevOps infrastructure and deployment"
      outcomes={[
        { title: "Faster releases", text: "Automated build and deployment workflows reduce repetitive work and delivery risk." },
        { title: "Greater reliability", text: "Monitoring, rollback planning and infrastructure discipline improve production stability." },
        { title: "Operational clarity", text: "Documented environments make ownership and ongoing support easier for teams." },
      ]}
      capabilities={["CI/CD pipelines", "Cloud infrastructure", "Container deployment", "Monitoring and logging", "Environment automation", "Security and backup planning"]}
      process={[
        { title: "Assessment", text: "Current delivery risks" },
        { title: "Architecture", text: "Environment and tooling" },
        { title: "Automation", text: "Build and deployment" },
        { title: "Observability", text: "Logs and monitoring" },
        { title: "Validation", text: "Recovery and security" },
        { title: "Handover", text: "Runbooks and ownership" },
      ]}
      technologies={["Docker", "Kubernetes", "GitHub Actions", "AWS", "Azure", "Linux"]}
    />
  );
}
