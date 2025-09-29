import React from "react";
import logo from "../assets/2498755.jpg"; // replace with your logo

const Header: React.FC = () => {
  
  const handleScrollToEnquiry = () => {
    const form = document.getElementById("enquiry-form");
    if (form) {
      // center the form in the viewport
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      
      
    }
  };

  return (
   <header
  style={{
    display: "flex",
    alignItems: "center",      // vertically center items
    width: "100vw",
    justifyContent: "space-around",
    padding: "5px 30px",
    background: "#fff",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 100,
    backgroundColor:"rgba(39, 36, 36, 0.1)"
  }}
>
  <img src={logo} alt="Logo" style={{ height: "40px" }} />
  <p style={{ margin: 0, fontWeight: 500, cursor: "pointer", color: "white" }} onClick={handleScrollToEnquiry} >get in touch!</p>
</header>


  );
};

export default Header;
