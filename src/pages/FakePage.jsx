import { useState, useEffect } from 'react'

const STOCKS = [
  {
    id: '1',
    symbol: 'DRGN',
    name: 'DragonTech Systems',
    sector: 'Cyber',
    ipoDate: '2023-06-15',
    marketCap: '$24.8B',
    currentPrice: 342.75,
    changePercent: 12.4,
    history: [
      { date: '2024-10-01', price: 285 },
      { date: '2024-10-15', price: 292 },
      { date: '2024-11-01', price: 298 },
      { date: '2024-11-15', price: 305 },
      { date: '2024-12-01', price: 312 },
      { date: '2024-12-15', price: 318 },
      { date: '2025-01-01', price: 325 },
      { date: '2025-01-15', price: 332 },
      { date: '2025-02-01', price: 338 },
      { date: '2025-02-15', price: 342.75 }
    ],
    events: [
      {
        date: '2025-02-10',
        title: 'Q4 Earnings Beat Expectations',
        impact: 'positive',
        description: 'Revenue grew 45% YoY, driven by enterprise security contracts. Stock rallied 8% in after-hours trading.'
      },
      {
        date: '2025-01-22',
        title: 'Major Government Contract Secured',
        impact: 'positive',
        description: '$2.1B defense cybersecurity deal announced. 5-year agreement with renewable terms.'
      },
      {
        date: '2024-12-18',
        title: 'CEO Succession Announcement',
        impact: 'neutral',
        description: 'Founder to transition to Executive Chair. COO promoted to CEO effective Q2 2025.'
      },
      {
        date: '2024-11-05',
        title: 'Product Vulnerability Disclosed',
        impact: 'negative',
        description: 'Security researchers found critical flaw in flagship product. Patch released within 48 hours.'
      }
    ]
  },
  {
    id: '2',
    symbol: 'STORM',
    name: 'StormCell Energy',
    sector: 'Energy',
    ipoDate: '2022-03-20',
    marketCap: '$18.3B',
    currentPrice: 156.20,
    changePercent: -4.2,
    history: [
      { date: '2024-10-01', price: 178 },
      { date: '2024-10-15', price: 175 },
      { date: '2024-11-01', price: 172 },
      { date: '2024-11-15', price: 168 },
      { date: '2024-12-01', price: 165 },
      { date: '2024-12-15', price: 162 },
      { date: '2025-01-01', price: 160 },
      { date: '2025-01-15', price: 158 },
      { date: '2025-02-01', price: 157 },
      { date: '2025-02-15', price: 156.20 }
    ],
    events: [
      {
        date: '2025-02-08',
        title: 'Regulatory Setback in EU Market',
        impact: 'negative',
        description: 'European commission delays approval for new battery technology. Market expansion pushed to 2026.'
      },
      {
        date: '2025-01-14',
        title: 'Manufacturing Facility Opens',
        impact: 'positive',
        description: 'New Texas facility operational, increasing production capacity by 40%. $800M investment.'
      },
      {
        date: '2024-12-20',
        title: 'Supply Chain Disruption',
        impact: 'negative',
        description: 'Key lithium supplier bankruptcy affects Q1 production targets. Alternative sources secured.'
      },
      {
        date: '2024-11-30',
        title: 'Partnership with AutoGiant Inc',
        impact: 'positive',
        description: 'Multi-year agreement to supply batteries for electric vehicle line. $5B revenue potential.'
      }
    ]
  },
  {
    id: '3',
    symbol: 'NEBULA',
    name: 'Nebula AI Labs',
    sector: 'AI',
    ipoDate: '2024-09-10',
    marketCap: '$42.1B',
    currentPrice: 892.50,
    changePercent: 23.7,
    history: [
      { date: '2024-10-01', price: 650 },
      { date: '2024-10-15', price: 680 },
      { date: '2024-11-01', price: 720 },
      { date: '2024-11-15', price: 750 },
      { date: '2024-12-01', price: 780 },
      { date: '2024-12-15', price: 810 },
      { date: '2025-01-01', price: 835 },
      { date: '2025-01-15', price: 860 },
      { date: '2025-02-01', price: 875 },
      { date: '2025-02-15', price: 892.50 }
    ],
    events: [
      {
        date: '2025-02-12',
        title: 'Revolutionary Model Release',
        impact: 'positive',
        description: 'New foundation model outperforms competitors on all major benchmarks. Open-source release planned.'
      },
      {
        date: '2025-01-28',
        title: 'Data Center Expansion',
        impact: 'positive',
        description: '$3B investment in AI compute infrastructure across three continents. Capacity tripled by 2026.'
      },
      {
        date: '2024-12-15',
        title: 'Key Researcher Departure',
        impact: 'neutral',
        description: 'Chief Scientist leaves to join academic institution. Internal promotion announced same day.'
      },
      {
        date: '2024-11-22',
        title: 'Enterprise Adoption Surge',
        impact: 'positive',
        description: 'Fortune 500 customers increased 150% QoQ. Annual recurring revenue reaches $2B milestone.'
      }
    ]
  },
  {
    id: '4',
    symbol: 'HELIX',
    name: 'Helix BioSystems',
    sector: 'BioTech',
    ipoDate: '2021-11-08',
    marketCap: '$9.7B',
    currentPrice: 67.85,
    changePercent: -8.3,
    history: [
      { date: '2024-10-01', price: 82 },
      { date: '2024-10-15', price: 80 },
      { date: '2024-11-01', price: 78 },
      { date: '2024-11-15', price: 76 },
      { date: '2024-12-01', price: 74 },
      { date: '2024-12-15', price: 72 },
      { date: '2025-01-01', price: 70 },
      { date: '2025-01-15', price: 69 },
      { date: '2025-02-01', price: 68.5 },
      { date: '2025-02-15', price: 67.85 }
    ],
    events: [
      {
        date: '2025-02-05',
        title: 'Clinical Trial Failure',
        impact: 'negative',
        description: 'Phase III trial for lead cancer therapy misses primary endpoint. Stock down 15% on news.'
      },
      {
        date: '2025-01-10',
        title: 'FDA Fast Track Designation',
        impact: 'positive',
        description: 'Rare disease treatment receives expedited review status. Approval timeline shortened by 18 months.'
      },
      {
        date: '2024-12-28',
        title: 'Manufacturing Delay',
        impact: 'negative',
        description: 'Quality control issues halt production at main facility. Q1 revenue guidance reduced 20%.'
      },
      {
        date: '2024-11-15',
        title: 'Strategic Licensing Deal',
        impact: 'positive',
        description: 'Gene therapy platform licensed to Big Pharma for $500M upfront plus royalties.'
      }
    ]
  },
  {
    id: '5',
    symbol: 'VORTEX',
    name: 'Vortex Quantum',
    sector: 'Quantum',
    ipoDate: '2024-01-25',
    marketCap: '$15.2B',
    currentPrice: 234.60,
    changePercent: 6.8,
    history: [
      { date: '2024-10-01', price: 205 },
      { date: '2024-10-15', price: 210 },
      { date: '2024-11-01', price: 215 },
      { date: '2024-11-15', price: 218 },
      { date: '2024-12-01', price: 220 },
      { date: '2024-12-15', price: 223 },
      { date: '2025-01-01', price: 226 },
      { date: '2025-01-15', price: 229 },
      { date: '2025-02-01', price: 232 },
      { date: '2025-02-15', price: 234.60 }
    ],
    events: [
      {
        date: '2025-02-11',
        title: 'Quantum Supremacy Milestone',
        impact: 'positive',
        description: 'System achieves 1000 qubit stability, breaking industry record. Commercial applications announced.'
      },
      {
        date: '2025-01-20',
        title: 'University Partnership',
        impact: 'neutral',
        description: 'Research collaboration with MIT and Caltech. Joint quantum computing lab established.'
      },
      {
        date: '2024-12-10',
        title: 'Patent Portfolio Expansion',
        impact: 'positive',
        description: '47 new quantum computing patents granted. Licensing revenue stream opens up.'
      },
      {
        date: '2024-11-28',
        title: 'Cooling System Breakthrough',
        impact: 'positive',
        description: 'New cryogenic technology reduces operating costs 60%. System efficiency doubles.'
      }
    ]
  },
  {
    id: '6',
    symbol: 'ZENITH',
    name: 'Zenith Aerospace',
    sector: 'Aerospace',
    ipoDate: '2023-08-12',
    marketCap: '$31.5B',
    currentPrice: 445.30,
    changePercent: 2.1,
    history: [
      { date: '2024-10-01', price: 420 },
      { date: '2024-10-15', price: 425 },
      { date: '2024-11-01', price: 428 },
      { date: '2024-11-15', price: 432 },
      { date: '2024-12-01', price: 435 },
      { date: '2024-12-15', price: 438 },
      { date: '2025-01-01', price: 440 },
      { date: '2025-01-15', price: 442 },
      { date: '2025-02-01', price: 444 },
      { date: '2025-02-15', price: 445.30 }
    ],
    events: [
      {
        date: '2025-02-13',
        title: 'Satellite Launch Success',
        impact: 'positive',
        description: '12 commercial satellites deployed. Mission achieved perfect orbit insertion.'
      },
      {
        date: '2025-01-25',
        title: 'Reusable Rocket Milestone',
        impact: 'positive',
        description: 'Booster completes 15th successful landing. Cost per launch reduced 40%.'
      },
      {
        date: '2024-12-22',
        title: 'Government Contract Award',
        impact: 'positive',
        description: 'NASA selects company for lunar lander program. $4.2B contract over 6 years.'
      },
      {
        date: '2024-11-18',
        title: 'Engine Test Anomaly',
        impact: 'negative',
        description: 'Prototype engine explodes during static fire test. Investigation underway, no injuries.'
      }
    ]
  },
  {
    id: '7',
    symbol: 'PRISM',
    name: 'Prism Networks',
    sector: 'Telecom',
    ipoDate: '2022-05-30',
    marketCap: '$28.9B',
    currentPrice: 178.45,
    changePercent: -1.5,
    history: [
      { date: '2024-10-01', price: 185 },
      { date: '2024-10-15', price: 184 },
      { date: '2024-11-01', price: 183 },
      { date: '2024-11-15', price: 182 },
      { date: '2024-12-01', price: 181 },
      { date: '2024-12-15', price: 180 },
      { date: '2025-01-01', price: 179.5 },
      { date: '2025-01-15', price: 179 },
      { date: '2025-02-01', price: 178.8 },
      { date: '2025-02-15', price: 178.45 }
    ],
    events: [
      {
        date: '2025-02-09',
        title: '6G Research Initiative',
        impact: 'neutral',
        description: 'Joint venture announced with industry consortium. $500M investment over 5 years.'
      },
      {
        date: '2025-01-18',
        title: 'Network Outage Incident',
        impact: 'negative',
        description: 'Service disruption affects 2M subscribers for 6 hours. Compensation plan announced.'
      },
      {
        date: '2024-12-12',
        title: 'Fiber Expansion Complete',
        impact: 'positive',
        description: 'Gigabit coverage reaches 50M households. Major urban markets now 100% covered.'
      },
      {
        date: '2024-11-20',
        title: 'Merger Talks End',
        impact: 'neutral',
        description: 'Acquisition discussions with regional carrier terminated. Company to remain independent.'
      }
    ]
  },
  {
    id: '8',
    symbol: 'AURORA',
    name: 'Aurora Robotics',
    sector: 'Robotics',
    ipoDate: '2023-10-05',
    marketCap: '$12.6B',
    currentPrice: 289.90,
    changePercent: 15.2,
    history: [
      { date: '2024-10-01', price: 235 },
      { date: '2024-10-15', price: 242 },
      { date: '2024-11-01', price: 248 },
      { date: '2024-11-15', price: 255 },
      { date: '2024-12-01', price: 260 },
      { date: '2024-12-15', price: 265 },
      { date: '2025-01-01', price: 270 },
      { date: '2025-01-15', price: 278 },
      { date: '2025-02-01', price: 284 },
      { date: '2025-02-15', price: 289.90 }
    ],
    events: [
      {
        date: '2025-02-14',
        title: 'Warehouse Automation Deal',
        impact: 'positive',
        description: 'E-commerce giant orders 5,000 autonomous robots. $1.2B contract with 3-year deployment.'
      },
      {
        date: '2025-01-30',
        title: 'AI Integration Announcement',
        impact: 'positive',
        description: 'Partnership with leading AI firm. Next-gen robots feature advanced vision and decision-making.'
      },
      {
        date: '2024-12-18',
        title: 'Safety Recall Issued',
        impact: 'negative',
        description: 'Software bug causes navigation errors in 200 units. Remote patch deployed within 24 hours.'
      },
      {
        date: '2024-11-08',
        title: 'Manufacturing Scale-Up',
        impact: 'positive',
        description: 'New assembly line increases output 300%. Lead times reduced from 6 months to 8 weeks.'
      }
    ]
  }
]

