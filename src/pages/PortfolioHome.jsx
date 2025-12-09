import { Link } from 'react-router-dom'

function PortfolioHome() {
  return (
    <div className="portfolio-home">
      <div className="portfolio-header">
        <h1 className="portfolio-title">Portfolio</h1>
        <p className="portfolio-subtitle">Selected Projects by Ilan</p>
      </div>

      <div className="projects-grid">
        <div className="project-card">
          <div className="project-card-content">
            <h2 className="project-card-title">BALL Roguelite</h2>
            <p className="project-card-description">
              A top-down roguelite arena game where you control a ball, fight enemies with an automatic attack aura,
              collect coins, and upgrade your abilities. Features a shop system with persistent progression.
            </p>
          </div>
          <div className="project-card-actions">
            <Link to="/projects/ball" className="project-card-button">
              Play Game
            </Link>
          </div>
        </div>

        <div className="project-card">
          <div className="project-card-content">
            <h2 className="project-card-title">PokeMarket</h2>
            <p className="project-card-description">
              A fictional Pokémon card marketplace demo featuring search, filters, sorting, shopping cart, and checkout flow. Showcases front-end e-commerce patterns with realistic card data.
            </p>
          </div>
          <div className="project-card-actions">
            <Link to="/projects/pokemarket" className="project-card-button">
              View Demo
            </Link>
          </div>
        </div>

        <div className="project-card">
          <div className="project-card-content">
            <h2 className="project-card-title">FAKE</h2>
            <p className="project-card-description">
              A fictional stock analytics dashboard for an imaginary market, featuring a stock detail view with price history and an event timeline.
            </p>
          </div>
          <div className="project-card-actions">
            <Link to="/projects/fake" className="project-card-button">
              View Dashboard
            </Link>
          </div>
        </div>

        <div className="project-card">
          <div className="project-card-content">
            <h2 className="project-card-title">TaskFlow</h2>
            <p className="project-card-description">
              A business-style task management dashboard with Kanban board, drag-and-drop functionality, filtering, and local storage persistence. Built to demonstrate professional UI patterns.
            </p>
          </div>
          <div className="project-card-actions">
            <Link to="/projects/taskflow" className="project-card-button">
              View Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PortfolioHome
