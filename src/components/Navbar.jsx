import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {

  const Navigate = useNavigate();

  return (
    <header>
      <div className="left">
        <h2 onClick={()=>Navigate("/")} style={{cursor:"pointer"}}>Book My HSRP</h2>
      </div>
      <div className="right">
        <Link to={"/"}>Home</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/faq"}>Faq</Link>
      </div>
    </header>
  );
};

export default Navbar;
