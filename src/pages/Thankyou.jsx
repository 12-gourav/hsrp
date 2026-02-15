import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import img from "../assets/thank.svg"
import { useNavigate } from "react-router-dom";

const Thankyou = () => {
    const Navigate = useNavigate();
  return (
    <>
      <Navbar />
      <section className="thank">
        <img src={img} alt=""/>
        <h3> Thank You for Your Submission!</h3>
        <p>
          Your vehicle service request has been successfully received. Our team
          will review your details and contact you shortly to confirm the next
          steps.
        </p>
        <p>
          If you have any urgent queries, please feel free to contact our
          support team.
        </p>
        <button onClick={()=>Navigate("/")}>Back to Home</button>
      </section>
      <Footer />
    </>
  );
};

export default Thankyou;
