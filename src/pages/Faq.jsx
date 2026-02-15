import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { hsrpFaqs } from "../constants/constant";

const Faq = () => {
  return (
    <>
      <Navbar />
      <section className="faq">
        <h1>Frequently Asked Questions (FAQs) on Road Safety and HSRP</h1>
        <div className="wrap">
          {hsrpFaqs.map((d, i) => (
            <div className="faq">
              <div className="faq_question">
                <h2>
                  Q{i + 1}. {d.question}
                </h2>
              </div>
              <div className="faq_answer">
                <p>{d.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Faq;
