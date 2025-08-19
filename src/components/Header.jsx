import logo from "../assets/OptiMark.png";
import { Link } from "react-router-dom";
import { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-gray-800 text-gray-200 sticky top-0 z-50 pb-5 pt-3">
      {/* Container för logotyp och navigering */}
      <div className="flex justify-center items-center w-full">

        {/* Logotyp */}
        <Link to="/">
          <img
            src={logo}
            alt="OptiMark AB Logotyp"
            className="w-56 h-auto ml-8 cursor-pointer"
          />
        </Link>

        {/* Navigering */}
        <nav className={`lg:flex ${isOpen ? 'block' : 'hidden'}`}>
          <ul className="flex space-x-16 mt-18 pl-16 justify-center">

            {/* Företagstjänster */}
            <li className="relative group">
              <Link to="/company-services" className="text-gray-200 hover:text-orange-400 font-bold uppercase">
                Företagstjänster
              </Link>
              <div className="absolute top-0 right-[-20px] flex items-center">
                <svg className="w-4 h-4 text-gray-200 group-hover:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </div>
              <div className="absolute left-0 hidden mt-2 space-y-2 bg-gray-700 text-gray-200 rounded shadow-lg group-hover:block p-3 w-48">
                <Link to="/company-service1" className="block text-sm">Tjänst 1</Link>
                <Link to="/company-service2" className="block text-sm">Tjänst 2</Link>
                <Link to="/company-service3" className="block text-sm">Tjänst 3</Link>
              </div>
            </li>

            {/* Privattjänster */}
            <li className="relative group">
              <Link to="/private-services" className="text-gray-200 hover:text-orange-400 font-bold uppercase">
                Privattjänster
              </Link>
              <div className="absolute top-0 right-[-20px] flex items-center">
                <svg className="w-4 h-4 text-gray-200 group-hover:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </div>
              <div className="absolute left-0 hidden mt-2 space-y-2 bg-gray-700 text-gray-200 rounded shadow-lg group-hover:block p-3 w-41">
                <Link to="/private-service1" className="block text-sm">Tjänst 1</Link>
                <Link to="/private-service2" className="block text-sm">Tjänst 2</Link>
                <Link to="/private-service3" className="block text-sm">Tjänst 3</Link>
              </div>
            </li>

            {/* Om oss, Kontakt */}
            <li><Link to="/about" className="text-gray-200 hover:text-orange-400 font-bold uppercase">Om oss</Link></li>
            <li><Link to="/contact" className="text-gray-200 hover:text-orange-400 font-bold uppercase">Kontakt</Link></li>
          </ul>
        </nav>
        
        {/* Hamburger meny (endast synlig på mobilskärm ) */}
        <button
          className="lg:hidden text-gray-400 border-2 border-gray-600 rounded-lg w-9 h-9 flex justify-center items-center ml-3 mt-18"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
  