function FakePage() {
  const [selectedStock, setSelectedStock] = useState(STOCKS[0])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSector, setSelectedSector] = useState('All')
  const [sortOption, setSortOption] = useState('change-desc')
  const [watchlist, setWatchlist] = useState([])
  const [clientId, setClientId] = useState('')

  // Get or create client ID
  useEffect(() => {
    let id = localStorage.getItem('fake_client_id')
    if (!id) {
      id = `client_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem('fake_client_id', id)
    }
    setClientId(id)
  }, [])

  // Fetch watchlist when clientId is available
  useEffect(() => {
    if (!clientId) return

    const fetchWatchlist = async () => {
      try {
        const response = await fetch(`/api/fake/watchlist?clientId=${clientId}`)
        const data = await response.json()
        setWatchlist(data.symbols || [])
      } catch (error) {
        console.error('Failed to fetch watchlist:', error)
      }
    }

    fetchWatchlist()
  }, [clientId])

  const toggleWatchlist = async (symbol) => {
    if (!clientId) return

    const isWatched = watchlist.includes(symbol)

    try {
      if (isWatched) {
        // Remove from watchlist
        const response = await fetch('/api/fake/watchlist', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ clientId, symbol })
        })
        const data = await response.json()
        setWatchlist(data.symbols || [])
      } else {
        // Add to watchlist
        const response = await fetch('/api/fake/watchlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ clientId, symbol })
        })
        const data = await response.json()
        setWatchlist(data.symbols || [])
      }
    } catch (error) {
      console.error('Failed to update watchlist:', error)
    }
  }

  // Get unique sectors
  const sectors = ['All', ...new Set(STOCKS.map(s => s.sector))]

  // Filter and sort stocks
  let filteredStocks = STOCKS.filter(stock => {
    const matchesSearch =
      stock.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stock.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSector = selectedSector === 'All' || stock.sector === selectedSector
    return matchesSearch && matchesSector
  })

  filteredStocks = [...filteredStocks].sort((a, b) => {
    if (sortOption === 'change-desc') return b.changePercent - a.changePercent
    if (sortOption === 'change-asc') return a.changePercent - b.changePercent
    if (sortOption === 'name-asc') return a.name.localeCompare(b.name)
    return 0
  })

  // Simple SVG chart
  const renderChart = (history) => {
    if (!history || history.length === 0) return null

    const width = 600
    const height = 200
    const padding = 20

    const prices = history.map(h => h.price)
    const minPrice = Math.min(...prices)
    const maxPrice = Math.max(...prices)
    const priceRange = maxPrice - minPrice

    const points = history.map((h, i) => {
      const x = padding + (i / (history.length - 1)) * (width - 2 * padding)
      const y = height - padding - ((h.price - minPrice) / priceRange) * (height - 2 * padding)
      return `${x},${y}`
    }).join(' ')

    // For area fill
    const areaPoints = `${padding},${height - padding} ${points} ${width - padding},${height - padding}`

    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="fake-chart-svg">
        <defs>
          <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4488ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#4488ff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={areaPoints} fill="url(#chartGradient)" />
        <polyline
          points={points}
          fill="none"
          stroke="#4488ff"
          strokeWidth="2"
        />
      </svg>
    )
  }

  return (
    <div className="fake-page">
      <div className="fake-header">
        <h1 className="fake-title">FAKE</h1>
        <p className="fake-subtitle">
          Fictional Analytics for Knowledge and Exploration - a mock stock dashboard for an imaginary market.
        </p>
      </div>

      <div className="fake-layout">
        <div className="fake-sidebar">
          <div className="fake-filters">
            <input
              type="text"
              placeholder="Search by name or symbol"
              className="fake-filter-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select
              className="fake-filter-select"
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
            >
              {sectors.map(sector => (
                <option key={sector} value={sector}>{sector}</option>
              ))}
            </select>
            <select
              className="fake-filter-select"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="change-desc">Change: Highest first</option>
              <option value="change-asc">Change: Lowest first</option>
              <option value="name-asc">Name A-Z</option>
            </select>
          </div>

          <div className="fake-stock-list">
            {filteredStocks.map(stock => {
              const isWatched = watchlist.includes(stock.symbol)
              return (
                <div
                  key={stock.id}
                  className={`fake-stock-item ${selectedStock?.id === stock.id ? 'fake-stock-item-active' : ''} ${isWatched ? 'fake-stock-watched' : ''}`}
                  onClick={() => setSelectedStock(stock)}
                >
                  <div className="fake-stock-header">
                    <div className="fake-stock-header-left">
                      <span className="fake-stock-symbol">{stock.symbol}</span>
                      <span className="fake-stock-name">{stock.name}</span>
                    </div>
                    <button
                      className="fake-watch-button"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleWatchlist(stock.symbol)
                      }}
                      title={isWatched ? 'Remove from watchlist' : 'Add to watchlist'}
                    >
                      {isWatched ? '★' : '☆'}
                    </button>
                  </div>
                  <div className="fake-stock-meta">
                    <span className="fake-stock-price">${stock.currentPrice.toFixed(2)}</span>
                    <span className={`fake-stock-change ${stock.changePercent >= 0 ? 'fake-stock-change-positive' : 'fake-stock-change-negative'}`}>
                      {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(1)}%
                    </span>
                  </div>
                  <div className="fake-stock-sector">{stock.sector}</div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="fake-main">
          {selectedStock ? (
            <>
              <div className="fake-detail-header">
                <div>
                  <div className="fake-detail-title-row">
                    <h2 className="fake-detail-name">{selectedStock.name} ({selectedStock.symbol})</h2>
                    <button
                      className="fake-watch-button-large"
                      onClick={() => toggleWatchlist(selectedStock.symbol)}
                      title={watchlist.includes(selectedStock.symbol) ? 'Remove from watchlist' : 'Add to watchlist'}
                    >
                      {watchlist.includes(selectedStock.symbol) ? '★ Watching' : '☆ Watch'}
                    </button>
                  </div>
                  <p className="fake-detail-info">{selectedStock.sector} · IPO {selectedStock.ipoDate}</p>
                </div>
                <div className="fake-detail-price-container">
                  <div className="fake-detail-price">${selectedStock.currentPrice.toFixed(2)}</div>
                  <div className={`fake-detail-change ${selectedStock.changePercent >= 0 ? 'fake-stock-change-positive' : 'fake-stock-change-negative'}`}>
                    {selectedStock.changePercent >= 0 ? '+' : ''}{selectedStock.changePercent.toFixed(1)}%
                  </div>
                  <div className="fake-detail-marketcap">Market cap: {selectedStock.marketCap}</div>
                </div>
              </div>

              <div className="fake-chart-container">
                <h3>Price History</h3>
                {renderChart(selectedStock.history)}
              </div>

              <div className="fake-timeline">
                <h3>Event Timeline</h3>
                {selectedStock.events.map((event, idx) => (
                  <div key={idx} className="fake-timeline-item">
                    <div className={`fake-timeline-dot fake-timeline-impact-${event.impact}`}></div>
                    <div className="fake-timeline-content">
                      <div className="fake-timeline-date">{event.date}</div>
                      <div className="fake-timeline-title">{event.title}</div>
                      <div className="fake-timeline-description">{event.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="fake-placeholder">
              <p>Select a stock from the list to view details.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default FakePage
