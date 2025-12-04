import React, { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleMail = () => {
    const subject = encodeURIComponent(`Project Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:msvssiddhartha422006@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="pt-40 pb-20 px-6 md:px-16">
      <h2 className="text-3xl font-semibold text-center mb-10">
        Let’s Work Together
      </h2>

      <div className="max-w-xl mx-auto bg-gray-100 p-10 rounded-3xl">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 rounded-lg mb-4 border"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 rounded-lg mb-4 border"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <textarea
          placeholder="Project Details..."
          rows="5"
          className="w-full p-3 rounded-lg mb-4 border"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>

        <button
          onClick={handleMail}
          className="w-full p-3 bg-black text-white rounded-lg hover:opacity-80 transition"
        >
          Send Message
        </button>
      </div>
    </section>
  );
};

export default Contact;
