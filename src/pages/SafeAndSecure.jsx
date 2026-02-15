import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const SafeAndSecure = () => {
  return (
    <>
      <Navbar />
      <section className="about">
        <h1>Safe & Secure Transactions | Official HSRP</h1>
        <p>
          At Official HSRP, your privacy and payment security are our highest
          priority. We understand how important it is for you to feel confident
          when you book your HSRP online, which is why we’ve implemented
          advanced measures to ensure that every transaction on our platform is
          safe, encrypted, and fraud-protected.
        </p>
        <h2 style={{marginTop:"1rem"}}>Secure Payment Technology</h2>
        <p>
          All payments made through our website are protected using SSL (Secure
          Socket Layer) encryption, which ensures that your information is
          securely transmitted between your device and our servers. This
          protects sensitive data like your card details, UPI information, and
          personal identifiers.
        </p>
        <h2  style={{marginTop:"1rem"}}>Trusted Payment Gateways</h2>
        <p>
          We work only with reliable and industry-certified payment gateways to
          process your transactions. These partners are known for their strong
          anti-fraud frameworks, giving you peace of mind with every HSRP plate
          booking.
        </p>
        <h2  style={{marginTop:"1rem"}}>No Data Stored on Servers</h2>
        <p>
          To further enhance your security, we do not store any sensitive
          payment details such as card numbers, CVV codes, or banking
          credentials on our servers. This eliminates the risk of unauthorized
          access to your financial data.
        </p>
        <h2  style={{marginTop:"1rem"}}>Regular Security Audits</h2>
        <p>
          Official HSRP is routinely scanned and tested through professional
          security audits to identify and fix vulnerabilities. Our website
          infrastructure is kept up-to-date to protect against evolving threats
          in the online space.
        </p>
        <h2  style={{marginTop:"1rem"}}>Your Information Is in Safe Hands</h2>
        <p>
          From the moment you enter our site to the final step of your HSRP
          registration, your personal and financial details are handled with the
          utmost care and confidentiality. Whether you’re submitting your
          vehicle number or making a payment, every step is monitored and
          secured.
        </p>
        <h2  style={{marginTop:"1rem"}}>Need Assistance?</h2>
        <p>
          Our support team member (aznan khan) is available to answer any
          queries related to your booking or payment. If you have any questions
          or concerns regarding the safety of your transactions, feel free to
          contact us.
        </p>
        <p>
          Email: <a href="#">abc@gmail.com</a>
        </p>
        <p>
          Official HSRP – your trusted platform for safe, fast, and secure HSRP
          number plate booking online.
        </p>
      </section>
      <Footer />
    </>
  );
};

export default SafeAndSecure;
