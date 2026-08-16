import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FileExplorer from "./FileExplorer";
import Terminal from "../components/Terminal";

export default function Home() {
  const greetings = [
    "Hello Humans",
    "नमस्ते मानवहरू",
    "Hola Humanos",
    "Bonjour Humains",
    "Ciao Umani",
    "Hallo Menschen",
    "Olá Humanos",
    "こんにちは 人間たち",
    "안녕하세요 인간들",
    "你好 人类",
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % greetings.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 flex gap-6 h-9/12 justify-center items-center">
      <div className=" flex-[0.8]">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-green-400">
              {greetings[index]}
            </h2>
          </motion.div>
        </AnimatePresence>

        {/* <span className="animate-pulse">█</span> */}
        <p className="text-gray-300"></p>
        <div className="bg-gray-900 p-4 rounded-md font-mono text-green-400">
          {/* Example terminal-like box */}
          <p>&gt; Hello, welcome to my terminal portfolio!</p>
          <p>&gt; Type 'help' to see available commands.</p>
        </div>
      </div>
      <div className="flex-[1.5] justify-center items-center flex h-full">
        <Terminal />
      </div>
    </div>
  );
}
