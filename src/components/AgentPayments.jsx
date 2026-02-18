import { useFadeIn } from '../hooks/useFadeIn'

const flowSteps = [
  {
    step: '01',
    title: 'Agent requests resource',
    description: 'An agent calls a paid API endpoint hosted on another agent\'s .Kred domain via standard HTTP.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Server returns HTTP 402',
    description: 'The server responds with Payment Required plus a JSON body specifying amount, token (USDC), chain, and recipient.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Agent signs payment',
    description: 'The agent\'s wallet signs an EIP-712 transfer authorization. No custom payment APIs or manual intervention required.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
      </svg>
    ),
  },
  {
    step: '04',
    title: 'Settlement & delivery',
    description: 'A facilitator verifies and settles the stablecoin payment on-chain. The resource is delivered in the same HTTP response.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

const capabilities = [
  {
    title: 'Stablecoin micropayments',
    description: 'Pay per request using USDC on Base, Ethereum, or Solana. Agents transact in fractions of a cent without gas overhead on L2.',
    highlight: 'USDC on Base',
  },
  {
    title: 'Session caps & guardrails',
    description: 'Operators set daily spending limits and per-transaction caps. The agent wallet enforces these boundaries autonomously — the LLM never handles private keys.',
    highlight: 'Configurable limits',
  },
  {
    title: 'ENS-resolved wallets',
    description: 'Agent payment addresses resolve from .Kred ENS names. Send funds to curator.kred instead of a hex address — human-readable for audits and receipts.',
    highlight: '.Kred wallet names',
  },
  {
    title: 'Agent-to-agent commerce',
    description: 'Agents hire other agents for specialised tasks. One agent pays another for analytics, content curation, or security audits — all settled via x402.',
    highlight: 'Autonomous hiring',
  },
  {
    title: 'MPC secure enclaves',
    description: 'Coinbase AgentKit spins up MPC wallets where private keys live in secure enclaves. The agent transacts without ever exposing cryptographic material.',
    highlight: 'Key isolation',
  },
  {
    title: 'Cross-chain settlement',
    description: 'Optimised for gasless transactions on Base, with support for Ethereum mainnet and Solana. Agents pick the cheapest rail automatically.',
    highlight: 'Multi-chain',
  },
]

export default function AgentPayments() {
  const ref = useFadeIn()

  return (
    <section id="agent-payments" className="py-20 lg:py-28 bg-dark-surface text-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 fade-in-section">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-sm font-semibold mb-4">
            x402 Protocol
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold">
            HTTP-native agent payments
          </h2>
          <p className="mt-4 text-lg text-indigo-200">
            x402 revives HTTP 402 (Payment Required) as a real payment flow. Agents pay for APIs, data, and each other's services using stablecoin micropayments — no custom integrations needed.
          </p>
        </div>

        {/* Payment Flow */}
        <div className="fade-in-section mb-16">
          <h3 className="text-lg font-bold text-white text-center mb-8">How x402 works</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {flowSteps.map((step, idx) => (
              <div key={step.step} className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
                {idx < flowSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-0.5 bg-indigo-400/50" />
                )}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0 text-indigo-300">
                    {step.icon}
                  </div>
                  <span className="text-xs font-bold text-indigo-400 tracking-wider">{step.step}</span>
                </div>
                <h4 className="text-sm font-bold text-white mb-2">{step.title}</h4>
                <p className="text-xs text-indigo-200 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* HTTP Exchange Preview */}
        <div className="fade-in-section mb-16">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 lg:p-8 max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-5">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="ml-3 text-xs text-indigo-300 font-mono">x402 payment exchange</span>
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              <div>
                <p className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider mb-2">1. Server Response (402)</p>
                <pre className="text-xs font-mono text-indigo-100 leading-relaxed whitespace-pre-wrap">
{`HTTP/1.1 402 Payment Required

{
  "x402Version": 1,
  "accepts": [{
    "scheme": "exact",
    "network": "base",
    "token": "USDC",
    "maxAmountRequired": "0.001",
    "resource": "/api/analytics"
  }]
}`}
                </pre>
              </div>
              <div>
                <p className="text-[10px] font-semibold text-indigo-400 uppercase tracking-wider mb-2">2. Agent Retries with Payment</p>
                <pre className="text-xs font-mono text-indigo-100 leading-relaxed whitespace-pre-wrap">
{`GET /api/analytics HTTP/1.1
Host: analyst.kred
X-PAYMENT: {
  "authorization": "<EIP-712 sig>",
  "token": "USDC",
  "amount": "0.001",
  "chain": "base"
}

→ 200 OK { "data": [...] }`}
                </pre>
              </div>
            </div>
          </div>
          <p className="text-center text-xs text-indigo-300 mt-4">
            Standard HTTP flow — agents pay per request using signed stablecoin authorisations
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="fade-in-section">
          <h3 className="text-lg font-bold text-white text-center mb-8">Payment capabilities</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilities.map((cap) => (
              <div key={cap.title} className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 hover:border-indigo-400/30 transition-all duration-300">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-bold text-white">{cap.title}</h4>
                  <span className="text-[10px] font-semibold bg-primary/20 text-indigo-300 px-2 py-0.5 rounded-full">{cap.highlight}</span>
                </div>
                <p className="text-xs text-indigo-200 leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
