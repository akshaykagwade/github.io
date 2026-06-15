const nodes = [
  { className: "node-a", title: "Risk Platform", text: "Financial instruments, valuation, reconciliation" },
  { className: "node-b", title: "Cloud Lab", text: "AWS benchmarking across PRE and POST upgrades" },
  { className: "node-core", title: "Java + Spring", text: "APIs, services, pipelines, distributed design" },
  { className: "node-c", title: "CI/CD", text: "Jenkins, Groovy, Docker, automated feedback" },
  { className: "node-d", title: "AI Enablement", text: "RAG over decades of product knowledge" }
];

const chips = ["PostgreSQL Migration", "ActiveMQ Messaging", "Near-Zero Reconciliation"];

export default function SystemVisual() {
  return (
    <div className="system-visual" aria-label="Backend system architecture visual">
      <div className="matrix-grid" aria-hidden="true"></div>
      <div className="orbit orbit-one" aria-hidden="true"></div>
      <div className="orbit orbit-two" aria-hidden="true"></div>
      <div className="pulse-dot dot-one" aria-hidden="true"></div>
      <div className="pulse-dot dot-two" aria-hidden="true"></div>
      <div className="pulse-dot dot-three" aria-hidden="true"></div>
      {["one", "two", "three", "four"].map((name) => (
        <div className={`signal signal-${name}`} aria-hidden="true" key={name}></div>
      ))}
      {nodes.map((node) => (
        <div className={`node ${node.className}`} key={node.title}>
          <b>{node.title}</b>
          <small>{node.text}</small>
        </div>
      ))}
      <div className="caption-strip">
        {chips.map((chip) => (
          <span className="chip" key={chip}>
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}
