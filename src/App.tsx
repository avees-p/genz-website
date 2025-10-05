import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import AppRoutes from "./routes/AppRoutes";
import { Hero } from "./components/Hero";
import { motion } from "motion/react";


const App = () => {
  return (
    <motion.div initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="text-center lg:text-left">
    <div className="min-h-screen">

        <Header />

        <Hero />
      <main>
        <AppRoutes />
      </main>
        <Footer />
    </div>
      </motion.div>
  )
}

export default App