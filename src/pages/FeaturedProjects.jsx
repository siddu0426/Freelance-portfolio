import React from "react";

const FeaturedProject = () => {
  return (
    <section id="work" className="py-20 px-6 md:px-16">
      <h2 className="text-3xl md:text-4xl font-semibold">Featured Project</h2>

      <div className="mt-10 bg-gray-100 p-10 rounded-3xl">
        <h3 className="text-2xl font-bold">SSG Developers</h3>
        <p className="text-gray-600 mt-3 leading-relaxed">
          A clean, modern landing page built for a land consultancy business to
          help establish their online presence and attract clients.
        </p>

        <a
          href="https://ssgdevelopers.vercel.app/"
          target="_blank"
          className="mt-6 inline-block underline text-black"
        >
          Visit Project →
        </a>
      </div>
    </section>
  );
};

export default FeaturedProject;
