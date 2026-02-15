import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Privacy = () => {
  return (
    <>
      <Navbar />
      <section className="about">
        <h1>Privacy Policy | Official HSRP</h1>
        <p>
          At Official HSRP, we value your privacy and are committed to ensuring
          that your personal information is handled with the highest level of
          security and confidentiality. This Privacy Policy outlines how we
          collect, use, store, and protect your data when you book your HSRP
          online through our website.
        </p>
        <h2 style={{marginTop:"1rem"}}>Information We Collect</h2>
        <p>
          To process your HSRP application smoothly, we collect the following
          details:
        </p>
        <ul>
          <li>* Full Name</li>
          <li>* Vehicle Registration Number</li>
          <li>* Contact Number</li>
          <li>* Email Address</li>
          <li>* Payment Information (via secure gateway)</li>
          <li>* Chassis & Engine Number (as applicable)</li>
        </ul>
        <p>
          We only request information that is essential to complete the booking
          and registration process.
        </p>
        <h2 style={{marginTop:"1rem"}}>How We Use Your Information</h2>
        <p>The data we collect is used solely for the purpose of:</p>
        <ul>
          <li>* HSRP registration and appointment scheduling</li>
          <li>* Sending booking confirmations and service updates</li>
          <li>* Responding to your support queries and feedback</li>
          <li>* Ensuring secure and verified online transactions</li>
          <li>* Improving user experience on ParivahanPortal.in</li>
        </ul>
        <p>
          We do not sell, trade, or share your personal information with third
          parties under any circumstances.
        </p>
        <h2 style={{marginTop:"1rem"}}>Data Security</h2>

        <p>
          We take your security seriously. Our website uses SSL encryption and
          secure payment gateways to protect your personal and payment data. All
          sensitive information is stored securely and accessed only by
          authorized personnel.
        </p>
        <h2 style={{marginTop:"1rem"}}>Use of Cookies</h2>
        <p>We may use cookies to:</p>
        <ul>
          <li>* Enhance your browsing experience</li>
          <li>* Track website performance and user behavior for analytics</li>
          <li>* Remember preferences for faster booking on return visits</li>
        </ul>
      </section>
      <Footer />
    </>
  );
};

export default Privacy;
