import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);

  // Mobile dropdown states
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  // Services Dropdown links array
  const serviceDropdownLinks = [
    { name: 'Applied Behavior Analysis (ABA Therapy)', path: '/services/behavior-therapy' },
    { name: 'Speech & Language Therapy', path: '/services/speech-therapy' },
    { name: 'Occupational Therapy & Sensory Integration', path: '/services/occupational-therapy' },
    { name: 'Physiotherapy', path: '/services/physiotherapy' },
    { name: 'Sensory Therapy', path: '/services/sensory-therapy' },
    { name: 'Play Therapy', path: '/services/play-therapy' },
    { name: 'Specialist Doctor Consultations', path: '/services/specialist-consultations' },
    { name: 'Conditions', path: '/services/conditions' },
  ];

  // About Us Dropdown links array
  const aboutDropdownLinks = [
    { name: 'Our Team', path: '/about/our-team' },
  ];

  const closeMobileMenu = () => {
    setIsOpen(false);
    setIsMobileAboutOpen(false);
    setIsMobileServicesOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-white/95 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-50 shadow-md transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24 lg:h-28 gap-2">

          {/* Logo with Hover & Scale Animation */}
          <Link to="/" className="flex items-center group shrink-0">
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
              src="/logo.png"
              alt="REX Medical Complex"
              className="h-14 sm:h-20 w-auto drop-shadow-sm"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-7 text-base font-semibold text-slate-700">

            <Link to="/" className="relative group py-1 hover:text-[#1c296b] transition-colors duration-200">
              Home
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#1c296b] transition-all duration-300 group-hover:w-full"></span>
            </Link>

            {/* --- About Us Dropdown Section --- */}
            <div
              className="relative py-1"
              onMouseEnter={() => setIsAboutDropdownOpen(true)}
              onMouseLeave={() => setIsAboutDropdownOpen(false)}
            >
              <Link to="/about" className="relative group hover:text-[#1c296b] transition-colors duration-200 flex items-center gap-1.5 cursor-pointer">
                About Us
                <motion.i
                  animate={{ rotate: isAboutDropdownOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="fa-solid fa-chevron-down text-xs text-slate-500 group-hover:text-[#1c296b]"
                ></motion.i>
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#1c296b] transition-all duration-300 group-hover:w-full"></span>
              </Link>

              <AnimatePresence>
                {isAboutDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full -left-4 w-52 bg-white rounded-2xl shadow-2xl border border-slate-100 py-3 z-50 mt-2 overflow-hidden"
                  >
                    {aboutDropdownLinks.map((item, index) => (
                      <Link
                        key={index}
                        to={item.path}
                        onClick={() => setIsAboutDropdownOpen(false)}
                        className="block px-5 py-3 text-sm text-slate-700 hover:bg-[#f0f4ff] hover:text-[#1c296b] font-medium transition-colors border-b border-slate-50 last:border-none"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* --- Services Dropdown Section --- */}
            <div
              className="relative py-1"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <Link to="/services" className="relative group hover:text-[#1c296b] transition-colors duration-200 flex items-center gap-1.5 cursor-pointer">
                Services
                <motion.i
                  animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="fa-solid fa-chevron-down text-xs text-slate-500 group-hover:text-[#1c296b]"
                ></motion.i>
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#1c296b] transition-all duration-300 group-hover:w-full"></span>
              </Link>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full -left-4 w-72 bg-white rounded-2xl shadow-2xl border border-slate-100 py-3 z-50 mt-2 overflow-hidden"
                  >
                    {serviceDropdownLinks.map((item, index) => (
                      <Link
                        key={index}
                        to={item.path}
                        onClick={() => setIsDropdownOpen(false)}
                        className="block px-5 py-3 text-sm text-slate-700 hover:bg-[#f0f4ff] hover:text-[#1c296b] font-medium transition-colors border-b border-slate-50 last:border-none"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/therapy-tools" className="relative group py-1 hover:text-[#1c296b] transition-colors duration-200">
              Therapy Tools
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#1c296b] transition-all duration-300 group-hover:w-full"></span>
            </Link>

            <Link to="/contact" className="relative group py-1 hover:text-[#1c296b] transition-colors duration-200">
              Contact
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#1c296b] transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/career" className="relative group py-1 hover:text-[#1c296b] transition-colors duration-200">
              Career
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#1c296b] transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link to="/reviews" className="relative group py-1 hover:text-[#1c296b] transition-colors duration-200">
              Reviews
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#1c296b] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </div>

          {/* Desktop CTA Buttons (Book Appointment & Donate Now) */}
          <div className="hidden lg:flex items-center space-x-3">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/book-a-free-consult"
                className="block relative overflow-hidden bg-[#1c296b] hover:bg-[#152052] text-white text-sm font-bold px-5 py-3 rounded-full transition-all duration-300 shadow-md text-center"
              >
                Book Appointment
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/donate"
                className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-bold px-5 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-red-600/40"
              >
                <span className="text-lg font-bold">+</span>
                <span>Donate Now</span>
              </Link>
            </motion.div>
          </div>

          {/* Mobile: Book Appointment (next to logo) + Menu Button */}
          <div className="lg:hidden flex items-center gap-2 ml-auto">
            <motion.div whileTap={{ scale: 0.96 }}>
              <Link
                to="/book-a-free-consult"
                onClick={closeMobileMenu}
                className="block bg-[#1c296b] hover:bg-[#152052] text-white text-xs sm:text-sm font-bold px-3.5 sm:px-5 py-2.5 rounded-full shadow-md text-center whitespace-nowrap"
              >
                Book Appointment
              </Link>
            </motion.div>

            <button
              onClick={() => {
                if (isOpen) closeMobileMenu();
                else setIsOpen(true);
              }}
              className="p-2 rounded-xl text-slate-700 hover:text-[#1c296b] hover:bg-slate-100 transition-all focus:outline-none text-2xl"
              aria-label="Toggle Menu"
            >
              <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden overflow-y-auto max-h-[calc(100vh-6rem)] bg-white px-6 pt-3 pb-6 shadow-xl border-b border-slate-200"
          >
            <Link to="/" onClick={closeMobileMenu} className="block text-slate-700 hover:text-[#1c296b] font-semibold py-3 transition-colors border-b border-slate-100">
              Home
            </Link>

            {/* Mobile About Us Dropdown */}
            <div className="border-b border-slate-100">
              <div className="flex items-center justify-between">
                <Link to="/about" onClick={closeMobileMenu} className="flex-1 text-slate-700 hover:text-[#1c296b] font-semibold py-3 transition-colors">
                  About Us
                </Link>
                <button
                  onClick={() => setIsMobileAboutOpen(!isMobileAboutOpen)}
                  className="p-3 text-slate-500 hover:text-[#1c296b] focus:outline-none"
                  aria-label="Toggle About Us submenu"
                  aria-expanded={isMobileAboutOpen}
                >
                  <motion.i
                    animate={{ rotate: isMobileAboutOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="fa-solid fa-chevron-down text-sm block"
                  ></motion.i>
                </button>
              </div>
              <AnimatePresence initial={false}>
                {isMobileAboutOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pl-4 border-l-2 border-[#1c296b]/20 space-y-1 mb-3">
                      {aboutDropdownLinks.map((item, index) => (
                        <Link
                          key={index}
                          to={item.path}
                          onClick={closeMobileMenu}
                          className="block py-2 text-sm text-slate-600 hover:text-[#1c296b] font-medium"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Services Dropdown */}
            <div className="border-b border-slate-100">
              <div className="flex items-center justify-between">
                <Link to="/services" onClick={closeMobileMenu} className="flex-1 text-slate-700 hover:text-[#1c296b] font-semibold py-3 transition-colors">
                  Services
                </Link>
                <button
                  onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                  className="p-3 text-slate-500 hover:text-[#1c296b] focus:outline-none"
                  aria-label="Toggle Services submenu"
                  aria-expanded={isMobileServicesOpen}
                >
                  <motion.i
                    animate={{ rotate: isMobileServicesOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="fa-solid fa-chevron-down text-sm block"
                  ></motion.i>
                </button>
              </div>
              <AnimatePresence initial={false}>
                {isMobileServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pl-4 border-l-2 border-[#1c296b]/20 space-y-1 mb-3">
                      {serviceDropdownLinks.map((item, index) => (
                        <Link
                          key={index}
                          to={item.path}
                          onClick={closeMobileMenu}
                          className="block py-2 text-sm text-slate-600 hover:text-[#1c296b] font-medium"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/therapy-tools" onClick={closeMobileMenu} className="block text-slate-700 hover:text-[#1c296b] font-semibold py-3 transition-colors border-b border-slate-100">
              Therapy Tools
            </Link>
            <Link to="/contact" onClick={closeMobileMenu} className="block text-slate-700 hover:text-[#1c296b] font-semibold py-3 transition-colors border-b border-slate-100">
              Contact
            </Link>
            <Link to="/career" onClick={closeMobileMenu} className="block text-slate-700 hover:text-[#1c296b] font-semibold py-3 transition-colors border-b border-slate-100">
              Careers
            </Link>
            <Link to="/reviews" onClick={closeMobileMenu} className="block text-slate-700 hover:text-[#1c296b] font-semibold py-3 transition-colors border-b border-slate-100">
              Reviews
            </Link>

            {/* Donate Now - sab se neeche */}
            <div className="pt-4">
              <Link
                to="/donate"
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-1.5 text-center bg-red-600 hover:bg-red-700 text-white text-base font-bold px-6 py-3.5 rounded-full shadow-md transition-all duration-300"
              >
                <span className="text-lg font-bold">+</span>
                <span>Donate Now</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;