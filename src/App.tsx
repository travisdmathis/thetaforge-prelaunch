import { useState, useEffect } from 'react'

// Logo component matching the app exactly
function Logo({ size = 'lg' }: { size?: 'sm' | 'md' | 'lg' }) {
  const config = {
    sm: { container: 'w-7 h-7', flame: 'w-5 h-4', theta: 'text-base', text: 'text-lg' },
    md: { container: 'w-9 h-9', flame: 'w-6 h-5', theta: 'text-xl', text: 'text-xl' },
    lg: { container: 'w-14 h-14', flame: 'w-9 h-7', theta: 'text-3xl', text: 'text-3xl' },
  }[size]

  return (
    <div className="flex items-center gap-3">
      <div className={`relative ${config.container}`}>
        {size === 'lg' && (
          <div className="absolute inset-0 bg-gradient-to-t from-orange-500/30 to-amber-400/40 rounded-xl blur-xl" />
        )}
        <div 
          className={`absolute inset-0 bg-gradient-to-b from-slate-600 to-slate-800 ${size === 'sm' ? 'rounded-md' : 'rounded-lg'}`}
          style={{ clipPath: 'polygon(10% 60%, 0% 100%, 100% 100%, 90% 60%, 75% 60%, 70% 40%, 30% 40%, 25% 60%)' }} 
        />
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 bg-gradient-to-t from-orange-600 via-amber-500 to-amber-400 rounded-t-full opacity-90 ${config.flame} ${size === 'sm' ? 'blur-[1px]' : 'blur-[2px]'}`} />
        {size === 'lg' && (
          <div className="absolute top-1 left-1/2 -translate-x-1/2 w-6 h-5 bg-gradient-to-t from-orange-500 via-amber-400 to-amber-300 rounded-t-full opacity-90" />
        )}
        <div 
          className={`absolute left-1/2 -translate-x-1/2 font-black text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] ${config.theta} ${size === 'lg' ? 'top-1' : 'top-0.5'}`}
          style={{ textShadow: '0 0 10px rgba(255,255,255,0.6), 0 2px 4px rgba(0,0,0,0.5)' }}
        >
          θ
        </div>
        <div className="absolute -top-0.5 left-2 w-1 h-1 bg-yellow-300 rounded-full animate-pulse" />
        <div className="absolute -top-1 right-2.5 w-0.5 h-0.5 bg-amber-400 rounded-full animate-ping" />
        {size === 'lg' && (
          <div className="absolute top-0 left-5 w-1 h-1 bg-orange-300 rounded-full animate-pulse" style={{ animationDelay: '150ms' }} />
        )}
      </div>
      <span className={`font-bold gradient-text ${config.text}`}>ThetaForge</span>
    </div>
  )
}

// Ticker logo component
function TickerLogo({ ticker, size = 'md' }: { ticker: string; size?: 'sm' | 'md' }) {
  const [error, setError] = useState(false)
  const sizeClass = size === 'sm' ? 'w-5 h-5' : 'w-8 h-8'
  
  if (error) {
    return (
      <div className={`${sizeClass} rounded-full bg-slate-700 flex items-center justify-center`}>
        <span className="text-[8px] font-bold text-slate-400">{ticker.slice(0, 2)}</span>
      </div>
    )
  }
  
  return (
    <img 
      src={`https://img.logo.dev/ticker/${ticker}?token=pk_R2xrp0c-QA2kJa5ScRC5Ow`}
      alt={ticker}
      className={`${sizeClass} rounded-full bg-white object-contain p-0.5`}
      onError={() => setError(true)}
    />
  )
}


