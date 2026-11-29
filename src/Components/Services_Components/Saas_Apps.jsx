import ServicePage from "../ServicePage";

export default function Saas_Apps() {
  return (
    <ServicePage
      eyebrow="SaaS application development"
      title="Scalable SaaS platforms built for recurring product growth."
      description="Secure, maintainable SaaS products with the workflows, dashboards and integrations required to serve customers at scale."
      image="/saas-icon.webp"
      imageAlt="SaaS product platform"
      outcomes={[
        { title: "Faster product iteration", text: "A modular architecture helps your team ship improvements without destabilizing the core product." },
        { title: "Clear customer workflows", text: "Role-aware experiences keep complex products understandable and practical." },
        { title: "Operational confidence", text: "Authentication, permissions and observability are planned for real-world use." },
      ]}
      capabilities={["Multi-tenant architecture", "Customer dashboards", "Subscription workflows", "Role-based access", "Payments and integrations", "Analytics and reporting"]}
      process={[
        { title: "Product discovery", text: "Customers and priorities" },
        { title: "System design", text: "Architecture and scale" },
        { title: "Core workflows", text: "User and admin journeys" },
        { title: "Development", text: "Incremental delivery" },
        { title: "Validation", text: "Security and quality review" },
        { title: "Release", text: "Deployment and support" },
      ]}
      technologies={["React", "Node.js", "Python", "PostgreSQL", "Stripe", "Cloud infrastructure"]}
    />
  );
}
