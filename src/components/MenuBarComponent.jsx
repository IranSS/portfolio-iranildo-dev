import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { NAVIGATION } from '../config/constants';

function MenuBarComponent({ habilitarSlideBar }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-gray-900 to-gray-900 border-b border-white-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <NavLink 
              to="/" 
              className="text-lg md:text-2xl font-bold text-gradient font-mono"
            >
              Iranildo.Dev
            </NavLink>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {NAVIGATION.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  end
                  className={({ isActive }) =>
                    `transition-colors duration-300 font-medium ${
                      isActive 
                        ? 'text-blue-400 border-b-2 border-blue-400' 
                        : 'text-gray-300 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <a 
                href="#contact" 
                className="btn-primary text-sm"
              >
                Contato
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-lg hover:bg-gray-700 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X size={24} className="text-red-400" />
              ) : (
                <Menu size={24} className="text-blue-400" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed top-16 left-0 right-0 bg-gray-900 border-b border-red-500/20 z-40 md:hidden">
          <div className="px-4 py-4 space-y-2">
            {NAVIGATION.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                end
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-300 hover:bg-gray-800'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a 
              href="#contact" 
              className="block px-4 py-3 rounded-lg bg-gray-600 text-white hover:bg-gray-700 transition-colors"
            >
              Contato
            </a>
          </div>
        </div>
      )}

      {/* Spacer para evitar conteúdo sobrepor o nav */}
      <div className="h-16 md:h-20"></div>
    </>
  );
}

export default MenuBarComponent;