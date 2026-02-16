export default function SocialProof() {
  return (
    <section className="bg-surface py-6 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm text-text-secondary">
          <span className="font-medium">Built on</span>
          {['Ethereum', 'ERC-8004', 'ENS', 'Supabase', 'Lovable'].map((name) => (
            <div key={name} className="flex items-center gap-2">
              <span className="font-semibold text-text-primary">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
