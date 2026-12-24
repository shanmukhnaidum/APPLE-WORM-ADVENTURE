import { Link } from 'react-router-dom'
import {
  Gamepad2,
  Trophy,
  Zap,
  Star,
  ArrowRight,
  Sparkles,
  Play
} from 'lucide-react'

function LandingPage() {

  return (
    <div className="min-h-screen bg-[#080D19] text-white overflow-hidden">

      {/* NAVBAR */}

      <nav className="flex items-center justify-between px-8 md:px-16 py-6 border-b border-white/10">

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/20">
            <Gamepad2 size={25} className="text-black" />
          </div>

          <h1 className="text-xl font-extrabold tracking-wide">
            APPLE <span className="text-green-400">WORM</span>
          </h1>

        </div>

        <div className="hidden md:flex items-center gap-10 text-gray-300">

          <a href="#home" className="hover:text-green-400 transition">Home</a>
          <a href="#features" className="hover:text-green-400 transition">Features</a>
          <a href="#about" className="hover:text-green-400 transition">About</a>

        </div>

        <div className="flex items-center gap-3">

          <Link
            to="/login"
            className="hidden sm:block px-5 py-2.5 text-gray-300 hover:text-white transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="px-6 py-3 rounded-xl bg-green-400 text-black font-bold hover:bg-green-300 transition shadow-lg shadow-green-500/20"
          >
           Register
          </Link>

        </div>

      </nav>


      {/* HERO SECTION */}

      <section
        id="home"
        className="relative px-8 md:px-16 py-24 md:py-36 flex flex-col items-center text-center"
      >

        <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-[120px]"></div>

        <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-[120px]"></div>

        <div className="relative z-10">

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-green-400/30 bg-green-400/10 text-green-400 text-sm mb-8">

            <Sparkles size={16} />

            THE ULTIMATE PUZZLE ADVENTURE

          </div>


          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight">

            THINK FAST.
            <br />

            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-emerald-400 to-lime-300">
              GROW BIGGER.
            </span>

            <br />

            WIN SMARTER.

          </h1>


          <p className="max-w-2xl mx-auto mt-8 text-gray-400 text-lg md:text-xl leading-relaxed">

            Enter a world of challenging puzzles. Guide your worm,
            collect magical apples, overcome obstacles and discover
            the perfect path to victory.

          </p>


          <div className="flex flex-col sm:flex-row justify-center gap-5 mt-10">

            <Link
              to="/register"
              className="group flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-green-400 text-black font-bold text-lg hover:bg-green-300 transition shadow-xl shadow-green-500/20"
            >

              Start Adventure

              <ArrowRight className="group-hover:translate-x-1 transition" />

            </Link>


            <a
              href="#features"
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 transition font-semibold"
            >

              <Play size={19} />

              Explore Game

            </a>

          </div>


          {/* GAME STATS */}

          <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto mt-20">

            <div>
              <h2 className="text-3xl font-bold text-green-400">50+</h2>
              <p className="text-gray-500 text-sm mt-2">Levels</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-400">∞</h2>
              <p className="text-gray-500 text-sm mt-2">Challenges</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-400">100%</h2>
              <p className="text-gray-500 text-sm mt-2">Adventure</p>
            </div>

          </div>

        </div>

      </section>


      {/* FEATURES SECTION */}

      <section id="features" className="px-8 md:px-16 py-24 bg-[#0C1322]">

        <div className="text-center mb-16">

          <p className="text-green-400 font-semibold tracking-widest text-sm">
            GAME FEATURES
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            More Than Just A Puzzle
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl mx-auto">
            Every move matters. Every apple counts. Every level
            brings a new adventure.
          </p>

        </div>


        <div className="grid md:grid-cols-3 gap-7">

          <FeatureCard
            icon={<Gamepad2 size={30} />}
            title="Challenging Gameplay"
            description="Solve exciting grid puzzles, control your worm and discover the perfect route."
          />

          <FeatureCard
            icon={<Trophy size={30} />}
            title="Rewards & Achievements"
            description="Collect rewards, earn coins, unlock achievements and climb the leaderboard."
          />

          <FeatureCard
            icon={<Zap size={30} />}
            title="Powerful Boosters"
            description="Use hints, boosters and special abilities to overcome difficult challenges."
          />

        </div>

      </section>


      {/* ABOUT SECTION */}

      <section id="about" className="px-8 md:px-16 py-24 text-center">

        <div className="max-w-3xl mx-auto">

          <Star className="mx-auto text-green-400 mb-6" size={40} />

          <h2 className="text-4xl md:text-5xl font-bold">
            Ready For The Challenge?
          </h2>

          <p className="text-gray-400 text-lg mt-6 leading-relaxed">
            Your adventure begins here. Create your account,
            explore new levels and become a puzzle master.
          </p>

          <Link
            to="/register"
            className="inline-flex items-center gap-3 mt-10 px-9 py-4 rounded-xl bg-green-400 text-black font-bold hover:bg-green-300 transition"
          >
            Join The Adventure
            <ArrowRight size={20} />
          </Link>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="border-t border-white/10 px-8 md:px-16 py-8 flex flex-col md:flex-row justify-between items-center gap-4">

        <h2 className="font-bold tracking-wide">
          APPLE <span className="text-green-400">WORM</span> ADVENTURE
        </h2>

        <p className="text-gray-500 text-sm">
          © 2026 Apple Worm Adventure. All rights reserved.
        </p>

      </footer>

    </div>
  )
}


function FeatureCard({ icon, title, description }) {

  return (

    <div className="group p-8 rounded-2xl border border-white/10 bg-[#111B2D] hover:border-green-400/50 hover:-translate-y-2 transition duration-300">

      <div className="w-14 h-14 rounded-xl bg-green-400/10 text-green-400 flex items-center justify-center mb-6 group-hover:bg-green-400 group-hover:text-black transition">

        {icon}

      </div>

      <h3 className="text-xl font-bold mb-4">
        {title}
      </h3>

      <p className="text-gray-400 leading-relaxed">
        {description}
      </p>

    </div>

  )

}


export default LandingPage