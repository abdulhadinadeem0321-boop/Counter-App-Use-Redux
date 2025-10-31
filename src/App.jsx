import React, { useRef, useState } from "react";
import "./App.css";
import Counter from "./components/Counter";
import { motion } from "framer-motion";
import snowSound from "./assets/snow-sound.mp3";

function App() {
  const snowflakes = Array.from({ length: 30 });
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleSound = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
      audioRef.current.volume = 0.3; // Soft sound
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="app">
      {/* ❄️ Background snow */}
      <div className="snow-container">
        {snowflakes.map((_, i) => (
          <motion.span
            key={i}
            className="snowflake"
            initial={{
              y: -50,
              x: Math.random() * window.innerWidth,
              opacity: 0,
              scale: Math.random() * 0.6 + 0.4,
            }}
            animate={{
              y: [0, window.innerHeight + 100],
              opacity: [0.8, 1, 0.2],
              x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* 🎵 Audio element */}
      <audio ref={audioRef} src={snowSound} loop />

      {/* ❄️ Sound Toggle Button */}
      <motion.button
        className="sound-btn"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleSound}
      >
        {isPlaying ? "🔊 Snow Sound On" : "🔇 Snow Sound Off"}
      </motion.button>

      {/* Counter */}
      <Counter />
    </div>
  );
}

export default App;
