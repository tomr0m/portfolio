import { useState, useEffect, useRef } from 'react'

function BallGamePage() {
  const [screen, setScreen] = useState('menu')
  const [totalCoins, setTotalCoins] = useState(0)

  useEffect(() => {
    const saved = localStorage.getItem('ball_totalCoins')
    if (saved) {
      setTotalCoins(parseInt(saved, 10))
    }
  }, [])

  const handleStartGame = () => {
    setScreen('game')
  }

  const handleBackToMenu = (coinsEarned = 0) => {
    if (coinsEarned > 0) {
      const newTotal = totalCoins + coinsEarned
      setTotalCoins(newTotal)
      localStorage.setItem('ball_totalCoins', newTotal.toString())
    }
    setScreen('menu')
  }

  const handleOpenShop = () => {
    setScreen('shop')
  }

  const handleShopPurchase = (cost) => {
    const newTotal = totalCoins - cost
    setTotalCoins(newTotal)
    localStorage.setItem('ball_totalCoins', newTotal.toString())
  }

  return (
    <div className="app">
      {screen === 'menu' && (
        <MainMenu totalCoins={totalCoins} onStartGame={handleStartGame} onOpenShop={handleOpenShop} />
      )}
      {screen === 'game' && (
        <Game onBackToMenu={handleBackToMenu} />
      )}
      {screen === 'shop' && (
        <ShopScreen totalCoins={totalCoins} onPurchase={handleShopPurchase} onBackToMenu={() => setScreen('menu')} />
      )}
    </div>
  )
}

function MainMenu({ totalCoins, onStartGame, onOpenShop }) {
  return (
    <div className="main-menu">
      <h1 className="game-title">BALL</h1>
      <div className="total-coins">Total Coins: {totalCoins}</div>
      <div className="menu-buttons">
        <button className="play-button" onClick={onStartGame}>
          Play
        </button>
        <button className="shop-button" onClick={onOpenShop}>
          Shop
        </button>
      </div>
    </div>
  )
}

