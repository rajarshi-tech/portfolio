import "./App.css";
import { motion } from "motion/react";
import { Palette } from "lucide-react";
import { useTheme } from "./context/ThemeContext";

function App() {
  const { toggle } = useTheme();
  return (
    <main className="bg-bg-primary min-h-screen transition-all duration-200">
      <div className="flex flex-row items-center transition-all duration-200 align-middle justify-between">
        <div className="text-4xl text-text-primary transition-all duration-200 font-manrope p-16">
          Hi, I'm Rajarshi
        </div>
        <Palette className="mx-16 cursor-pointer transition-all duration-200 text-text-primary" onClick={toggle} />
      </div>
      <motion.hr
        className="text-text-primary mx-4 transition-all duration-200"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.1, duration: 0.3, ease: "easeInOut" }}
      />
      <div className="bg-bg-primary transition-all duration-200"></div>
    </main>
  );
}

export default App;
