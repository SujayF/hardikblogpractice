import React from "react";
import PlanePath from "./PlanePath";

const Hero = () => {
  return (
    <div
      className="hero-bg"
      style={{
        position: "relative",
        height: "100vh",
        backgroundImage: "url('/hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* plane overlay */}
      <PlanePath />

      {/* hero text */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          color: "white",
          fontSize: "3rem",
          fontWeight: "bold",
          textShadow: "2px 2px 6px rgba(0,0,0,0.4)",
        }}
      >
        Welcome
      </div>
    </div>
  );
};

export default Hero;
