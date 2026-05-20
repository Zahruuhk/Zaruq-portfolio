const Skills = () => {
  return (
    <section id="skills" className="min-h-screen bg-black text-white px-6 py-20">
       <div className="max-w-6xl mx-auto">

<h2 className="text-4xl font-bold text-center mb-12">
  My <span className="text-blue-500">Skills</span>
</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        <div className="bg-gray-800 p-6 rounded-xl text-center 
        hover:scale-105 hover:bg-gray-700 
        transition duration-300 shadow-md hover:shadow-xl">JavaScript</div>
        <div className="bg-gray-800 p-6 rounded-xl text-center 
hover:scale-105 hover:bg-gray-700 
transition duration-300 shadow-md hover:shadow-xl">React</div>
        <div className="bg-gray-800 p-6 rounded-xl text-center 
hover:scale-105 hover:bg-gray-700 
transition duration-300 shadow-md hover:shadow-xl">Node.js</div>
        <div className="bg-gray-800 p-6 rounded-xl text-center 
hover:scale-105 hover:bg-gray-700 
transition duration-300 shadow-md hover:shadow-xl">Express</div>
        <div className="bg-gray-800 p-6 rounded-xl text-center 
hover:scale-105 hover:bg-gray-700 
transition duration-300 shadow-md hover:shadow-xl">MongoDB</div>
        <div className="bg-gray-800 p-6 rounded-xl text-center 
hover:scale-105 hover:bg-gray-700 
transition duration-300 shadow-md hover:shadow-xl">Git</div>
        <div className="bg-gray-800 p-6 rounded-xl text-center 
hover:scale-105 hover:bg-gray-700 
transition duration-300 shadow-md hover:shadow-xl">Tailwind</div>
        <div className="bg-gray-800 p-6 rounded-xl text-center 
hover:scale-105 hover:bg-gray-700 
transition duration-300 shadow-md hover:shadow-xl">IT Support</div>
      </div>
        </div>
    </section>
  );
};

export default Skills;