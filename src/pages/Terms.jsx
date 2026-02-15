import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Terms = () => {
  return (
    <>
      <Navbar />
      <section className="about">
        <h1>Terms & Conditions | Official HSRP</h1>
        <p>
          Welcome to Official HSRP — your trusted platform to book HSRP number
          plates online. By accessing or using our website
          (www.parivahanportal.in), you agree to be legally bound by the
          following terms and conditions. Please read them carefully.
        </p>
        <h2 style={{ marginTop: "1rem" }}>1. User Responsibility</h2>
        <p>By using our portal, you acknowledge that:</p>
        <p>
          You are solely responsible for the accuracy of the details submitted
          during the HSRP registration process.
        </p>
        <p>
          Information such as vehicle registration number, chassis number,
          engine number, and personal contact details must be correct and up to
          date.
        </p>
        <p>
          Incorrect or false information may result in booking failure or delays
          for which Official HSRP will not be liable.
        </p>
        <h2 style={{ marginTop: "1rem" }}>2. Booking Availability</h2>
        <p>By using our portal, you acknowledge that:</p>
        <p>
          HSRP booking and appointment slots are subject to availability and may
          vary depending on your state transport department’s guidelines.
        </p>
        <p>
          We do our best to provide real-time access to slot availability but
          cannot guarantee exact delivery or installation times.
        </p>
        <h2 style={{ marginTop: "1rem" }}>3. Prohibited Use</h2>
        <p>By using our portal, you acknowledge that:</p>
        <p>
          Any misuse, fraudulent activity, or unauthorized access to the
          platform is strictly prohibited.
        </p>
        <p>
          Use of bots, fake identities, or attempts to exploit system
          vulnerabilities may result in termination of access and potential
          legal action.
        </p>
      </section>
      <Footer />
    </>
  );
};

export default Terms;
