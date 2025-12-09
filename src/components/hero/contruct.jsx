"use client";
import Image from "next/image";
import React, { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" }); // Clear error on change
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let tempErrors = {};

    if (!formData.name) tempErrors.name = "Name is required";
    if (!formData.email) tempErrors.email = "Email is required";
    else if (!validateEmail(formData.email)) tempErrors.email = "Email is invalid";
    if (!formData.message) tempErrors.message = "Message is required";

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    // Submit form here (e.g., API call)
    alert("Form submitted successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  console.log("this is contruct data",formData)

  return (
    <section className="w-full lg:flex-row flex items-center gap-[30px] flex-col justify-between bg-[#0A0D17] p-[40px] rounded-xl">
      {/* form area */}
      <form onSubmit={handleSubmit} className="lg:w-[60%] w-full">
        <div className="lg:w-[80%] w-full mx-auto">
          <div className="text-white">
            <h1 className="text-[1.7rem] font-[600] leading-[35px]">
              Let’s connect constellations
            </h1>
            <p className="text-[0.9rem] mt-2 mb-8">
              Let's align our constellations! Reach out and let the magic of
              collaboration illuminate our skies.
            </p>
          </div>

          <div className="flex sm:flex-row flex-col items-center gap-[20px]">
            <div className="flex flex-col gap-[5px] w-full sm:w-[50%]">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                className={`peer border rounded-md outline-none px-4 py-3 w-full bg-[#22222f] text-gray-400 transition-colors duration-300 ${
                  errors.name ? "border-red-500" : "border-[#383844]"
                }`}
              />
              {errors.name && (
                <span className="text-red-500 text-sm">{errors.name}</span>
              )}
            </div>

            <div className="flex flex-col gap-[5px] w-full sm:w-[50%]">
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                className={`peer border rounded-md outline-none px-4 py-3 w-full bg-[#22222f] text-gray-400 transition-colors duration-300 ${
                  errors.email ? "border-red-500" : "border-[#383844]"
                }`}
              />
              {errors.email && (
                <span className="text-red-500 text-sm">{errors.email}</span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-[5px] w-full mt-[20px]">
            <textarea
              name="message"
              placeholder="Write message"
              value={formData.message}
              onChange={handleChange}
              className={`peer min-h-[200px] border rounded-md outline-none px-4 py-3 w-full bg-[#22222f] text-gray-400 transition-colors duration-300 ${
                errors.message ? "border-red-500" : "border-[#383844]"
              }`}
            ></textarea>
            {errors.message && (
              <span className="text-red-500 text-sm">{errors.message}</span>
            )}
          </div>

          <button
            type="submit"
            className="py-2.5 px-6 bg-gradient-to-r from-[#763AF5] to-[#A604F2] text-white rounded-md text-[1rem] mt-[10px] w-full"
          >
            Send it to the moon
          </button>
        </div>
      </form>

      {/* image */}
      <div className="">
        <Image width={300}
         height={300}
          src="https://i.insider.com/550c6d0c6da8118d60b5030a?width=2000&format=jpeg&auto=webp"
          alt="image"
          className="w-full"
        />
      </div>
    </section>
  );
};

export default ContactForm;
