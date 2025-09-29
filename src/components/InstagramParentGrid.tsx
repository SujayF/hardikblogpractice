import { motion } from "framer-motion";
import InstagramGrid from "./InstagramGrid";
import "../App.css"; // if grid-container styles live here

const InstagramParentGrid: React.FC = () => {
  return (
    <motion.div
      className="grid-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <InstagramGrid url="https://www.instagram.com/p/DNwnYUzRFJb/?igsh=MXJkczU1YjcwejZxcg==" />
      <InstagramGrid url="https://www.instagram.com/p/DN0e5_jROPs/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" />
      <InstagramGrid url="https://www.instagram.com/p/DNw7-pyxJXL/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" />
      <InstagramGrid url="https://www.instagram.com/p/DNyHSvHxCMj/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" />
      <InstagramGrid url="https://www.instagram.com/p/DNyQBVAxI1d/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" />
      <InstagramGrid url="https://www.instagram.com/p/DNxhw6ERKwC/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==" />
      <InstagramGrid url="https://www.instagram.com/p/DNw1H79xBpq/?igsh=MWFyaDJ1MmlnaWk4NQ==" />
      <InstagramGrid url="https://www.instagram.com/p/DNwZr_UxEWe/?igsh=MWU3eXJ0bXp0NzVnMQ==" />
      <InstagramGrid url="https://www.instagram.com/p/DNwgjM3RCEN/?igsh=MTh5YXdxeGY2dGVsNA==" />
    </motion.div>
  );
};

export default InstagramParentGrid;