function ShopScreen({ totalCoins, onPurchase, onBackToMenu }) {
  const [ownedColors, setOwnedColors] = useState({ blue: true, red: false, green: false, purple: false })
  const [selectedColor, setSelectedColor] = useState('blue')
  const [attackRadiusLevel, setAttackRadiusLevel] = useState(0)
  const [moveSpeedLevel, setMoveSpeedLevel] = useState(0)
  const [maxHpLevel, setMaxHpLevel] = useState(0)

  useEffect(() => {
    const savedColors = localStorage.getItem('ball_ownedColors')
    if (savedColors) {
      setOwnedColors(JSON.parse(savedColors))
    }

    const savedSelectedColor = localStorage.getItem('ball_selectedColor')
    if (savedSelectedColor) {
      setSelectedColor(savedSelectedColor)
    }

    const savedAttackRadius = localStorage.getItem('ball_upgrade_attackRadius')
    if (savedAttackRadius) setAttackRadiusLevel(parseInt(savedAttackRadius, 10))

    const savedMoveSpeed = localStorage.getItem('ball_upgrade_moveSpeed')
    if (savedMoveSpeed) setMoveSpeedLevel(parseInt(savedMoveSpeed, 10))

    const savedMaxHp = localStorage.getItem('ball_upgrade_maxHp')
    if (savedMaxHp) setMaxHpLevel(parseInt(savedMaxHp, 10))
  }, [])

  const colorPrices = {
    blue: 0,
    red: 50,
    green: 75,
    purple: 100,
  }

  const colorCodes = {
    blue: '#4488ff',
    red: '#ff4444',
    green: '#44ff88',
    purple: '#aa44ff',
  }

  const handleBuyColor = (color) => {
    const price = colorPrices[color]
    if (totalCoins >= price && !ownedColors[color]) {
      onPurchase(price)
      const newOwned = { ...ownedColors, [color]: true }
      setOwnedColors(newOwned)
      localStorage.setItem('ball_ownedColors', JSON.stringify(newOwned))
    }
  }

  const handleSelectColor = (color) => {
    if (ownedColors[color]) {
      setSelectedColor(color)
      localStorage.setItem('ball_selectedColor', color)
    }
  }

  const getUpgradePrice = (level) => {
    return 20 + level * 15
  }

  const handleUpgrade = (type) => {
    let currentLevel, setLevel, storageKey

    if (type === 'attackRadius') {
      currentLevel = attackRadiusLevel
      setLevel = setAttackRadiusLevel
      storageKey = 'ball_upgrade_attackRadius'
    } else if (type === 'moveSpeed') {
      currentLevel = moveSpeedLevel
      setLevel = setMoveSpeedLevel
      storageKey = 'ball_upgrade_moveSpeed'
    } else if (type === 'maxHp') {
      currentLevel = maxHpLevel
      setLevel = setMaxHpLevel
      storageKey = 'ball_upgrade_maxHp'
    }

    const price = getUpgradePrice(currentLevel)
    if (totalCoins >= price) {
      onPurchase(price)
      const newLevel = currentLevel + 1
      setLevel(newLevel)
      localStorage.setItem(storageKey, newLevel.toString())
    }
  }

  return (
    <div className="shop-screen">
      <h1 className="shop-title">SHOP</h1>
      <div className="shop-coins">Total Coins: {totalCoins}</div>

      <div className="shop-section">
        <h2>Colors</h2>
        <div className="color-grid">
          {Object.keys(colorPrices).map((color) => (
            <div
              key={color}
              className={`color-item ${selectedColor === color ? 'selected' : ''}`}
            >
              <div
                className="color-preview"
                style={{ backgroundColor: colorCodes[color] }}
              />
              <div className="color-name">{color.charAt(0).toUpperCase() + color.slice(1)}</div>
              {!ownedColors[color] ? (
                <button
                  onClick={() => handleBuyColor(color)}
                  disabled={totalCoins < colorPrices[color]}
                >
                  Buy ({colorPrices[color]})
                </button>
              ) : (
                <button
                  onClick={() => handleSelectColor(color)}
                  className={selectedColor === color ? 'selected-btn' : ''}
                >
                  {selectedColor === color ? 'Selected' : 'Select'}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="shop-section">
        <h2>Upgrades</h2>
        <div className="upgrade-grid">
          <div className="upgrade-card">
            <h3>Attack Radius</h3>
            <p>Level {attackRadiusLevel}</p>
            <p className="upgrade-desc">+20 radius per level</p>
            <button
              onClick={() => handleUpgrade('attackRadius')}
              disabled={totalCoins < getUpgradePrice(attackRadiusLevel)}
            >
              Upgrade ({getUpgradePrice(attackRadiusLevel)})
            </button>
          </div>

          <div className="upgrade-card">
            <h3>Move Speed</h3>
            <p>Level {moveSpeedLevel}</p>
            <p className="upgrade-desc">+30 speed per level</p>
            <button
              onClick={() => handleUpgrade('moveSpeed')}
              disabled={totalCoins < getUpgradePrice(moveSpeedLevel)}
            >
              Upgrade ({getUpgradePrice(moveSpeedLevel)})
            </button>
          </div>

          <div className="upgrade-card">
            <h3>Max HP</h3>
            <p>Level {maxHpLevel}</p>
            <p className="upgrade-desc">+50 HP per level</p>
            <button
              onClick={() => handleUpgrade('maxHp')}
              disabled={totalCoins < getUpgradePrice(maxHpLevel)}
            >
              Upgrade ({getUpgradePrice(maxHpLevel)})
            </button>
          </div>
        </div>
      </div>

      <button className="back-button" onClick={onBackToMenu}>
        Back to Menu
      </button>
    </div>
  )
}

function Game({ onBackToMenu }) {
  const canvasRef = useRef(null)
  const gameStateRef = useRef(null)
  const animationFrameRef = useRef(null)

  const [hp, setHp] = useState(100)
  const [maxHp, setMaxHp] = useState(100)
  const [timeSurvived, setTimeSurvived] = useState(0)
  const [kills, setKills] = useState(0)
  const [coinsThisRun, setCoinsThisRun] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [playerName, setPlayerName] = useState('')
  const [scoreSubmitted, setScoreSubmitted] = useState(false)
  const [showHighScores, setShowHighScores] = useState(false)
  const [highScores, setHighScores] = useState([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    canvas.width = 900
    canvas.height = 506

    const keys = {
      w: false,
      a: false,
      s: false,
      d: false,
      ArrowUp: false,
      ArrowLeft: false,
      ArrowDown: false,
      ArrowRight: false,
    }

    const attackRadiusUpgrade = parseInt(localStorage.getItem('ball_upgrade_attackRadius') || '0', 10)
    const moveSpeedUpgrade = parseInt(localStorage.getItem('ball_upgrade_moveSpeed') || '0', 10)
    const maxHpUpgrade = parseInt(localStorage.getItem('ball_upgrade_maxHp') || '0', 10)
    const playerColor = localStorage.getItem('ball_selectedColor') || 'blue'

    const colorCodes = {
      blue: '#4488ff',
      red: '#ff4444',
      green: '#44ff88',
      purple: '#aa44ff',
    }

    const baseSpeed = 200
    const baseMaxHp = 100
    const baseAttackRadius = 100

    const finalSpeed = baseSpeed + (moveSpeedUpgrade * 30)
    const finalMaxHp = baseMaxHp + (maxHpUpgrade * 50)
    const finalAttackRadius = baseAttackRadius + (attackRadiusUpgrade * 20)

    setMaxHp(finalMaxHp)
    setHp(finalMaxHp)

    const gameState = {
      player: {
        x: canvas.width / 2,
        y: canvas.height / 2,
        radius: 20,
        speed: finalSpeed,
        hp: finalMaxHp,
        maxHp: finalMaxHp,
        attackRadius: finalAttackRadius,
        attackCooldown: 0,
        attackInterval: 0.4,
        hitFlash: 0,
        breatheOffset: 0,
        manualAttackCooldown: 0,
        attackFlashTimer: 0,
        color: colorCodes[playerColor],
        velocityX: 0,
        velocityY: 0,
      },
      enemies: [],
      coins: [],
      spawnTimer: 0,
      spawnInterval: 1.5,
      kills: 0,
      coinsThisRun: 0,
      time: 0,
      isGameOver: false,
      shakeTimer: 0,
      shakeIntensity: 0,
    }

    gameStateRef.current = gameState

    const performAttack = () => {
      if (gameState.player.manualAttackCooldown > 0) return

      gameState.player.manualAttackCooldown = 0.3
      gameState.player.attackFlashTimer = 0.15

      for (let i = gameState.enemies.length - 1; i >= 0; i--) {
        const enemy = gameState.enemies[i]
        const dist = distance(
          enemy.x,
          enemy.y,
          gameState.player.x,
          gameState.player.y
        )

        if (dist <= gameState.player.attackRadius) {
          enemy.hp -= 40

          if (enemy.hp <= 0 && enemy.deathTimer === 0) {
            enemy.deathTimer = 0.2
            gameState.kills++
            if (Math.random() < 0.5) {
              spawnCoin(enemy.x, enemy.y)
            }
          }
        }
      }
    }

    const handleKeyDown = (e) => {
      if (e.code === 'Space') {
        e.preventDefault()
        performAttack()
        return
      }

      if (e.key.toLowerCase() in keys || e.key in keys) {
        keys[e.key.toLowerCase()] = true
        keys[e.key] = true
        e.preventDefault()
      }
    }

    const handleKeyUp = (e) => {
      if (e.key.toLowerCase() in keys || e.key in keys) {
        keys[e.key.toLowerCase()] = false
        keys[e.key] = false
        e.preventDefault()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    const spawnEnemy = () => {
      const side = Math.floor(Math.random() * 4)
      let x, y

      switch (side) {
        case 0:
          x = Math.random() * canvas.width
          y = -30
          break
        case 1:
          x = canvas.width + 30
          y = Math.random() * canvas.height
          break
        case 2:
          x = Math.random() * canvas.width
          y = canvas.height + 30
          break
        case 3:
          x = -30
          y = Math.random() * canvas.height
          break
      }

      gameState.enemies.push({
        x,
        y,
        radius: 15,
        speed: 80 + Math.random() * 40,
        hp: 50,
        maxHp: 50,
        damage: 10,
        wobbleOffset: Math.random() * Math.PI * 2,
        wobbleSpeed: 3 + Math.random() * 2,
        deathTimer: 0,
        deathScale: 1,
      })
    }

    const spawnCoin = (x, y) => {
      gameState.coins.push({
        x,
        y,
        radius: 8,
        value: 1,
        bounceOffset: Math.random() * Math.PI * 2,
        pickupTimer: 0,
        pickupScale: 1,
      })
    }

    const distance = (x1, y1, x2, y2) => {
      return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)
    }

    const normalize = (x, y) => {
      const len = Math.sqrt(x * x + y * y)
      if (len === 0) return { x: 0, y: 0 }
      return { x: x / len, y: y / len }
    }

    let lastTime = performance.now()

    const gameLoop = (currentTime) => {
      const deltaTime = (currentTime - lastTime) / 1000
      lastTime = currentTime

      if (gameState.isGameOver) {
        animationFrameRef.current = requestAnimationFrame(gameLoop)
        return
      }

      gameState.time += deltaTime
      gameState.player.breatheOffset += deltaTime * 3

      if (gameState.player.manualAttackCooldown > 0) {
        gameState.player.manualAttackCooldown -= deltaTime
      }

      if (gameState.player.attackFlashTimer > 0) {
        gameState.player.attackFlashTimer -= deltaTime
      }

      if (gameState.shakeTimer > 0) {
        gameState.shakeTimer -= deltaTime
      }

      let moveX = 0
      let moveY = 0

      if (keys.w || keys.ArrowUp) moveY -= 1
      if (keys.s || keys.ArrowDown) moveY += 1
      if (keys.a || keys.ArrowLeft) moveX -= 1
      if (keys.d || keys.ArrowRight) moveX += 1

      if (moveX !== 0 || moveY !== 0) {
        const normalized = normalize(moveX, moveY)
        gameState.player.velocityX = normalized.x
        gameState.player.velocityY = normalized.y
        gameState.player.x += normalized.x * gameState.player.speed * deltaTime
        gameState.player.y += normalized.y * gameState.player.speed * deltaTime

        gameState.player.x = Math.max(
          gameState.player.radius,
          Math.min(canvas.width - gameState.player.radius, gameState.player.x)
        )
        gameState.player.y = Math.max(
          gameState.player.radius,
          Math.min(canvas.height - gameState.player.radius, gameState.player.y)
        )
      } else {
        gameState.player.velocityX = 0
        gameState.player.velocityY = 0
      }

      gameState.spawnTimer += deltaTime
      if (gameState.spawnTimer >= gameState.spawnInterval) {
        spawnEnemy()
        gameState.spawnTimer = 0
        gameState.spawnInterval = Math.max(0.3, gameState.spawnInterval - 0.02)
      }

      for (let i = gameState.enemies.length - 1; i >= 0; i--) {
        const enemy = gameState.enemies[i]
        const dx = gameState.player.x - enemy.x
        const dy = gameState.player.y - enemy.y
        const normalized = normalize(dx, dy)

        enemy.x += normalized.x * enemy.speed * deltaTime
        enemy.y += normalized.y * enemy.speed * deltaTime

        const dist = distance(enemy.x, enemy.y, gameState.player.x, gameState.player.y)
        if (dist < enemy.radius + gameState.player.radius) {
          gameState.player.hp -= enemy.damage * deltaTime
          gameState.player.hitFlash = 0.2
          gameState.shakeTimer = 0.15
          gameState.shakeIntensity = 5

          if (gameState.player.hp <= 0) {
            gameState.player.hp = 0
            gameState.isGameOver = true
            setGameOver(true)
            onBackToMenu(gameState.coinsThisRun)
          }
        }

        if (enemy.hp <= 0 && enemy.deathTimer === 0) {
          enemy.deathTimer = 0.2
        }
      }

      gameState.attackCooldown -= deltaTime
      if (gameState.attackCooldown <= 0) {
        gameState.attackCooldown = gameState.player.attackInterval

        for (let i = gameState.enemies.length - 1; i >= 0; i--) {
          const enemy = gameState.enemies[i]
          const dist = distance(
            enemy.x,
            enemy.y,
            gameState.player.x,
            gameState.player.y
          )

          if (dist < gameState.player.attackRadius) {
            enemy.hp -= 25

            if (enemy.hp <= 0 && enemy.deathTimer === 0) {
              enemy.deathTimer = 0.2
              gameState.kills++
              if (Math.random() < 0.5) {
                spawnCoin(enemy.x, enemy.y)
              }
            }
          }
        }
      }

      for (let i = gameState.coins.length - 1; i >= 0; i--) {
        const coin = gameState.coins[i]
        const dist = distance(
          coin.x,
          coin.y,
          gameState.player.x,
          gameState.player.y
        )

        if (dist < coin.radius + gameState.player.radius && coin.pickupTimer === 0) {
          coin.pickupTimer = 0.15
          gameState.coinsThisRun += coin.value
        }
      }

      for (let i = gameState.enemies.length - 1; i >= 0; i--) {
        const enemy = gameState.enemies[i]
        if (enemy.deathTimer > 0) {
          enemy.deathTimer -= deltaTime
          enemy.deathScale = 1 + (0.2 - enemy.deathTimer) * 3
          if (enemy.deathTimer <= 0) {
            gameState.enemies.splice(i, 1)
          }
        }
      }

      for (let i = gameState.coins.length - 1; i >= 0; i--) {
        const coin = gameState.coins[i]
        if (coin.pickupTimer > 0) {
          coin.pickupTimer -= deltaTime
          coin.pickupScale = 1 + (0.15 - coin.pickupTimer) * 4
          if (coin.pickupTimer <= 0) {
            gameState.coins.splice(i, 1)
          }
        }
      }

      if (gameState.player.hitFlash > 0) {
        gameState.player.hitFlash -= deltaTime
      }

      ctx.fillStyle = '#0a0a0a'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.save()

      if (gameState.shakeTimer > 0) {
        const shakeX = (Math.random() - 0.5) * gameState.shakeIntensity
        const shakeY = (Math.random() - 0.5) * gameState.shakeIntensity
        ctx.translate(shakeX, shakeY)
      }

      if (gameState.player.attackFlashTimer > 0) {
        const pulse = Math.sin(gameState.time * 20) * 0.1 + 0.9
        ctx.strokeStyle = `rgba(100, 150, 255, ${0.7 * pulse})`
        ctx.lineWidth = 5
        ctx.beginPath()
        ctx.arc(
          gameState.player.x,
          gameState.player.y,
          gameState.player.attackRadius * 1.1,
          0,
          Math.PI * 2
        )
        ctx.stroke()
      } else {
        ctx.strokeStyle = 'rgba(100, 150, 255, 0.2)'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(
          gameState.player.x,
          gameState.player.y,
          gameState.player.attackRadius,
          0,
          Math.PI * 2
        )
        ctx.stroke()
      }

      for (const enemy of gameState.enemies) {
        const wobble = Math.sin(gameState.time * enemy.wobbleSpeed + enemy.wobbleOffset) * 2
        const scale = Math.sin(gameState.time * enemy.wobbleSpeed + enemy.wobbleOffset) * 0.1 + 1
        const radius = enemy.radius * scale * enemy.deathScale

        if (enemy.deathTimer > 0) {
          ctx.globalAlpha = enemy.deathTimer / 0.2
        }

        ctx.fillStyle = '#ff4444'
        ctx.beginPath()
        ctx.arc(enemy.x + wobble, enemy.y + wobble, radius, 0, Math.PI * 2)
        ctx.fill()

        ctx.globalAlpha = 1
      }

      for (const coin of gameState.coins) {
        const bounce = Math.sin(gameState.time * 3 + coin.bounceOffset) * 3
        const radius = coin.radius * coin.pickupScale

        if (coin.pickupTimer > 0) {
          ctx.globalAlpha = coin.pickupTimer / 0.15
        }

        ctx.fillStyle = '#ffd700'
        ctx.shadowColor = '#ffd700'
        ctx.shadowBlur = 10
        ctx.beginPath()
        ctx.arc(coin.x, coin.y + bounce, radius, 0, Math.PI * 2)
        ctx.fill()

        ctx.shadowBlur = 0
        ctx.globalAlpha = 1
      }

      const isMoving = gameState.player.velocityX !== 0 || gameState.player.velocityY !== 0
      let playerRadius = gameState.player.radius

      if (!isMoving) {
        const breathe = Math.sin(gameState.player.breatheOffset) * 1.5
        playerRadius += breathe
      }

      ctx.save()
      ctx.translate(gameState.player.x, gameState.player.y)

      if (isMoving) {
        const angle = Math.atan2(gameState.player.velocityY, gameState.player.velocityX)
        ctx.rotate(angle)
        const scaleX = 1.2
        const scaleY = 0.85
        ctx.scale(scaleX, scaleY)
      }

      if (gameState.player.hitFlash > 0) {
        ctx.fillStyle = '#ffffff'
      } else {
        ctx.fillStyle = gameState.player.color
      }

      ctx.beginPath()
      ctx.arc(0, 0, playerRadius, 0, Math.PI * 2)
      ctx.fill()

      ctx.restore()
      ctx.restore()

      setHp(Math.max(0, Math.floor(gameState.player.hp)))
      setTimeSurvived(gameState.time)
      setKills(gameState.kills)
      setCoinsThisRun(gameState.coinsThisRun)

      animationFrameRef.current = requestAnimationFrame(gameLoop)
    }

    animationFrameRef.current = requestAnimationFrame(gameLoop)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [onBackToMenu])

  const handlePlayAgain = () => {
    window.location.reload()
  }

  const handleBackToMenuClick = () => {
    onBackToMenu(coinsThisRun)
  }

  const handleSubmitScore = async () => {
    const name = playerName.trim() || 'Player'
    try {
      const response = await fetch('/api/ball/score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          score: kills,
          timeSeconds: Math.floor(timeSurvived)
        })
      })
      if (response.ok) {
        setScoreSubmitted(true)
      }
    } catch (error) {
      console.error('Failed to submit score:', error)
    }
  }

  const handleShowHighScores = async () => {
    try {
      const response = await fetch('/api/ball/scores?limit=10')
      const data = await response.json()
      setHighScores(data.scores || [])
      setShowHighScores(true)
    } catch (error) {
      console.error('Failed to fetch high scores:', error)
    }
  }

  return (
    <div className="game-screen">
      <div className="hud">
        <div className="hud-left">
          <div className="hp-container">
            <div className="hp-label">HP</div>
            <div className="hp-bar-container">
              <div
                className="hp-bar-fill"
                style={{ width: `${(hp / maxHp) * 100}%` }}
              />
            </div>
            <div className="hp-text">{hp} / {maxHp}</div>
          </div>
        </div>
        <div className="hud-right">
          <div className="hud-stat">
            <span className="stat-label">Time</span>
            <span className="stat-value">{timeSurvived.toFixed(1)}s</span>
          </div>
          <div className="hud-stat">
            <span className="stat-label">Kills</span>
            <span className="stat-value">{kills}</span>
          </div>
          <div className="hud-stat coin-stat">
            <span className="coin-icon"></span>
            <span className="stat-value">{coinsThisRun}</span>
          </div>
          <button className="back-button" onClick={handleBackToMenuClick}>
            Back to Menu
          </button>
        </div>
      </div>
      <canvas ref={canvasRef} id="gameCanvas" />
      {gameOver && (
        <div className="game-over-overlay">
          <div className="game-over-card">
            <h2>Game Over</h2>
            <div className="game-over-stats">
              <p>Time Survived: {timeSurvived.toFixed(1)}s</p>
              <p>Kills: {kills}</p>
              <p>Coins Collected: {coinsThisRun}</p>
            </div>

            {!scoreSubmitted && (
              <div className="score-submit">
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  maxLength={20}
                  className="name-input"
                />
                <button onClick={handleSubmitScore} className="submit-score-btn">
                  Submit Score
                </button>
              </div>
            )}

            {scoreSubmitted && (
              <p className="score-submitted-msg">Score submitted!</p>
            )}

            <div className="game-over-buttons">
              <button onClick={handleShowHighScores}>High Scores</button>
              <button onClick={handlePlayAgain}>Play Again</button>
              <button onClick={handleBackToMenuClick}>Back to Menu</button>
            </div>
          </div>
        </div>
      )}

      {showHighScores && (
        <div className="game-over-overlay">
          <div className="game-over-card">
            <h2>High Scores</h2>
            <div className="high-scores-list">
              {highScores.length === 0 ? (
                <p>No scores yet. Be the first!</p>
              ) : (
                <table className="scores-table">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Name</th>
                      <th>Kills</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {highScores.map((score, index) => (
                      <tr key={score.id}>
                        <td>{index + 1}</td>
                        <td>{score.name}</td>
                        <td>{score.score}</td>
                        <td>{score.timeSeconds}s</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <div className="game-over-buttons">
              <button onClick={() => setShowHighScores(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BallGamePage
