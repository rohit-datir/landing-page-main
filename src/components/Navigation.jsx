import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../utils/AuthContext';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCTA = () => {
    setIsOpen(false);
    navigate('/signup');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#18181C]/95 backdrop-blur-md border-b border-[#2A2A31]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-[80px]">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background:
                  'linear-gradient(92.51deg, #FF9898 0.48%, #8054FF 100%)'
              }}
            >
              <span className="text-white font-bold text-lg">✦</span>
            </div>
            <span className="text-white font-semibold text-[20px] tracking-wide">
              Squid
            </span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-10">
            <Link
              to="/"
              className="text-[#9E9E9E] hover:text-white text-[15px] font-medium transition"
            >
              Home
            </Link>

            <Link
              to="/preview"
              className="text-[#9E9E9E] hover:text-white text-[15px] font-medium transition"
            >
              Preview
            </Link>

            {isAuthenticated && (
              <Link
                to="/dashboard"
                className="text-[#9E9E9E] hover:text-white text-[15px] font-medium transition"
              >
                Dashboard
              </Link>
            )}

            <button
              onClick={handleCTA}
              className="px-6 py-2.5 rounded-xl text-[15px] font-semibold text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(128,84,255,0.35)]"
              style={{
                background:
                  'linear-gradient(92.51deg, #FF9898 0.48%, #8054FF 100%)'
              }}
            >
              Download Template
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pt-4 pb-6 border-t border-[#2A2A31] flex flex-col gap-2">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 text-[#9E9E9E] hover:text-white hover:bg-[#222228] rounded-lg"
            >
              Home
            </Link>

            <Link
              to="/preview"
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 text-[#9E9E9E] hover:text-white hover:bg-[#222228] rounded-lg"
            >
              Preview
            </Link>

            {isAuthenticated && (
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 text-[#9E9E9E] hover:text-white hover:bg-[#222228] rounded-lg"
              >
                Dashboard
              </Link>
            )}

            <button
              onClick={handleCTA}
              className="mx-4 mt-2 py-3 rounded-xl font-semibold text-white"
              style={{
                background:
                  'linear-gradient(92.51deg, #FF9898 0.48%, #8054FF 100%)'
              }}
            >
              Download Template
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
