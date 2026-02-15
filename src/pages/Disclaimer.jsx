import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Disclaimer = () => {
  return (
    <>
      <Navbar />
      <section className="about">
        
        <h1>Disclaimer – Official HSRP | hsrp number plate online</h1>
        <p>
          Official HSRP is an independent online service provider offering
          assistance with HSRP (High Security Registration Plate) booking and
          registration. We are not affiliated with any government authority,
          RTO, or official transport department. Our aim is to simplify the HSRP
          application process by providing a user-friendly platform for online
          registration and support.
        </p>
        <p style={{marginTop:"10px"}}>
          While we make every effort to ensure that the information provided on
          this website is accurate, timely, and up to date, we do not make any
          representations or warranties regarding the completeness, reliability,
          or suitability of the content.
        </p>
        <p style={{marginTop:"10px"}}>
          By using our services, you acknowledge and agree that Official HSRP
          shall not be held liable for any direct or indirect loss, delay, or
          damages resulting from the use of this website or reliance on the
          information provided. Users are strongly encouraged to verify any
          details or updates with official government sources or authorized HSRP
          vendors when necessary.
        </p>
        <p style={{marginTop:"10px"}}>
          Your use of this portal signifies your acceptance of this disclaimer
          and agreement to our terms of service.
        </p>
        <p style={{marginTop:"10px"}}>If you have any questions or concerns, please feel free to Contact Us

</p>
      </section>
      <Footer />
    </>
  );
};

export default Disclaimer;
