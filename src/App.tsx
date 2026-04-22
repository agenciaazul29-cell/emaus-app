/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IntroScreen } from "./components/screens/IntroScreen";
import { LetterScreen } from "./components/screens/LetterScreen";
import { InvitationScreen } from "./components/screens/InvitationScreen";

type Screen = "intro" | "letter" | "thanks";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("intro");

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleInscribe = () => {
    window.open("https://forms.gle/c5MVLWQxhibxZDhp8", "_blank");
    navigateTo("thanks");
  };

  return (
    <div className="relative font-sans h-[100dvh] w-full overflow-hidden">
      <AnimatePresence mode="wait">
        {currentScreen === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="h-full w-full"
          >
            <IntroScreen onStart={() => navigateTo("letter")} />
          </motion.div>
        )}

        {currentScreen === "letter" && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="h-full w-full overflow-auto bg-emaus-beige"
          >
            <LetterScreen onBack={() => navigateTo("intro")} onInscribe={handleInscribe} />
          </motion.div>
        )}

        {currentScreen === "thanks" && (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="h-full w-full bg-emaus-beige"
          >
            <InvitationScreen onBack={() => navigateTo("intro")} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

