import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import Navbar    from './components/Navbar';
import Hero      from './components/Hero';
import About     from './components/About';
import Skills    from './components/Skills';
import Experience from './components/Experience';
import Projects  from './components/Projects';
import Education from './components/Education';
import GitHub    from './components/GitHub';
import Contact   from './components/Contact';
import Footer    from './components/Footer';

/* ---- Loading Screen ---- */
function LoadingScreen({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1800);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] bg-dark-900 flex items-center justify-center"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-cyan 
                     flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-primary-500/30"
        >
          <span className="text-3xl font-black text-white">M</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-xl font-bold gradient-text mb-4">Mebit Dereje</h2>

          {/* Progress bar */}
          <div className="w-48 h-1 bg-dark-700 rounded-full overflow-hidden mx-auto">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
              className="h-full bg-gradient-to-r from-primary-500 to-accent-cyan rounded-full"
            />
          </div>
          <p className="text-xs text-slate-500 mt-2 font-mono">Loading portfolio...</p>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen key="loader" onDone={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="min-h-screen bg-dark-900">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <GitHub />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}
