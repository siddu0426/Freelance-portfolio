const Services = () => {
  const services = [
    { title: "Modern, responsive websites", tag: "Web Dev" },
    { title: "UI/UX, Figma, clean design", tag: "Web Design" },
    { title: "Full site — design to deploy", tag: "E2E Setup" },
  ];

  return (
    <section className="pt-32 px-6 md:px-16">
      <h2 className="text-3xl font-bold mb-10 text-center">Services</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div key={i} className="p-10 bg-gray-100 rounded-3xl">
            <p className="text-xs text-gray-500 uppercase">{s.tag}</p>
            <h3 className="text-xl font-semibold mt-4">{s.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
