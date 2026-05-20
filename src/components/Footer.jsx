const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 text-center py-6 border-t border-gray-800">
      <p>© {new Date().getFullYear()} Zaruq.dev. All rights reserved.</p>

      <div className="flex justify-center gap-6 mt-3">
        <a href="#" className="hover:text-blue-400">LinkedIn</a>
        <a href="#" className="hover:text-blue-400">GitHub</a>
        <a href="#contact" className="hover:text-blue-400">Contact</a>
      </div>
    </footer>
  );
};

export default Footer;