function App() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    
    try {
      const response = await fetch('https://formspree.io/f/xkognbor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      
      if (response.ok) {
        setStatus('success')
        setMessage("You're in! We'll notify you the moment we launch.")
        setEmail('')
      } else {
        throw new Error('Failed')
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-accent-600/8 rounded-full blur-[180px]" />
        <div className="absolute bottom-40 right-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[150px]" />
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Logo size="md" />
          <a href="https://x.com/ThetaForgeCo" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 px-6 pt-8 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-500/10 border border-accent-500/20 rounded-full mb-6">
              <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-accent-400">Early Access Coming January 2026</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1]">
              Forge Your Options
              <br />
              <span className="gradient-text">Income Empire</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed">
              The command center for premium sellers. Track positions with real-time pricing, 
              get AI-powered insights, and find your next high-probability trade.
            </p>

            {/* Email signup */}
            <form onSubmit={handleSubmit} className="max-w-lg mx-auto mb-6">
              <div className="animated-border p-[2px] rounded-xl">
                <div className="flex bg-slate-900 rounded-xl overflow-hidden">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email for early access"
                    className="flex-1 px-5 py-4 bg-transparent text-white placeholder-slate-500 outline-none text-base sm:text-lg"
                    required
                  />
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="px-6 sm:px-8 py-4 bg-gradient-to-r from-accent-600 to-accent-500 text-white font-semibold hover:from-accent-500 hover:to-accent-400 transition-all disabled:opacity-50 whitespace-nowrap"
                  >
                    {status === 'loading' ? (
                      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                    ) : 'Get Early Access'}
                  </button>
                </div>
              </div>
              {message && (
                <p className={`mt-3 text-sm ${status === 'success' ? 'text-accent-400' : 'text-red-400'}`}>{message}</p>
              )}
            </form>

            {/* Social proof */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500 mb-12">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {['#22c55e', '#f97316', '#8b5cf6', '#ec4899'].map((bg, i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-950 flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: bg }}>
                      {['T', 'M', 'S', 'J'][i]}
                    </div>
                  ))}
                </div>
                <span>Join traders on the waitlist</span>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="ml-1">Loved by beta testers</span>
              </div>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <div className="relative">
              <div className="relative rounded-xl overflow-hidden border border-slate-700/50 shadow-2xl shadow-black/50">
                {/* Browser chrome */}
                <div className="bg-slate-800/80 px-4 py-3 flex items-center gap-2 border-b border-slate-700/50">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="bg-slate-900/50 rounded-md px-3 py-1 text-xs text-slate-500 max-w-xs mx-auto">
                      app.thetaforge.co/dashboard
                    </div>
                  </div>
                </div>
                
                {/* Dashboard mockup */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-4 sm:p-6">
                  {/* Portfolio Overview */}
                  <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 border border-slate-700 rounded-xl p-4 mb-4">
                    <div className="flex flex-col lg:flex-row lg:items-stretch gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="p-1.5 rounded-lg bg-emerald-500/10">
                            <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">Portfolio Overview</span>
                          <span className="ml-auto px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] rounded-full font-medium animate-pulse">● Live</span>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <p className="text-[10px] text-slate-500 mb-0.5">Buying Power</p>
                            <p className="text-lg sm:text-xl font-bold text-emerald-400 font-mono">$127,450</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-500 mb-0.5">Cash Available</p>
                            <p className="text-lg sm:text-xl font-bold text-white font-mono">$84,230</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-500 mb-0.5">Options BP</p>
                            <p className="text-lg sm:text-xl font-bold text-slate-300 font-mono">$43,220</p>
                          </div>
                        </div>
                      </div>
                      <div className="hidden lg:block w-px bg-slate-700" />
                      <div className="lg:w-64">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="p-1.5 rounded-lg bg-accent-500/10">
                            <svg className="w-4 h-4 text-accent-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                          </div>
                          <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">Brokerages</span>
                        </div>
                        <div className="space-y-2">
                          {[
                            { name: 'Robinhood', ticker: 'HOOD', bp: '$67,450' },
                            { name: 'Schwab', ticker: 'SCHW', bp: '$60,000' },
                          ].map((b) => (
                            <div key={b.name} className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <TickerLogo ticker={b.ticker} size="sm" />
                                <span className="text-xs font-medium text-white">{b.name}</span>
                              </div>
                              <p className="text-xs font-mono text-emerald-400">{b.bp}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                    {[
                      { label: 'This Week', value: '$2,847', color: 'text-emerald-400' },
                      { label: 'This Month', value: '$8,432', color: 'text-emerald-400' },
                      { label: 'YTD Income', value: '$47,891', color: 'text-emerald-400' },
                      { label: 'Open Positions', value: '14', sub: '$32,400 locked', color: 'text-white', subColor: 'text-amber-400' },
                    ].map((stat, i) => (
                      <div key={i} className="bg-slate-900/50 border border-slate-800 rounded-lg p-3">
                        <p className="text-[10px] text-slate-400 mb-1">{stat.label}</p>
                        <p className={`text-lg font-bold ${stat.color} font-mono`}>{stat.value}</p>
                        {stat.sub && <p className={`text-[10px] ${stat.subColor} font-mono`}>{stat.sub}</p>}
                      </div>
                    ))}
                  </div>

                  {/* Two Column */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Positions */}
                    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-semibold text-white">Open Positions</h3>
                        <span className="text-xs text-accent-400">View all →</span>
                      </div>
                      <div className="space-y-2">
                        {[
                          { ticker: 'AAPL', type: 'Cash Secured Put', strike: '$175', pnl: '+$245', pnlColor: 'text-emerald-400' },
                          { ticker: 'NVDA', type: 'Covered Call', strike: '$480', pnl: '+$180', pnlColor: 'text-emerald-400' },
                          { ticker: 'SPY', type: 'Put Credit Spread', strike: '$470', pnl: '-$42', pnlColor: 'text-red-400' },
                        ].map((pos, i) => (
                          <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-slate-800/30">
                            <div className="flex items-center gap-2">
                              <TickerLogo ticker={pos.ticker} size="md" />
                              <div>
                                <p className="text-xs font-medium text-white">{pos.ticker}</p>
                                <div className="flex items-center gap-1.5">
                                  <span className="px-1.5 py-0.5 bg-accent-500/10 text-accent-400 text-[9px] rounded font-medium">{pos.type}</span>
                                  <span className="text-[9px] text-slate-500">{pos.strike}</span>
                                </div>
                              </div>
                            </div>
                            <p className={`text-xs font-mono font-medium ${pos.pnlColor}`}>{pos.pnl}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Performance */}
                    <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4">
                      <h3 className="text-sm font-semibold text-white mb-3">Performance</h3>
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] text-slate-400">Win Rate</span>
                          <span className="font-mono font-bold text-emerald-400">87%</span>
                        </div>
                        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-400 rounded-full" style={{ width: '87%' }} />
                        </div>
                        <div className="flex justify-between mt-1 text-[9px] text-slate-500">
                          <span>42 wins</span>
                          <span>6 losses</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800">
                        <div>
                          <p className="text-[9px] text-slate-500">Avg Win</p>
                          <p className="font-mono font-medium text-emerald-400 text-sm">$387</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-slate-500">Avg Loss</p>
                          <p className="font-mono font-medium text-red-400 text-sm">$142</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-slate-500">Profit Factor</p>
                          <p className="font-mono font-medium text-emerald-400 text-sm">2.73</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-slate-500">YTD Premium</p>
                          <p className="font-mono font-medium text-emerald-400 text-sm">$47,891</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-accent-600/15 via-transparent to-emerald-600/15 rounded-2xl blur-3xl -z-10" />
            </div>
          </div>

          {/* Features */}
          <div className={`mt-24 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-4">
              Everything You Need to <span className="gradient-text">Dominate Theta</span>
            </h2>
            <p className="text-slate-400 text-center mb-12 max-w-xl mx-auto">
              Purpose-built for premium sellers and anyone generating consistent income from options.
            </p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: '📊', title: 'Real-Time P/L', desc: 'Live position monitoring with instant updates. See exactly where you stand, always.' },
                { icon: '🤖', title: 'AI Analysis', desc: 'Get AI-powered insights on every position. Know when to hold, roll, or close.' },
                { icon: '🎯', title: 'Strategy Scanner', desc: 'Find CSPs, covered calls, spreads, iron condors — filtered by your criteria.' },
                { icon: '📈', title: 'Income Calendar', desc: 'Visualize your premium income over time. Track weekly, monthly, and YTD.' },
                { icon: '🔗', title: 'Multi-Brokerage', desc: 'Connect Robinhood, Schwab, and more. All your accounts in one place.' },
                { icon: '⚡', title: 'Smart Alerts', desc: 'Get notified when positions hit targets or need attention. Never miss a move.' },
              ].map((f) => (
                <div key={f.title} className="card hover:border-slate-700 transition-all group">
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{f.icon}</div>
                  <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className={`mt-24 text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="card max-w-2xl mx-auto border-accent-500/20 bg-gradient-to-br from-slate-900 to-slate-900/50">
              <h3 className="text-2xl font-bold text-white mb-3">Ready to forge your income empire?</h3>
              <p className="text-slate-400 mb-6">Join the waitlist and be the first to know when we launch.</p>
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500"
                  required
                />
                <button type="submit" disabled={status === 'loading'} className="px-6 py-3 bg-accent-600 hover:bg-accent-500 text-white font-semibold rounded-lg transition-colors disabled:opacity-50">
                  Join Waitlist
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-8 border-t border-slate-800/50">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">© {new Date().getFullYear()} ThetaForge. All rights reserved.</p>
          <a href="https://x.com/ThetaForgeCo" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
            Follow @ThetaForgeCo →
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
