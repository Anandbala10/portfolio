export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm py-4 px-8 md:px-20 flex justify-between items-center fixed top-0 left-0 z-50">
      <h1 className="text-2xl font-bold text-blue-600">Anand</h1>

      <div className="hidden md:flex gap-6 text-gray-700 font-medium">
        <a href="#home" className="hover:text-blue-600">Home</a>
        <a href="#skills" className="hover:text-blue-600">Skills</a>
        <a href="#projects" className="hover:text-blue-600">Projects</a>
        <a href="#education" className="hover:text-blue-600">Education</a>
        <a href="#contact" className="hover:text-blue-600">Contact</a>
      </div>
    </nav>
  );
}
