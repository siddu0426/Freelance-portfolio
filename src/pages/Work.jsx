const Work = () => {
  return (
    <section className="pt-32 px-6 md:px-16">
      <h2 className="text-3xl font-semibold text-center mb-10">Featured Project</h2>

      <div className="bg-gray-100 p-10 rounded-3xl">
        <h3 className="text-2xl font-bold">SSG Developers</h3>

        <p className="text-gray-600 mt-3 leading-relaxed max-w-xl">
          A modern landing page created for a land consultancy business to
          expand their online presence.
        </p>

        <a
          href="https://ssgdevelopers.vercel.app/"
          target="_blank"
          className="inline-block mt-6 underline"
        >
          Visit Project →
        </a>
      </div>
    </section>
  );
};

export default Work;
