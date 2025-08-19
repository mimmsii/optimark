import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 text-center p-4 mt-8">
      <div className="flex justify-center space-x-4">
        <span className="flex items-center space-x-2"><FaPhone /><span>+46 123 456 789</span></span>
        <span className="flex items-center space-x-2"><FaEnvelope /><span>info@optimark.se</span></span>
        <span className="flex items-center space-x-2"><FaMapMarkerAlt /><span>Jönköping, Sverige</span></span>
      </div>
      <p className="mt-2">&copy; 2025 Optimark i Jönköping AB</p>
    </footer>
  );
};

export default Footer;
