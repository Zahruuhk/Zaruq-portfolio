const Contact = () => {
  return (
    <section id="contact" className="min-h-screen bg-black text-white px-6 py-20">
      <h2 className="text-4xl font-bold text-center mb-12">
        Contact <span className="text-blue-500">Me</span>
      </h2>

      <div className="max-w-xl mx-auto text-center">
        <p className="mb-6 text-gray-300">
          You can reach me via email or connect with me below.
        </p>

        <div className="flex flex-col gap-4">
          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=olaniyizahruuhk@gmail.com"
  target="_blank"
  className="bg-blue-500 py-3 rounded-xl hover:bg-blue-600 transition"
>
  Send Email
</a>

          <a
            href="https://www.linkedin.com/in/zaruq-abdul-muqsit-05915a246/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 py-3 rounded-xl hover:bg-gray-700 transition"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/Zahruuhk"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 py-3 rounded-xl hover:bg-gray-700 transition"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;