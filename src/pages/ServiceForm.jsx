import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Select, Steps } from "antd";
import { indianStates, vehiclesList } from "../constants/constant";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const ServiceForm = () => {
  const [current, setCurrent] = useState(0);
  const [form, setForm] = useState({});

  const items = [
    {
      title: "Vehicle Information",
      content: (
        <VehicleForm form={form} setForm={setForm} setCurrent={setCurrent} />
      ),
    },
    {
      title: "Fitment Location",
      content: (
        <FitmentForm form={form} setForm={setForm} setCurrent={setCurrent} />
      ),
    },
  ];

  return (
    <>
      <Navbar />
      <section className="serviceForm">
        <div className="self">
          <Steps
            current={current}
            items={items.map((item) => ({ title: item.title }))}
            
          />
        </div>

        <div style={{ marginTop: 20 }}>{items[current].content}</div>
      </section>
      <Footer />
    </>
  );
};

export default ServiceForm;

const VehicleForm = ({ form, setForm, setCurrent }) => {
  const [stateName, setStateName] = useState(form.state_name || "");
  const [registrationNumber, setRegistrationNumber] = useState(
    form.registration_number || "",
  );
  const [chassisNumber, setChassisNumber] = useState(form.chassis_number || "");
  const [engineNumber, setEngineNumber] = useState(form.engine_number || "");
  const [vehicleType, setVehicleType] = useState(form.vehicle_type || "");

  const handleNext = (e) => {
    e.preventDefault();

    if (!stateName)
      return toast.error("Please select your vehicle registration state.");

    if (!registrationNumber.trim())
      return toast.error("Please enter the vehicle registration number.");

    if (!chassisNumber.trim())
      return toast.error("Please enter the chassis number.");

    if (!engineNumber.trim())
      return toast.error("Please enter the engine number.");

    if (!vehicleType) return toast.error("Please select the vehicle type.");

    setForm({
      ...form,
      state_name: stateName,
      registration_number: registrationNumber.trim(),
      chassis_number: chassisNumber.trim(),
      engine_number: engineNumber.trim(),
      vehicle_type: vehicleType,
    });

    setCurrent(1);
  };

  return (
    <form className="form" onSubmit={handleNext}>
      <div className="form_group2">
        <label>
          State <span>*</span>
        </label>
        <Select
          style={{ height: "40px" }}
          showSearch
          optionFilterProp="label"
          placeholder="Select your registration state"
          value={stateName || undefined}
          onChange={(v) => setStateName(v)}
          options={indianStates.map((d) => ({ label: d, value: d }))}
        />
      </div>

      <div className="form_group">
        <label>
          Registration Number <span>*</span>
        </label>
        <input
          type="text"
          placeholder="Enter your vehicle registration number"
          value={registrationNumber}
          onChange={(e) => setRegistrationNumber(e.target.value)}
        />
      </div>

      <div className="form_group">
        <label>
          Chassis Number <span>*</span>
        </label>
        <input
          type="text"
          placeholder="Enter the chassis number"
          value={chassisNumber}
          onChange={(e) => setChassisNumber(e.target.value)}
        />
      </div>

      <div className="form_group">
        <label>
          Engine Number <span>*</span>
        </label>
        <input
          type="text"
          placeholder="Enter the engine number"
          value={engineNumber}
          onChange={(e) => setEngineNumber(e.target.value)}
        />
      </div>

      <div className="form_group2">
        <label>
          Vehicle Type <span>*</span>
        </label>
        <Select
          style={{ height: "40px" }}
          showSearch
          optionFilterProp="label"
          placeholder="Select your vehicle type"
          value={vehicleType || undefined}
          onChange={(v) => setVehicleType(v)}
          options={vehiclesList.map((d) => ({ label: d, value: d }))}
        />
      </div>

      <button type="submit">Next</button>
    </form>
  );
};

const FitmentForm = ({ form, setForm, setCurrent }) => {
  const [name, setName] = useState(form.name || "");
  const [email, setEmail] = useState(form.email || "");
  const [phone, setPhone] = useState(form.phone || "");
  const [address, setAddress] = useState(form.address || "");
  const [apartment, setApartment] = useState(form.apartment || "");
  const [city, setCity] = useState(form.city || "");
  const [postal, setPostal] = useState(form.postal || "");
  const Navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) return toast.error("Please enter your full name.");

    if (!phone.trim()) return toast.error("Please enter your phone number.");

    if (!/^[0-9]{10}$/.test(phone))
      return toast.error("Please enter a valid 10-digit phone number.");

    if (!email.trim()) return toast.error("Please enter your email address.");

    if (!/\S+@\S+\.\S+/.test(email))
      return toast.error("Please enter a valid email address.");

    if (!address.trim())
      return toast.error("Please enter your street address.");

    const finalData = {
      ...form,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      apartment: apartment.trim(),
      city: city.trim(),
      postal: postal.trim(),
    };

    console.log("Final Form Data:", finalData);

    toast.success("Your service request has been submitted successfully.");
    Navigate("/thankyou");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form_group">
        <label>
          Full Name <span>*</span>
        </label>
        <input
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="form_group">
        <label>
          Phone Number <span>*</span>
        </label>
        <input
          type="text"
          placeholder="Enter your 10-digit phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <div className="form_group">
        <label>
          Email Address <span>*</span>
        </label>
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="form_group">
        <label>
          Street Address <span>*</span>
        </label>
        <input
          type="text"
          placeholder="Enter your street address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      <div className="form_group">
        <label>Apartment / Suite (Optional)</label>
        <input
          type="text"
          placeholder="Apartment, suite, unit, etc."
          value={apartment}
          onChange={(e) => setApartment(e.target.value)}
        />
      </div>

      <div className="form_group">
        <label>City</label>
        <input
          type="text"
          placeholder="Enter your city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>

      <div className="form_group">
        <label>Zip / Postal Code</label>
        <input
          type="text"
          placeholder="Enter your postal code"
          value={postal}
          onChange={(e) => setPostal(e.target.value)}
        />
      </div>

      <div className="row">
        <button type="button" onClick={() => setCurrent(0)}>
          Previous
        </button>
        <button type="submit">Submit</button>
      </div>
    </form>
  );
};
