import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import logo from "../assets/logo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  // Mobile menu ke liye state change kiya hai taaki pata chale kaunsa dropdown khula hai
  const [activeMobileSubMenu, setActiveMobileSubMenu] = useState(null);

  // Toggle function for mobile sub-menus
  const toggleMobileSubMenu = (menuName) => {
    setActiveMobileSubMenu(activeMobileSubMenu === menuName ? null : menuName);
  };

  // Service List (Filtered)
  const servicesList = [
    { name: "Web Development", path: "/services/web-development" },
    { name: "Web Design", path: "/services/web-design" },
    { name: "Graphic Design", path: "/services/graphic-design" },
    { name: "Mobile App Development", path: "/services/mobile-app" },
    { name: "WordPress Development", path: "/services/wordpress" },
    { name: "Search Engine Optimization", path: "/services/seo" },
    { name: "Open Source Solution", path: "/services/open-source" },
    { name: "E-Commerce Solution", path: "/services/ecommerce" },
  ];

  // Themes List (From your new screenshot)
  // const themesList = [
  //   { name: "Enigma Pro", path: "/themes/enigma-pro" },
  //   // { name: "Guardian Premium", path: "/themes/guardian-premium" },
  //   // { name: "Digicrew Premium", path: "/themes/digicrew-premium" },
  //   // { name: "Creative Premium", path: "/themes/creative-premium" },
  //   // { name: "Corporal Premium", path: "/themes/corporal-premium" },
  // ];

  // Navigation Config (Ab dropdownItems prop ka use kar rahe hain)
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services", dropdownItems: servicesList },
    // { name: "Themes", path: "/themes", dropdownItems: themesList },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md border-b border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* --- LOGO SECTION --- */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex flex-col leading-none group">
              <img src={logo} className='h-15' alt="" />
            </Link>
          </div>

          {/* --- DESKTOP NAVIGATION --- */}
          <nav className="hidden md:flex space-x-8 items-center h-full">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group h-full flex items-center">
                {link.dropdownItems ? (
                  // Dropdown Trigger (Generic for both Services & Themes)
                  <div className="relative h-full flex items-center">
                    <button 
                      className="flex items-center text-gray-600 hover:text-cyan-600 font-medium transition-colors duration-200 focus:outline-none"
                    >
                      {link.name}
                      <ChevronDown className="ml-1 w-4 h-4 transition-transform duration-200 group-hover:rotate-180" />
                    </button>
                    
                    {/* Active Line Animation */}
                    <div className="absolute bottom-0 left-0 w-full h-[3px] bg-cyan-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

                    {/* Dropdown Menu */}
                    <div className="absolute top-[100%] left-0 pt-2 w-60 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                      <div className="bg-white shadow-xl rounded-b-lg border-t-4 border-cyan-500 overflow-hidden">
                        {link.dropdownItems.map((item) => (
                          <Link
                            key={item.name}
                            to={item.path}
                            className="block px-6 py-3 text-sm text-gray-700 hover:bg-cyan-50 hover:text-cyan-700 transition-colors border-l-4 border-transparent hover:border-cyan-400"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  // Normal Link
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `relative h-full flex items-center font-medium transition-colors
                      ${isActive 
                        ? "text-cyan-600 border-b-[3px] border-cyan-500" 
                        : "text-gray-600 hover:text-cyan-600 border-b-[3px] border-transparent hover:border-gray-200"}`
                    }
                  >
                    {link.name}
                  </NavLink>
                )}
              </div>
            ))}
          </nav>

          {/* --- MOBILE MENU BUTTON --- */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-cyan-600 focus:outline-none p-2"
            >
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE DRAWER --- */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg max-h-[90vh] overflow-y-auto">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map((link) => (
              <div key={link.name}>
                {link.dropdownItems ? (
                  <div className="block">
                    <button
                      onClick={() => toggleMobileSubMenu(link.name)}
                      className="w-full flex justify-between items-center px-3 py-3 text-base font-medium text-gray-700 hover:text-cyan-600 hover:bg-gray-50 rounded-md"
                    >
                      {link.name}
                      <ChevronDown 
                        className={`w-5 h-5 transition-transform duration-300 ${activeMobileSubMenu === link.name ? 'rotate-180' : ''}`} 
                      />
                    </button>
                    
                    {/* Mobile Submenu Accordion */}
                    <div className={`overflow-hidden transition-all duration-300 ${activeMobileSubMenu === link.name ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                      <div className="pl-4 space-y-1 bg-gray-50 rounded-lg mt-1 mb-2 py-2 border-l-2 border-cyan-200 ml-2">
                        {link.dropdownItems.map((item) => (
                          <Link
                            key={item.name}
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            className="block px-3 py-2 text-sm text-gray-600 hover:text-cyan-700 font-medium"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <NavLink
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block px-3 py-3 text-base font-medium rounded-md ${
                        isActive
                          ? "text-cyan-700 bg-cyan-50 border-l-4 border-cyan-500"
                          : "text-gray-700 hover:text-cyan-600 hover:bg-gray-50"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;