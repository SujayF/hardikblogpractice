import { motion, useScroll, useTransform } from "framer-motion";
import "./App.css";
import InstagramParentGrid from "./components/InstagramParentGrid";
import PdfPage from "./components/PdfPage";
import Header from "./pages/Header";
import Footer from "./pages/Footer";
import Hero from "./components/Hero";

function App() {
  const { scrollYProgress } = useScroll();

// Hero shrinks and fades out faster
const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.6]);
const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

// PdfPage enters sooner and completes quicker
const pdfScale = useTransform(scrollYProgress, [0.1, 0.2], [0.85, 1]);
const pdfOpacity = useTransform(scrollYProgress, [0.1, 0.2], [0, 1]);
const pdfTranslateY = useTransform(scrollYProgress, [0.1, 0.2], ["10%", "0%"]);






  return (
    <div className="app-div">
      <Header />

      {/* Transition section: Hero → PdfPage */}
      <div style={{ position: "relative", height: "200vh" }}>
        {/* Hero */}
        <motion.div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            scale: heroScale,
            opacity: heroOpacity,
            zIndex: 2,
          }}
        >
          <Hero />
        </motion.div>

        {/* PdfPage */}
        <motion.div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            scale: pdfScale,
            opacity: pdfOpacity,
            y: pdfTranslateY,   // ✅ starts slightly down, slides up
            zIndex: 1,
          }}
        >
          <PdfPage />
        </motion.div>
      </div>

      {/* Normal flow resumes */}
      <div className="some-div-insta">
        <InstagramParentGrid />
      </div>

      <Footer />
    </div>
  );
}

export default App;
