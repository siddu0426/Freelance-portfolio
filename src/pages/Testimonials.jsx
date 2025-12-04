const Testimonials = () => {
  const data = [
    { name: "SSG Developers", text: "Created a landing page for our business with clean and professional look." },
  ];

  return (
    <section className="pt-40 pb-20 px-6 md:px-16">
      <h2 className="text-3xl font-semibold text-center mb-12">Testimonials</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {data.map((t, i) => (
          <div key={i} className="p-8 bg-gray-100 rounded-3xl shadow-sm">
            <p className="text-gray-700 leading-relaxed">“{t.text}”</p>
            <p className="font-semibold mt-4">— {t.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
