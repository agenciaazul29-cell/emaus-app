/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IntroScreen } from "./components/screens/IntroScreen";
import { LetterScreen } from "./components/screens/LetterScreen";
import { InvitationScreen } from "./components/screens/InvitationScreen";

type Screen = "intro" | "inscribed" | "not-inscribed";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("intro");

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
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
            <IntroScreen onChoice={(choice) => navigateTo(choice === "inscribed" ? "inscribed" : "not-inscribed")} />
          </motion.div>
        )}

        {currentScreen === "inscribed" && (
          <motion.div
            key="inscribed"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="h-full w-full overflow-auto bg-emaus-beige"
          >
            <LetterScreen onBack={() => navigateTo("intro")} />
          </motion.div>
        )}

        {currentScreen === "not-inscribed" && (
          <motion.div
            key="not-inscribed"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="h-full w-full overflow-auto bg-white"
          >
            <InvitationScreen onBack={() => navigateTo("intro")} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

