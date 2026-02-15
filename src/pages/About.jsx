import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => {
  return (
    <>
      <Navbar />
      <section className="about">
        <h1>About Us</h1>
        <h2>Who We Are</h2>
        <p>
          At Buland Auto-Tech, we are passionate about road safety and smart
          transportation solutions. With years of experience in civil
          construction and modern vehicle services, we have expanded into
          providing High Security Registration Plates (HSRP) across Delhi NCR
          and beyond.
        </p>
        <p>
          Our mission is simple: make roads safer, smarter, and more reliable
          for every commuter, family, and business.
        </p>
        <h2 style={{marginTop:"1rem"}}>Our Vision</h2>
        <p>
          We envision a world where every vehicle is secure, identifiable, and
          connected—making traffic enforcement, accident prevention, and urban
          mobility efficient and reliable. Through HSRP and digital road safety
          initiatives, we aim to bridge the gap between traditional vehicle
          management and the future of smart transportation.
        </p>
        <h2  style={{marginTop:"1rem"}}>Our Mission</h2>
        <p>
          {" "}
          We envision a world where every vehicle is secure, identifiable, and
          connected—making traffic enforcement, accident prevention, and urban
          mobility efficient and reliable. Through HSRP and digital road safety
          initiatives, we aim to bridge the gap between traditional vehicle
          management and the future of smart transportation.
        </p>
        <h2  style={{marginTop:"1rem"}}>Why Choose Us?</h2>
        <ul>
          <li>
            ✅ Authorized HSRP Vendor – Fully compliant with government
            regulations.
          </li>
          <li>
            ✅ Authorized HSRP Vendor – Fully compliant with government
            regulations.
          </li>
          <li>
            ✅ Authorized HSRP Vendor – Fully compliant with government
            regulations.
          </li>
          <li>
            ✅ Authorized HSRP Vendor – Fully compliant with government
            regulations.
          </li>
          <li>
            ✅ Authorized HSRP Vendor – Fully compliant with government
            regulations.
          </li>
        </ul>
        <h2  style={{marginTop:"1rem"}}>Join Us on Our Journey</h2>
        <p>
          We invite vehicle owners, government authorities, and businesses to
          partner with us in making India’s roads safer and smarter. Together,
          through innovation, technology, and responsible practices, we can
          transform urban mobility and road safety for generations to come.
        </p>
      </section>
      <Footer />
    </>
  );
};

export default About;
