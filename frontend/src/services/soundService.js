const sounds = {
  apple: new Audio('/sounds/apple.mp3'),
  click: new Audio('/sounds/click.mp3'),
  levelComplete: new Audio('/sounds/level-complete.mp3')
}

const backgroundMusic = new Audio('/sounds/background-music.mp3')

backgroundMusic.loop = true
backgroundMusic.volume = 0.25

let musicEnabled = true

export const playSound = (soundName) => {
  const sound = sounds[soundName]

  if (!sound) return

  sound.currentTime = 0

  sound.play().catch((error) => {
    console.log('Sound playback failed:', error)
  })
}

export const startBackgroundMusic = () => {
  if (!musicEnabled) return

  backgroundMusic.play().catch((error) => {
    console.log('Background music playback failed:', error)
  })
}

export const toggleBackgroundMusic = () => {
  musicEnabled = !musicEnabled

  if (musicEnabled) {
    startBackgroundMusic()
  } else {
    backgroundMusic.pause()
  }

  return musicEnabled
}

export const isMusicEnabled = () => musicEnabled