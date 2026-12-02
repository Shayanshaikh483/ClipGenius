import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, ArrowRight, ShieldCheck } from '../common/Icons';
import { Button } from '../common/Button';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  onOpenAuthModal?: () => void;
  onOpenRightsModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenAuthModal,
  onOpenRightsModal
}) => {
  const { user, profile, signOut } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Live Demo', href: '#demo' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#08090E]/90 backdrop-blur-md border-b border-white/8 py-3 shadow-2xl shadow-black/50'
          : 'bg-transparent py-3.5 sm:py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group shrink-0">
            <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 p-0.5 shadow-[0_0_15px_rgba(99,102,241,0.4)] group-hover:shadow-[0_0_25px_rgba(99,102,241,0.6)] transition-all">
              <div className="w-full h-full bg-[#08090E] rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-400 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                Clip<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Genius</span>
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                AI
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (Visible on lg and larger, compact on md) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-2 text-xs xl:text-sm font-medium text-slate-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTA Actions for Desktop / Tablet */}
          <div className="hidden md:flex items-center gap-2 xl:gap-3">
            <button
              onClick={onOpenRightsModal}
              className="hidden xl:flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 px-2.5 py-1.5 rounded-lg border border-white/5 hover:border-white/10 transition-colors"
              title="Content ownership & usage guidelines"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Guidelines</span>
            </button>

            {user ? (
              <div className="flex items-center gap-2.5">
                <a
                  href="#dashboard"
                  className="text-xs sm:text-sm font-semibold text-emerald-300 hover:text-emerald-200 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 transition-colors"
                >
                  Dashboard
                </a>
                <span className="hidden xl:inline text-xs text-slate-300 max-w-[140px] truncate">
                  {profile?.full_name || user.email}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => signOut()}
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <>
                <button
                  onClick={onOpenAuthModal}
                  className="text-xs sm:text-sm font-medium text-slate-300 hover:text-white px-3 sm:px-4 py-2 transition-colors cursor-pointer"
                >
                  Sign In
                </button>

                <a href="#hero-input">
                  <Button
                    size="sm"
                    variant="primary"
                    icon={<ArrowRight className="w-3.5 h-3.5" />}
                  >
                    Get Started
                  </Button>
                </a>
              </>
            )}
          </div>

          {/* Mobile / Tablet Menu Button (< lg) */}
          <div className="flex lg:hidden items-center gap-2">
            <a href="#hero-input" className="md:hidden">
              <Button size="sm" variant="primary" className="text-xs px-2.5 py-1.5">
                Try Free
              </Button>
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-white/5 active:bg-white/10 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-indigo-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown & Backdrop */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 top-[57px] bg-black/60 backdrop-blur-sm z-30 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-40 lg:hidden bg-[#0A0C14]/98 backdrop-blur-xl border-b border-white/10 px-4 pt-3 pb-6 space-y-3 shadow-2xl animate-in slide-in-from-top-2 duration-200 max-h-[calc(100vh-60px)] overflow-y-auto">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-3 text-base font-medium text-slate-200 hover:text-white rounded-xl hover:bg-white/5 active:bg-white/10 transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <span className="text-slate-500 text-xs">→</span>
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRightsModal?.();
                }}
                className="w-full text-left px-3.5 py-2.5 text-xs text-slate-400 hover:text-slate-200 rounded-lg flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Media Ownership & Guidelines</span>
              </button>

              {user ? (
                <>
                  <a
                    href="#dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full min-h-[44px] flex items-center justify-center py-2.5 text-sm font-semibold text-emerald-300 rounded-xl bg-emerald-500/10 border border-emerald-500/20"
                  >
                    My Dashboard ({profile?.full_name || user.email})
                  </a>
                  <Button
                    size="md"
                    variant="outline"
                    className="w-full font-bold"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      signOut();
                    }}
                  >
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAuthModal?.();
                    }}
                    className="w-full min-h-[44px] text-center py-2.5 text-sm font-semibold text-slate-200 hover:text-white rounded-xl bg-white/5 border border-white/8 active:bg-white/10 transition-colors cursor-pointer"
                  >
                    Sign In to Workspace
                  </button>
                  <a
                    href="#hero-input"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full"
                  >
                    <Button size="md" variant="primary" className="w-full font-bold">
                      Get Started Free
                    </Button>
                  </a>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </header>
  );
};
