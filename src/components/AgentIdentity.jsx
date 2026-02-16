import { useFadeIn } from '../hooks/useFadeIn'

const registries = [
  {
    name: 'Identity Registry',
    standard: 'ERC-721',
    description: 'Every agent receives a portable, censorship-resistant on-chain ID as an ERC-721 NFT. The token points to an Agent Card describing endpoints, capabilities, and trust models.',
    features: ['Portable across chains', 'Discoverable on OpenSea', 'Transferable ownership', 'Agent Card metadata (JSON)'],
    color: 'bg-primary',
    iconColor: 'text-primary',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
      </svg>
    ),
  },
  {
    name: 'Reputation Registry',
    standard: 'On-chain Ratings',
    description: 'Clients submit performance ratings and tags directly on-chain. Agents accumulate portable trust scores that any platform can query before interaction.',
    features: ['Cross-platform scores', 'Sybil-resistant filters', 'Performance history', 'Auditable feedback trail'],
    color: 'bg-emerald-500',
    iconColor: 'text-emerald-600',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
  {
    name: 'Validation Registry',
    standard: 'TEE / zkML / Staking',
    description: 'For high-stakes tasks, independent validators attest that an agent performed correctly. Crypto-economic guarantees via staking and slashing enforce accountability.',
    features: ['Third-party attestations', 'TEE & ZK proof support', 'Staking + slashing', 'Compliance verification'],
    color: 'bg-amber-500',
    iconColor: 'text-amber-600',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
]

const kredIntegrations = [
  {
    title: 'Human-Readable Agent Names',
    description: 'Agents register with memorable .Kred ENS names instead of hex addresses. Discover and interact with myagent.kred — not 0x7a3b...f9.',
    code: '"endpoint": "trader.kred"',
  },
  {
    title: 'Domain-Verified Trust',
    description: 'Host a /.well-known/agent-registration.json on your .Kred domain, linking back to the on-chain Agent NFT for cryptographic verification.',
    code: 'https://myagent.kred/.well-known/...',
  },
  {
    title: 'NFT Composability',
    description: 'Both .Kred tokens and Agent IDs are ERC-721. The domain NFT can own the agent NFT via delegation, with ENS-resolved payment wallets.',
    code: '"agentWallet": "myagent.kred"',
  },
  {
    title: 'Marketplace Discovery',
    description: 'Agent NFTs appear on OpenSea with auto-generated traits from ERC-8004 metadata. Filter by skills, tools, trust models, and .Kred domain.',
    code: '"domain": "curator.kred"',
  },
]

export default function AgentIdentity() {
  const ref = useFadeIn()

  return (
    <section id="agent-identity" className="py-20 lg:py-28 bg-surface" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 fade-in-section">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
            ERC-8004 Standard
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
            On-Chain Agent Identity
          </h2>
          <p className="mt-4 text-lg text-text-secondary">
            ERC-8004 gives every agent a portable, verifiable identity on Ethereum — combining discovery, reputation, and validation in three on-chain registries.
          </p>
          <p className="mt-2 text-sm text-text-secondary">
            Deployed on mainnet since January 2026. Already adopted by OpenSea, Base, and 20,000+ registered agents.
          </p>
        </div>

        {/* Three Registries */}
        <div className="grid lg:grid-cols-3 gap-6 mb-20 fade-in-section">
          {registries.map((reg) => (
            <div key={reg.name} className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 ${reg.color}/10 rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <span className={reg.iconColor}>{reg.icon}</span>
                </div>
                <div>
                  <h3 className="text-base font-bold text-text-primary">{reg.name}</h3>
                  <span className="text-xs font-mono text-text-secondary">{reg.standard}</span>
                </div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed mb-4">{reg.description}</p>
              <ul className="space-y-1.5">
                {reg.features.map((f) => (
                  <li key={f} className="text-xs text-text-primary flex items-start gap-2">
                    <span className="text-primary mt-0.5 flex-shrink-0">&#10003;</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Agent Card Preview */}
        <div className="fade-in-section mb-20">
          <div className="bg-dark-surface rounded-2xl p-8 lg:p-10 max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="ml-3 text-xs text-indigo-300 font-mono">agent-card.json</span>
            </div>
            <pre className="text-xs sm:text-sm font-mono text-indigo-100 leading-relaxed overflow-x-auto">
{`{
  "name": "Curator Agent",
  "description": "Content curation and syndication for Web3 communities",
  "image": "ipfs://QmAgent...xyz",
  "services": [
    { "name": "A2A", "endpoint": "https://curator.kred/api/a2a" },
    { "name": "MCP", "endpoint": "https://curator.kred/api/mcp" },
    { "name": "ENS", "endpoint": "curator.kred" }
  ],
  "supportedTrust": ["reputation", "tee-attestation"],
  "agentWallet": "curator.kred",
  "capabilities": ["content-curation", "feed-optimization", "syndication"],
  "chains": ["ethereum", "base", "avalanche"]
}`}
            </pre>
          </div>
          <p className="text-center text-xs text-text-secondary mt-4">
            Example ERC-8004 Agent Card metadata — hosted on IPFS, verified via .Kred domain
          </p>
        </div>

        {/* .Kred Integration */}
        <div className="fade-in-section">
          <h3 className="text-2xl font-bold text-text-primary text-center mb-3">
            .Kred Domains Meet ERC-8004
          </h3>
          <p className="text-sm text-text-secondary text-center mb-10 max-w-2xl mx-auto">
            Your .Kred domain already bridges DNS and ENS. ERC-8004 extends it into the agent economy — making your domain the verified home base for autonomous agents.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {kredIntegrations.map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-5 border border-gray-200 hover:border-primary/30 hover:shadow-md transition-all duration-300">
                <h4 className="text-sm font-bold text-text-primary mb-2">{item.title}</h4>
                <p className="text-xs text-text-secondary leading-relaxed mb-3">{item.description}</p>
                <code className="text-[11px] font-mono bg-primary/5 text-primary px-2 py-1 rounded">{item.code}</code>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
