import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Saftey from "../components/Saftey";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const Navigate = useNavigate();

  return (
    <>
      <Navbar />
      <section className="home">
        <div className="card">
          <h1>High Security Registration Plate with Colour Sticker</h1>
          <p>
            Book a new HSRP along with the mandatory colour-coded fuel sticker
            for your vehicle.
          </p>
          <button onClick={() => Navigate("/service/form")}>
            Book Now <i class="bx bx-left-arrow-alt bx-rotate-180"></i>
          </button>
        </div>
        <div className="card">
          <h1>Replacement/Retain/Transfer</h1>
          <p>
            Apply for replacement of damaged/lost HSRP, retain your number, or
            transfer it to another vehicle as per rules.
          </p>
          <button onClick={() => Navigate("/service/form")}>
            Book Now <i class="bx bx-left-arrow-alt bx-rotate-180"></i>
          </button>
        </div>
        <div className="card">
          <h1>High Security Registration Plate For Electric Vehicle</h1>
          <p>
            Book a green HSRP specially designed for electric vehicles with
            required compliance standards.
          </p>
          <button onClick={() => Navigate("/service/form")}>
            Book Now <i class="bx bx-left-arrow-alt bx-rotate-180"></i>
          </button>
        </div>
        <div className="card">
          <h1>Only Colour Sticker</h1>
          <p>
            Apply only for the fuel-type colour sticker if you already have an
            HSRP installed.
          </p>
          <button onClick={() => Navigate("/service/form")}>
            Book Now <i class="bx bx-left-arrow-alt bx-rotate-180"></i>
          </button>
        </div>
        <div className="card">
          <h1>High Security Registration Plate For Tractor & Trailer</h1>
          <p>
            Book HSRP specifically for tractors and trailers as per government
            regulations.
          </p>
          <button onClick={() => Navigate("/service/form")}>
            Book Now <i class="bx bx-left-arrow-alt bx-rotate-180"></i>
          </button>
        </div>
      </section>
      <Saftey />
      <Footer />
    </>
  );
};

export default Home;
