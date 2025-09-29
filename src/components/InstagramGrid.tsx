import { useEffect } from "react";
import { motion } from "framer-motion";

interface InstagramGridProps {
  url: string;
}



const InstagramGrid: React.FC<InstagramGridProps> = ({ url }) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = () => {
      // @ts-ignore
      if (window.instgrm) {
        // @ts-ignore
        window.instgrm.Embeds.process();
      }
    };
    document.body.appendChild(script);
  }, [url]); // re-run if url changes

  return (
    <motion.div
      className="insta-card"
      whileHover={{ scale: 1.20 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        overflow: "hidden",
        maxWidth: "400px",
        maxHeight: "600px",
        margin: "1rem auto",
        height: "auto",
        borderRadius: "20px",
        padding: "10px",
        background: "#fff",
      }}
    >
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={url}
        data-instgrm-version="14"
        style={{ margin: 0, padding: 0 }}
      ></blockquote>
    </motion.div>
  );
};

export default InstagramGrid;
