const Projects = () => {
  return (
    <section id="projects" className="min-h-screen bg-black text-white px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-12">
        My <span className="text-blue-500">Projects</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        <div className="bg-gray-800 p-6 rounded-xl hover:scale-105 hover:bg-gray-700 transition">
          <h3 className="text-xl font-bold mb-2">Portfolio Website</h3>
          <p className="text-gray-300">Built with React and Tailwind</p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl hover:scale-105 hover:bg-gray-700 transition">
          <h3 className="text-xl font-bold mb-2">Backend API</h3>
          <p className="text-gray-300">Node.js & Express REST API</p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl hover:scale-105 hover:bg-gray-700 transition">
          <h3 className="text-xl font-bold mb-2">IT Support System</h3>
          <p className="text-gray-300">Ticketing system</p>
        </div>
      </div>
    </section>
  );
};

export default Projects;