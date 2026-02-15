import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Faq from "./pages/Faq";
import ServiceForm from "./pages/ServiceForm";
import Thankyou from "./pages/Thankyou";
import Disclaimer from "./pages/Disclaimer";
import Privacy from "./pages/Privacy";
import SafeAndSecure from "./pages/SafeAndSecure";
import Cancellation from "./pages/Cancellation";
import Terms from "./pages/Terms";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/service/form" element={<ServiceForm />} />
        <Route path="/thankyou" element={<Thankyou />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/safe-secure-transaction" element={<SafeAndSecure />} />
        <Route path="/cancellation" element={<Cancellation />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
    </>
  );
};

export default App;
