import { useState } from 'react'

const CARDS = [
  {
    id: '1',
    name: 'Charizard VMAX',
    set: 'Hidden Fates',
    rarity: 'Secret Rare',
    condition: 'Near Mint',
    priceUsd: 189.65,
    imageUrl: 'https://images.pokemontcg.io/swsh45/sv107_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '2',
    name: 'Umbreon VMAX',
    set: 'Evolving Skies',
    rarity: 'Ultra Rare',
    condition: 'Near Mint',
    priceUsd: 145.00,
    imageUrl: 'https://images.pokemontcg.io/swsh7/215_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '3',
    name: 'Rayquaza VMAX',
    set: 'Evolving Skies',
    rarity: 'Secret Rare',
    condition: 'Near Mint',
    priceUsd: 225.50,
    imageUrl: 'https://images.pokemontcg.io/swsh7/218_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '4',
    name: 'Pikachu VMAX',
    set: 'Vivid Voltage',
    rarity: 'Ultra Rare',
    condition: 'Near Mint',
    priceUsd: 78.00,
    imageUrl: 'https://images.pokemontcg.io/swsh4/188_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '5',
    name: 'Mewtwo V',
    set: 'Pokemon GO',
    rarity: 'Ultra Rare',
    condition: 'Lightly Played',
    priceUsd: 42.00,
    imageUrl: 'https://images.pokemontcg.io/pgo/30_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '6',
    name: 'Glaceon VMAX',
    set: 'Evolving Skies',
    rarity: 'Ultra Rare',
    condition: 'Near Mint',
    priceUsd: 95.00,
    imageUrl: 'https://images.pokemontcg.io/swsh7/209_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '7',
    name: 'Blastoise EX',
    set: 'Paldea Evolved',
    rarity: 'Rare',
    condition: 'Near Mint',
    priceUsd: 61.75,
    imageUrl: 'https://images.pokemontcg.io/xy1/142_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '8',
    name: 'Leafeon VMAX',
    set: 'Evolving Skies',
    rarity: 'Ultra Rare',
    condition: 'Near Mint',
    priceUsd: 88.50,
    imageUrl: 'https://images.pokemontcg.io/swsh7/205_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '9',
    name: 'Dragonite V',
    set: 'Evolving Skies',
    rarity: 'Rare',
    condition: 'Near Mint',
    priceUsd: 35.00,
    imageUrl: 'https://images.pokemontcg.io/swsh7/192_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '10',
    name: 'Sylveon VMAX',
    set: 'Evolving Skies',
    rarity: 'Ultra Rare',
    condition: 'Near Mint',
    priceUsd: 110.00,
    imageUrl: 'https://images.pokemontcg.io/swsh7/212_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '11',
    name: 'Lugia VSTAR',
    set: 'Silver Tempest',
    rarity: 'Secret Rare',
    condition: 'Near Mint',
    priceUsd: 175.00,
    imageUrl: 'https://images.pokemontcg.io/swsh12/245_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '12',
    name: 'Venusaur EX',
    set: 'Paldea Evolved',
    rarity: 'Rare',
    condition: 'Near Mint',
    priceUsd: 54.09,
    imageUrl: 'https://images.pokemontcg.io/sv2/198_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '13',
    name: 'Espeon VMAX',
    set: 'Evolving Skies',
    rarity: 'Ultra Rare',
    condition: 'Near Mint',
    priceUsd: 125.00,
    imageUrl: 'https://images.pokemontcg.io/swsh7/200_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '14',
    name: 'Mew VMAX',
    set: 'Fusion Strike',
    rarity: 'Secret Rare',
    condition: 'Near Mint',
    priceUsd: 198.00,
    imageUrl: 'https://images.pokemontcg.io/swsh8/269_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '15',
    name: 'Gyarados V',
    set: 'Evolving Skies',
    rarity: 'Rare',
    condition: 'Lightly Played',
    priceUsd: 28.00,
    imageUrl: 'https://images.pokemontcg.io/swsh7/167_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  },
  {
    id: '16',
    name: 'Gengar VMAX',
    set: 'Fusion Strike',
    rarity: 'Ultra Rare',
    condition: 'Near Mint',
    priceUsd: 82.00,
    imageUrl: 'https://images.pokemontcg.io/swsh8/271_hires.png',
    marketSource: 'Based on TCGplayer and eBay recent sales'
  }
]

function PokeMarketPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRarity, setSelectedRarity] = useState('All')
  const [sortOption, setSortOption] = useState('name-asc')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [selectedCard, setSelectedCard] = useState(null)
  const [cartItems, setCartItems] = useState([])
  const [checkoutModal, setCheckoutModal] = useState(false)

  const addToCart = (card) => {
    const existingItem = cartItems.find(item => item.id === card.id)
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === card.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCartItems([...cartItems, {
        id: card.id,
        name: card.name,
        priceUsd: card.priceUsd,
        quantity: 1
      }])
    }
  }

  const updateQuantity = (id, delta) => {
    setCartItems(cartItems.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    ))
  }

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const handleCheckout = () => {
    setCheckoutModal(true)
  }

  const confirmCheckout = async () => {
    const totalUsd = cartItems.reduce((sum, item) => sum + (item.priceUsd * item.quantity), 0)
    const items = cartItems.map(item => ({
      cardId: item.id,
      name: item.name,
      priceUsd: item.priceUsd,
      quantity: item.quantity
    }))

    try {
      await fetch('/api/pokemarket/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'demo@example.com',
          totalUsd,
          items
        })
      })
    } catch (error) {
      console.error('Failed to submit order:', error)
    }

    setCartItems([])
    setCheckoutModal(false)
  }

  // Filter cards
  let filteredCards = CARDS.filter(card => {
    const matchesSearch = card.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRarity = selectedRarity === 'All' || card.rarity === selectedRarity
    const min = minPrice === '' ? 0 : parseFloat(minPrice)
    const max = maxPrice === '' ? Infinity : parseFloat(maxPrice)
    const matchesPrice = card.priceUsd >= min && card.priceUsd <= max
    return matchesSearch && matchesRarity && matchesPrice
  })

  // Sort cards
  filteredCards = [...filteredCards].sort((a, b) => {
    if (sortOption === 'price-asc') return a.priceUsd - b.priceUsd
    if (sortOption === 'price-desc') return b.priceUsd - a.priceUsd
    if (sortOption === 'name-asc') return a.name.localeCompare(b.name)
    return 0
  })

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.priceUsd * item.quantity), 0)

  const getRarityColor = (rarity) => {
    if (rarity === 'Secret Rare') return '#00d4ff'
    if (rarity === 'Ultra Rare') return '#a855f7'
    if (rarity === 'Rare') return '#fbbf24'
    return '#999'
  }

  return (
    <div className="poke-page">
      <div className="poke-header">
        <h1 className="poke-title">PokeMarket</h1>
        <p className="poke-subtitle">
          A fictional Pokémon card marketplace demo. Prices and items are for showcase only.
        </p>
      </div>

      <div className="filters-panel">
        <input
          type="text"
          placeholder="Search cards..."
          className="filter-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="filter-select"
          value={selectedRarity}
          onChange={(e) => setSelectedRarity(e.target.value)}
        >
          <option value="All">All Rarities</option>
          <option value="Rare">Rare</option>
          <option value="Ultra Rare">Ultra Rare</option>
          <option value="Secret Rare">Secret Rare</option>
        </select>
        <select
          className="filter-select"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="name-asc">Name A-Z</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
        <input
          type="number"
          placeholder="Min $"
          className="filter-input filter-input-small"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max $"
          className="filter-input filter-input-small"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>

      <div className="poke-layout">
        <div className="cards-grid">
          {filteredCards.map(card => (
            <div key={card.id} className="card-item">
              <img src={card.imageUrl} alt={card.name} className="card-image" />
              <div className="card-info">
                <h3 className="card-name">{card.name}</h3>
                <p className="card-set">{card.set}</p>
                <span
                  className="badge-rarity"
                  style={{ backgroundColor: getRarityColor(card.rarity) }}
                >
                  {card.rarity}
                </span>
                <p className="card-condition">{card.condition}</p>
                <p className="price-tag">${card.priceUsd.toFixed(2)}</p>
                <div className="card-actions">
                  <button
                    className="btn-secondary"
                    onClick={() => setSelectedCard(card)}
                  >
                    View Details
                  </button>
                  <button
                    className="btn-primary"
                    onClick={() => addToCart(card)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-panel">
          <h2 className="cart-title">Shopping Cart</h2>
          {cartItems.length === 0 ? (
            <p className="cart-empty">Your cart is empty</p>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-info">
                      <p className="cart-item-name">{item.name}</p>
                      <p className="cart-item-price">${item.priceUsd.toFixed(2)} each</p>
                    </div>
                    <div className="cart-quantity-controls">
                      <button
                        className="cart-quantity-button"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        −
                      </button>
                      <span className="cart-quantity-value">{item.quantity}</span>
                      <button
                        className="cart-quantity-button"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>
                    <p className="cart-item-total">
                      ${(item.priceUsd * item.quantity).toFixed(2)}
                    </p>
                    <button
                      className="btn-remove"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              <div className="cart-summary">
                <div className="cart-total">
                  <span>Total:</span>
                  <span className="cart-total-amount">${cartTotal.toFixed(2)}</span>
                </div>
                <button className="btn-checkout" onClick={handleCheckout}>
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {selectedCard && (
        <div className="modal-backdrop" onClick={() => setSelectedCard(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedCard(null)}>
              ×
            </button>
            <img
              src={selectedCard.imageUrl}
              alt={selectedCard.name}
              className="modal-card-image"
            />
            <div className="modal-card-info">
              <h2>{selectedCard.name}</h2>
              <p className="modal-set">{selectedCard.set}</p>
              <span
                className="badge-rarity"
                style={{ backgroundColor: getRarityColor(selectedCard.rarity) }}
              >
                {selectedCard.rarity}
              </span>
              <p className="modal-condition">Condition: {selectedCard.condition}</p>
              <p className="modal-market">{selectedCard.marketSource}</p>
              <p className="modal-price">${selectedCard.priceUsd.toFixed(2)}</p>
              <button
                className="btn-primary btn-large"
                onClick={() => {
                  addToCart(selectedCard)
                  setSelectedCard(null)
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      {checkoutModal && (
        <div className="modal-backdrop" onClick={() => setCheckoutModal(false)}>
          <div className="modal-checkout" onClick={(e) => e.stopPropagation()}>
            <h2>Demo Checkout</h2>
            <p className="checkout-disclaimer">
              This is a fictional demo store for portfolio purposes. No real purchases are made.
            </p>
            <div className="checkout-buttons">
              <button className="btn-primary" onClick={confirmCheckout}>
                Confirm Demo Checkout
              </button>
              <button className="btn-secondary" onClick={() => setCheckoutModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PokeMarketPage
