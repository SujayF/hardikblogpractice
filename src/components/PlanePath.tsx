import React, {useEffect,useState} from "react";
import plane from "/plane.png";

const PlanePath = () => {

    const [showPlane, setShowPlane] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowPlane(false), 9000); // 8s duration
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ height: "100vh", position: "absolute", inset: 0 }}>
      <svg width="100%" height="100%" viewBox="0 0 1000 600">
        <path
          id="flightPath"
          d="M 0 300 C 300 100, 600 500, 1000 300"
          fill="none"
          stroke="transparent"
        />
        {/* <image href={plane} width="120" height="120">
  <animateMotion dur="8s" repeatCount="1" rotate="auto">
    <mpath href="#flightPath" />
  </animateMotion>
</image> */}

{showPlane && (
  <image href={plane} width="120" height="120">
    <animateMotion dur="8s" repeatCount="1" rotate="auto" fill="freeze">
      <mpath href="#flightPath" />
    </animateMotion>
  </image>
)}


      </svg>
    </div>
  );
};


export default PlanePath;
