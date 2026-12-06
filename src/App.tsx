import "./App.css";
import { motion } from "motion/react";
import { Palette } from "lucide-react";
import { useTheme } from "./context/ThemeContext";

function App() {
  const { toggle } = useTheme();
  return (
    <main className="bg-bg-primary min-h-screen">
      <div className="flex flex-row items-center align-middle justify-between">
        <div className="text-4xl text-text-primary font-manrope p-16">
          Hi, I'm Rajarshi
        </div>
        <Palette className="mx-16 cursor-pointer text-text-primary" onClick={toggle} />
      </div>
      <motion.hr
        className="text-text-primary mx-4"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.1, duration: 0.3, ease: "easeInOut" }}
      />
      <div className="bg-bg-primary"></div>
    </main>
  );
}

export default App;
