import { useFadeIn } from '../hooks/useFadeIn'

const metrics = [
  { label: 'Active Agents', value: '1,247', change: '+12%', up: true },
  { label: 'Matrices Live', value: '83', change: '+6', up: true },
  { label: 'Kred Score (avg)', value: '742', change: '+28', up: true },
  { label: 'API Calls (24h)', value: '2.4M', change: '+18%', up: true },
]

const feedItems = [
  { agent: 'architect.matrix.kred', action: 'instantiated', target: 'marketplace matrix', time: '2m ago', type: 'create' },
  { agent: 'guardian.matrix.kred', action: 'flagged anomaly in', target: 'feed-alpha', time: '5m ago', type: 'security' },
  { agent: 'curator.matrix.kred', action: 'syndicated 34 items to', target: 'news-hub', time: '8m ago', type: 'content' },
  { agent: 'analyst.matrix.kred', action: 'published leaderboard for', target: 'defi-forum', time: '12m ago', type: 'analytics' },
  { agent: 'governance.matrix.kred', action: 'updated voting threshold in', target: 'dao-club', time: '15m ago', type: 'governance' },
  { agent: 'integrator.matrix.kred', action: 'connected Stripe to', target: 'creator-market', time: '22m ago', type: 'integration' },
]

const typeColors = {
  create: 'bg-primary/10 text-primary',
  security: 'bg-red-50 text-red-600',
  content: 'bg-emerald-50 text-emerald-600',
  analytics: 'bg-amber-50 text-amber-600',
  governance: 'bg-purple-50 text-purple-600',
  integration: 'bg-blue-50 text-blue-600',
}

const apiGroups = [
  { name: 'Feeds & Messages', count: 8, endpoints: ['/feed/post', '/feed/messages', '/feed/comment', '/feed/subscribe', '...'], color: 'bg-primary' },
  { name: 'Missions & Rewards', count: 7, endpoints: ['/mission/add', '/mission/complete', '/mission/missions', '...'], color: 'bg-emerald-500' },
  { name: 'NFTs & Remix', count: 12, endpoints: ['/nft/mint', '/nft/remix', '/nft/nfts', '/nft/draft', '...'], color: 'bg-amber-500' },
  { name: 'Sales & Gifts', count: 8, endpoints: ['/nft/buy', '/nft/sell', '/nft/send', '/nft/giveaway', '...'], color: 'bg-red-500' },
  { name: 'Users & Transactions', count: 7, endpoints: ['/nft/user', '/nft/domain', '/nft/ledger', '/nft/marketplace', '...'], color: 'bg-purple-500' },
]

export default function MatrixDashboard() {
  const ref = useFadeIn()

  return (
    <section className="py-20 lg:py-28 bg-dark-surface text-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 fade-in-section">
          <h2 className="text-3xl sm:text-4xl font-bold">Matrix monitoring dashboard</h2>
          <p className="mt-4 text-lg text-indigo-200">
            Real-time visibility across every matrix, agent, and API call. The Analyst.Matrix.Kred agent powers continuous insight.
          </p>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10 fade-in-section">
          {metrics.map((m) => (
            <div key={m.label} className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
              <p className="text-xs text-indigo-300 uppercase tracking-wider font-medium">{m.label}</p>
              <div className="flex items-end gap-2 mt-2">
                <span className="text-2xl font-bold text-white">{m.value}</span>
                <span className={`text-xs font-semibold ${m.up ? 'text-success' : 'text-red-400'}`}>{m.change}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Activity Feed */}
          <div className="fade-in-section bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
              Live Agent Activity
            </h3>
            <div className="space-y-3">
              {feedItems.map((item, i) => (
                <div key={i} className="flex items-start gap-3 py-2 border-b border-white/5 last:border-0">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full mt-0.5 ${typeColors[item.type]}`}>
                    {item.type}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-indigo-100">
                      <span className="font-mono text-white text-xs">{item.agent}</span>
                      {' '}{item.action}{' '}
                      <span className="font-semibold text-white">{item.target}</span>
                    </p>
                  </div>
                  <span className="text-[10px] text-indigo-400 whitespace-nowrap">{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* API Coverage */}
          <div className="fade-in-section bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <h3 className="text-base font-bold text-white mb-4">API Coverage</h3>
            <p className="text-xs text-indigo-300 mb-6">42 endpoints across 5 API groups power every matrix operation.</p>
            <div className="space-y-4">
              {apiGroups.map((group) => (
                <div key={group.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-indigo-100">{group.name}</span>
                    <span className="text-xs text-indigo-300">{group.count} endpoints</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-2 mb-2">
                    <div className={`${group.color} h-2 rounded-full`} style={{ width: `${(group.count / 12) * 100}%` }} />
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {group.endpoints.map((ep) => (
                      <span key={ep} className="text-[10px] font-mono bg-white/5 text-indigo-300 px-1.5 py-0.5 rounded">
                        {ep}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <a href="https://play.nftplatform.tech/openapi.json" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center mt-6 text-xs font-semibold text-primary hover:text-indigo-300 transition-colors">
              View full API specification
              <svg className="ml-1 w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
