import { useEffect, useState, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { ArrowLeft, Gamepad2, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import WormCharacter from '../components/WormCharacter'
import WorldEffects from '../components/WorldEffects'
import {
  playSound,
  toggleBackgroundMusic,
  isMusicEnabled
} from '../services/soundService'
const WORLD_THEMES = {
  'Green Meadows': {
    background: 'bg-gradient-to-b from-emerald-950 via-green-950 to-[#080d18]',
    grid: 'bg-emerald-950/70 border-green-500/30',
    cell: 'bg-green-900/40',
    accent: 'text-lime-400',
    decoration: '🌿'
  },

  'Apple Forest': {
    background: 'bg-gradient-to-b from-green-950 via-emerald-950 to-[#080d18]',
    grid: 'bg-green-950/70 border-lime-500/30',
    cell: 'bg-green-900/50',
    accent: 'text-lime-300',
    decoration: '🌳'
  },

  'Desert Adventure': {
    background: 'bg-gradient-to-b from-amber-950 via-orange-950 to-[#080d18]',
    grid: 'bg-amber-950/70 border-orange-500/30',
    cell: 'bg-amber-900/30',
    accent: 'text-orange-300',
    decoration: '🏜️'
  },

  'Frozen Kingdom': {
    background: 'bg-gradient-to-b from-sky-950 via-blue-950 to-[#080d18]',
    grid: 'bg-blue-950/70 border-cyan-400/30',
    cell: 'bg-cyan-900/30',
    accent: 'text-cyan-300',
    decoration: '❄️'
  },

  'Lava World': {
    background: 'bg-gradient-to-b from-red-950 via-orange-950 to-[#080d18]',
    grid: 'bg-red-950/70 border-red-500/30',
    cell: 'bg-red-900/30',
    accent: 'text-red-300',
    decoration: '🌋'
  }
}

function GamePage() {

  const { id } = useParams()
  const navigate = useNavigate()

  const [level, setLevel] = useState(null)
  const [worm, setWorm] = useState([])
  const [apples, setApples] = useState([])
  const [direction, setDirection] = useState('RIGHT')
  const [score, setScore] = useState(0)
  const [moves, setMoves] = useState(0)
  const [applesCollected, setApplesCollected] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [loading, setLoading] = useState(true)

  const [gameStatus, setGameStatus] = useState('READY')
  const [wormExpression, setWormExpression] = useState('happy')
  const [savingProgress, setSavingProgress] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const [musicOn, setMusicOn] = useState(isMusicEnabled())

  const directions = {
    UP: { row: -1, col: 0 },
    DOWN: { row: 1, col: 0 },
    LEFT: { row: 0, col: -1 },
    RIGHT: { row: 0, col: 1 }
  }

  useEffect(() => {
    fetchLevel()
  }, [id])

  const fetchLevel = async () => {

    const token = localStorage.getItem('accessToken')

    if (!token) {
      navigate('/login')
      return
    }

    try {

      const previewMode =
        sessionStorage.getItem('previewWorlds') === 'true'

      const response = await axios.get(
        `http://127.0.0.1:8000/api/levels/${id}/${previewMode ? '?preview=true' : ''}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setLevel(response.data)
      setWorm(response.data.level_data.worm)
      setApples(response.data.level_data.apples || [])

    } catch (error) {

      console.error(error)
      navigate('/levels')

    } finally {
      setLoading(false)
    }
  }
  const saveProgress = async (finalScore, totalMoves, totalApples) => {

    const token = localStorage.getItem('accessToken')

    setSavingProgress(true)
    setSaveMessage('')

    try {

        const response = await axios.post(
        'http://127.0.0.1:8000/api/progress/complete/',
        {
            level_id: Number(id),
            score: finalScore,
            moves: totalMoves,
            apples_collected: totalApples
        },
        {
            headers: {
            Authorization: `Bearer ${token}`
            }
        }
        )

        setSaveMessage('Progress saved successfully!')

        console.log('Saved progress:', response.data)

    } catch (error) {

        console.error('Progress saving failed:', error)

        setSaveMessage(
        error.response?.data?.error || 'Unable to save progress.'
        )

    } finally {

        setSavingProgress(false)

    }
}

 const moveWorm = useCallback((newDirection) => {

  if (
  gameOver ||
  gameStatus === 'COMPLETED' ||
  !level ||
  worm.length === 0
) return

  const oppositeDirections = {
    UP: 'DOWN',
    DOWN: 'UP',
    LEFT: 'RIGHT',
    RIGHT: 'LEFT'
  }

  if (oppositeDirections[direction] === newDirection) return

  const movement = directions[newDirection]

  const newHead = {
    row: worm[0].row + movement.row,
    col: worm[0].col + movement.col
  }

  const walls = level.level_data.walls || []

  const hitWall = walls.some(
    wall => wall.row === newHead.row && wall.col === newHead.col
  )

  const hitBoundary =
    newHead.row < 0 ||
    newHead.col < 0 ||
    newHead.row >= level.grid_rows ||
    newHead.col >= level.grid_columns

  const appleIndex = apples.findIndex(
    apple => apple.row === newHead.row && apple.col === newHead.col
  )

  const eatingApple = appleIndex !== -1
  const portal = level.level_data.portal

const allApplesCollected =
  apples.length === 0 || (apples.length === 1 && eatingApple)

const reachedPortal =
  newHead.row === portal.row &&
  newHead.col === portal.col

if (reachedPortal && !allApplesCollected) {
  return
}

  const bodyToCheck = eatingApple ? worm : worm.slice(0, -1)

  const hitBody = bodyToCheck.some(
    segment => segment.row === newHead.row && segment.col === newHead.col
  )

  if (hitWall || hitBoundary || hitBody) {
    setGameOver(true)
    setGameStatus('GAME OVER')
    setWormExpression('dizzy')
    return
  }
  let updatedWorm

  if (eatingApple) {

    // Keep the complete previous body to increase its length.
    updatedWorm = [
      newHead,
      ...worm
    ]

    // Remove the collected apple.
    setApples(previous =>
        previous.filter((_, index) => index !== appleIndex)
    )
    // Play apple collection sound.
    playSound('apple')

    // Increase collected apple count.
    setApplesCollected(previous => previous + 1)
    const collectedApple = apples[appleIndex]

    // Play eating animation
    setWormExpression('eating')

    // Return to the normal expression after chewing
    setTimeout(() => {
      setWormExpression(
        collectedApple.type === 'golden' ? 'excited' : 'happy'
      )
    }, 600)

    // Increase score.
    setScore(previous => previous + 10)
      } else {

        // Normal movement: remove the last segment.
        updatedWorm = [
          newHead,
          ...worm.slice(0, -1)
        ]

      }

    setWorm(updatedWorm)
    setDirection(newDirection)

    setMoves(previous => previous + 1)

    if (reachedPortal && allApplesCollected) {

      setGameStatus('COMPLETED')
      setWormExpression('victory')
      playSound('levelComplete')
      

      const finalMoves = moves + 1

      saveProgress(
        score + (eatingApple ? 10 : 0),
        finalMoves,
        applesCollected + (eatingApple ? 1 : 0)
      )

    }
    else {
      setGameStatus('PLAYING')
    }
    }, [worm, direction, gameOver, level, apples])

  useEffect(() => {

    const handleKeyDown = (event) => {

      const keyMap = {
        ArrowUp: 'UP',
        ArrowDown: 'DOWN',
        ArrowLeft: 'LEFT',
        ArrowRight: 'RIGHT',
        w: 'UP',
        s: 'DOWN',
        a: 'LEFT',
        d: 'RIGHT',
        W: 'UP',
        S: 'DOWN',
        A: 'LEFT',
        D: 'RIGHT'
      }

      const newDirection = keyMap[event.key]

      if (newDirection) {
        event.preventDefault()
        moveWorm(newDirection)
      }

    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }

  }, [moveWorm])

  const restartGame = () => {

  if (!level) return

  setWorm(level.level_data.worm)

  setApples(level.level_data.apples || [])

  setDirection('RIGHT')

  setScore(0)

  setMoves(0)

  setGameOver(false)

  setGameStatus('READY')
  setApplesCollected(0)
  setWormExpression('happy')

}

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080d18] flex items-center justify-center text-lime-400">
        Loading Game...
      </div>
    )
  }

  if (!level) return null

  const gameData = level.level_data
  const currentWorld = WORLD_THEMES[level.world] || WORLD_THEMES['Green Meadows']

  return (

    <div className={`relative min-h-screen ${currentWorld.background} text-white transition-colors duration-700 overflow-hidden`}>

      <WorldEffects world={level.world} />
      <nav className="flex items-center justify-between px-6 py-5 border-b border-slate-800">

        <button
          onClick={() => navigate('/levels')}
          className="flex items-center gap-2 text-slate-400"
        >
          <ArrowLeft size={20} />
          Back to Levels
        </button>

        <div className="flex items-center gap-2">
          <Gamepad2 className="text-lime-400" />
          <span className="font-bold">APPLE WORM ADVENTURE</span>
        </div>

        <button
          onClick={() => {
            const enabled = toggleBackgroundMusic()
            setMusicOn(enabled)
          }}
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-lime-400"
        >
          {musicOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
          <span>{musicOn ? 'Music ON' : 'Music OFF'}</span>
        </button>

      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-5 py-10">

        <div className="text-center mb-8">

          <p className="text-lime-400 font-semibold">
            LEVEL {level.level_number}
          </p>

          <div className="flex items-center justify-center gap-3 mt-2">

            <span className="text-3xl">
              {currentWorld.decoration}
            </span>

            <h1 className="text-3xl font-bold">
              {level.title}
            </h1>

            <span className={`text-sm font-bold ${currentWorld.accent}`}>
              {level.world}
            </span>

          </div>

        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">

          <StatCard title="Score" value={score} />
          <StatCard title="Moves" value={moves} />
          <StatCard title="Move Limit" value={level.move_limit} />

        </div>

        <div className="flex justify-center">

          <div
            className={`grid gap-1 ${currentWorld.grid} border p-3 rounded-2xl shadow-2xl transition-colors duration-700`}
            style={{
              gridTemplateColumns: `repeat(${level.grid_columns}, minmax(0, 1fr))`,
              width: 'min(90vw, 520px)',
              aspectRatio: `${level.grid_columns} / ${level.grid_rows}`
            }}
          >

            {Array.from({
              length: level.grid_rows * level.grid_columns
            }).map((_, index) => {

              const row = Math.floor(index / level.grid_columns)
              const col = index % level.grid_columns

              const wormIndex = worm.findIndex(
                segment => segment.row === row && segment.col === col
              )

              const isWorm = wormIndex !== -1

              const isApple = apples.some(
                apple => apple.row === row && apple.col === col
              )

              const isPortal =
                gameData.portal?.row === row &&
                gameData.portal?.col === col

              const isWall = gameData.walls?.some(
                wall => wall.row === row && wall.col === col
              )

              return (

                <div
                  key={index}
                  className={`flex items-center justify-center rounded-md text-lg sm:text-2xl
                    ${isWorm ? 'bg-lime-400/20' : ''}
                    ${isApple ? 'bg-red-400/10' : ''}
                    ${isPortal ? 'bg-purple-400/20' : ''}
                    ${isWall ? 'bg-slate-600' : currentWorld.cell}
                  `}
                >

                  {isWorm ? (
                    <WormCharacter
                      isHead={wormIndex === 0}
                      direction={direction}
                      expression={wormExpression}
                      size={36}
                    />
                  ) : isApple ? (
                    '🍎'
                  ) : isPortal ? (
                    '🌀'
                  ) : isWall ? (
                    '🧱'
                  ) : ''}
                </div>

              )

            })}

          </div>

        </div>

        <div className="text-center mt-7">

          <p className="text-slate-400 text-sm">
            Use Arrow Keys or WASD to move your worm.
          </p>

          <button
            onClick={() => {
              playSound('click')
              restartGame()
            }}
            className="mt-5 bg-lime-400 text-slate-950 font-bold px-6 py-3 rounded-xl flex items-center gap-2 mx-auto"
          >
            <RotateCcw size={18} />
            Restart Game
          </button>

          {gameOver && (

            <div className="mt-6 bg-red-500/10 border border-red-500/30 rounded-xl p-5">

              <h2 className="text-2xl font-bold text-red-400">
                GAME OVER
              </h2>

              <p className="text-slate-400 mt-2">
                Your worm collided with an obstacle!
              </p>

              <button
                onClick={restartGame}
                className="mt-4 bg-red-500 text-white px-6 py-2 rounded-lg"
              >
                Try Again
              </button>

            </div>

          )}
          {gameStatus === 'COMPLETED' && (

            <div className="mt-8 bg-lime-400/10 border border-lime-400/30 rounded-2xl p-8 text-center">

                <div className="text-5xl mb-4">
                🏆
                </div>

                <h2 className="text-3xl font-bold text-lime-400">
                LEVEL COMPLETED!
                </h2>

                <p className="text-slate-300 mt-3">
                Congratulations! You reached the portal.
                </p>
                <p className="mt-3 text-sm text-lime-400">
                  {savingProgress
                    ? 'Saving your progress...'
                    : saveMessage}
                </p>

                <div className="grid grid-cols-2 gap-4 mt-6">

                <div className="bg-[#111a2b] rounded-xl p-4">
                    <p className="text-slate-400 text-sm">Final Score</p>
                    <h3 className="text-2xl font-bold">{score}</h3>
                </div>

                <div className="bg-[#111a2b] rounded-xl p-4">
                    <p className="text-slate-400 text-sm">Total Moves</p>
                    <h3 className="text-2xl font-bold">{moves}</h3>
                </div>

                </div>

                <button
                onClick={() => navigate('/levels')}
                className="mt-7 bg-lime-400 text-slate-950 font-bold px-7 py-3 rounded-xl"
                >
                Back to Levels
                </button>

            </div>

            )}

        </div>

      </main>

    </div>
  )
}

function StatCard({ title, value }) {

  return (
    <div className="bg-[#111a2b] border border-slate-800 rounded-xl p-4 text-center">
      <p className="text-slate-400 text-sm">{title}</p>
      <h3 className="text-2xl font-bold mt-2">{value}</h3>
    </div>
  )
}

export default GamePage