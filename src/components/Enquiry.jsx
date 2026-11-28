import { Button, Label, Textarea, TextInput } from "flowbite-react";
import EnquiryList from "./enquiry-list/EnquiryList";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

function Enquiry() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [enquiryList, setEnquiryList] = useState([]);

  let saveEnquiry = (e) => {
    e.preventDefault();

    let formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      message: e.target.message.value,
    };

    axios
      .post("http://localhost:8000/api/web/enquiry/insert-enquiry", formData)
      .then((res) => {
        console.log(res.data);
        toast.success("Enquiry Saved successfully");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      });
  };

  let getValue = (e) => {
    let inputName = e.target.name;
    let inputValue = e.target.value;
    let oldData = { ...formData };

    oldData[inputName] = inputValue;
    setFormData(oldData);
  };

  let getAllEnquiry = () => {
    axios
      .get("http://localhost:8000/api/web/enquiry/enquiry-list")
      .then((res) => {
        return res.data;
      })
      .then((finalData) => {
        if (finalData.status) {
          setEnquiryList(finalData.data);
        }
      });
  };

  useEffect(() => {
    getAllEnquiry();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <ToastContainer />
      <h1 className="mb-8 text-center text-4xl font-bold text-slate-800">
        Welcome Simi
      </h1>

      <div className="mx-auto max-w-7xl grid grid-cols-[30%_70%] gap-4">
        {/* Left Grid - Enquiry Form (30%) */}
        <div className="rounded-xl bg-white p-6 shadow-lg">
          <h2 className="mb-6 text-2xl font-bold text-slate-800">
            Enquiry Form
          </h2>

          <form className="space-y-5" onSubmit={saveEnquiry}>
            {/* Name */}
            <div>
              <Label htmlFor="name" className="mb-2 block">
                Your name
              </Label>
              <TextInput
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                required
                onChange={getValue}
                value={formData.name}
              />
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email" className="mb-2 block">
                Your email
              </Label>
              <TextInput
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                onChange={getValue}
                value={formData.email}
              />
            </div>

            {/* Phone */}
            <div>
              <Label htmlFor="phone" className="mb-2 block">
                Your phone
              </Label>
              <TextInput
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone"
                required
                onChange={getValue}
                value={formData.phone}
              />
            </div>

            {/* Message */}
            <div>
              <Label htmlFor="message" className="mb-2 block">
                Your message
              </Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Enter your message..."
                rows={5}
                required
                onChange={getValue}
                value={formData.message}
              />
            </div>
            <Button
              type="submit"
              color="blue"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-sm"
            >
              Submit Enquiry
            </Button>
          </form>
        </div>

        {/* Right Grid - Table (70%) */}
        <EnquiryList data={enquiryList} />
      </div>
    </div>
  );
}

export default Enquiry;
