import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer>
      <div className="left">
        <h4>Book My HSRP</h4>
        <p>
          At Buland Auto-Tech, we are passionate about road safety and smart
          transportation solutions. With years of experience in civil
          construction and modern vehicle services, we have expanded into
          providing High Security Registration Plates (HSRP) across Delhi NCR
          and beyond.
        </p>
      </div>
      <div className="right">
        <div className="r1">
          <h4>Important Links</h4>
          <Link to={"/"}>About</Link>
          <Link to={"/faq"}>Faq</Link>
          <Link to={"/disclaimer"}>Discalimer</Link>
          <Link to={"/safe-secure-transaction"}>Safe & Secure Transaction</Link>
        </div>
        <div className="r1">
          <h4>Legal</h4>
          <Link to={"/privacy"}>Privacy Policy</Link>
          <Link to={"/terms"}>Terms and Conditions</Link>
          <Link to={"/cancellation"}>Refund and Cancellation Policy</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
