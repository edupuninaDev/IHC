import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
// import { Button } from "../components/ui/button";

const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, ...props }) => (
  <button
    {...props}
    className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition-colors"
  >
    {children}
  </button>
);

export default function MultisensoryApp() {
  const [scenario, setScenario] = useState<"neutro" | "relajante" | "sobrecarga">("neutro");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const triggerHaptics = (pattern: number | number[]) => {
    if (navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  };

  const runScenario = (type: "neutro" | "relajante" | "sobrecarga") => {
    setScenario(type);

    // Detener música anterior si existe
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }

    switch (type) {
      case "relajante":
        // Reproducir música relajante de fondo
        {
          const audio = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");
          audio.loop = true;
          audio.volume = 0.3;
          audio.play();
          audioRef.current = audio;
          triggerHaptics([200, 300, 200]);
          break;
        }
      case "sobrecarga":
        // Sonido breve y vibraciones intensas
        {
          const ctx = new (window.AudioContext || window.AudioContext)();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "square";
          osc.frequency.setValueAtTime(2000, ctx.currentTime);
          gain.gain.setValueAtTime(0.3, ctx.currentTime);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 1);
          osc.onended = () => ctx.close();
          triggerHaptics([500, 200, 500, 200, 500]);
          break;
        }
      default:
        triggerHaptics([]);
        break;
    }
  };

  const scenarioStyles: Record<string, string> = {
    neutro: "bg-gray-100 text-gray-800",
    relajante: "bg-gradient-to-r from-green-200 to-blue-200 text-green-900",
    sobrecarga: "bg-black text-red-600",
  };

  // Detener música al desmontar
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center p-6 transition-all duration-500 ${scenarioStyles[scenario]}`}
    >
      <motion.h1
        className="text-4xl font-bold mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Escenarios Multisensoriales
      </motion.h1>

      <div className="flex flex-wrap gap-4 mb-8">
        <Button onClick={() => runScenario("neutro")}>Neutro ⚪</Button>
        <Button onClick={() => runScenario("relajante")}>Relajante 🌿</Button>
        <Button onClick={() => runScenario("sobrecarga")}>Sobrecarga ⚡</Button>
      </div>

      <motion.div
        className="text-center max-w-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {scenario === "neutro" && <p>Modo neutro: interfaz limpia y sin estímulos adicionales.</p>}
        {scenario === "relajante" && <p>Modo relajante: colores suaves, música relajante y vibraciones tranquilas.</p>}
        {scenario === "sobrecarga" && <p>Modo sobrecarga: combinación intensa de estímulos visuales, auditivos y hápticos.</p>}
      </motion.div>
    </div>
  );
}