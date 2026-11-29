import ServicePage from "../ServicePage";

export default function Block_chain() {
  return (
    <ServicePage
      eyebrow="Blockchain solutions"
      title="Blockchain where it adds verifiable technical value."
      description="We assess, design and implement blockchain-enabled features only when the technology fits the workflow, participants and trust requirements."
      image="/Blockchain_Interoperability.jpeg"
      imageAlt="Blockchain systems integration"
      outcomes={[
        { title: "Verified records", text: "Transparent, traceable workflows support environments that need shared system records." },
        { title: "Appropriate architecture", text: "We consider whether a blockchain, traditional database or hybrid approach is genuinely suitable." },
        { title: "Secure integration", text: "Wallet, API and application boundaries are designed with access and operational controls." },
      ]}
      capabilities={["Blockchain discovery", "Smart contract development", "Wallet integrations", "Transaction workflows", "Platform and API integration", "Security review"]}
      process={[
        { title: "Discovery", text: "Trust and workflow needs" },
        { title: "Assessment", text: "Fit and feasibility" },
        { title: "Architecture", text: "On-chain and off-chain design" },
        { title: "Development", text: "Contract and application" },
        { title: "Validation", text: "Testing and security" },
        { title: "Handover", text: "Operations and support" },
      ]}
      technologies={["Ethereum", "Smart contracts", "Node.js", "React", "Web3 APIs", "Cloud services"]}
    />
  );
}
