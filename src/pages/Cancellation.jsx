import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Cancellation = () => {
  return (
    <>
      <Navbar />
      <section className="about">
        <h1>Refund & Cancellation Policy | Official HSRP</h1>
        <p>
          At Official HSRP, we are committed to providing you with a smooth and
          secure experience when you book your HSRP online. Our team works
          diligently to process each order accurately and efficiently. However,
          in rare cases where issues arise, we offer a clear and transparent
          refund and cancellation policy.
        </p>
        <h2 style={{marginTop:"1rem"}}>Eligibility for Refund</h2>
        <p>You may request a refund under the following condition:</p>
        <p>
          If your HSRP number plate is not delivered within 28 days of
          successful booking, you are eligible to apply for a refund.
        </p>
        <p>
          Refunds will only be considered if the HSRP plate has not been
          delivered. Once the plate has been produced or dispatched, refund
          requests will not be accepted.
        </p>
        <h2 style={{marginTop:"1rem"}}>Cancellation Policy</h2>
        <p>
          If you notice an error in your booking details (such as registration
          number, vehicle type, etc.), you must:
        </p>
        <p>Contact us within 4 hours of placing the order.</p>
        <p>
          Reach us via WhatsApp or email with the subject line “HSRP
          Cancellation Request.”
        </p>
        <p>
          After 4 hours, no cancellations will be accepted, and the booking will
          be processed as submitted.
        </p>
        <h2 style={{marginTop:"1rem"}}>How to Apply for a Refund</h2>
        <p>To apply for a refund:</p>
        <ul>
          <li>
            Ensure that 28 days have passed since your booking and you have not
            received the HSRP plate.
          </li>
          <li>Send a refund request via email or WhatsApp, including:</li>
          <li>* Order ID</li>
          <li>* Vehicle Registration Number</li>
          <li>* Proof of Payment or Receipt</li>
        </ul>
        <p>Your refund request will be reviewed by our support team.</p>
        <h2 style={{marginTop:"1rem"}}>Refund Timeline</h2>
        <p>
          If your request meets the eligibility criteria, your refund will be
          initiated within 21 business days from the date of approval.
        </p>
      </section>

      <Footer />
    </>
  );
};

export default Cancellation;
