import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Leaf, User as UserIcon, Globe, LogOut, LayoutDashboard, Menu, X } from 'lucide-react';
import { useShoppingCart } from '../context/ShoppingCartContext';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const { totalItems } = useShoppingCart();
  const { user, isAdmin, logout } = useAuth();
  const { i18n, t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(nextLang);
  };

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-brand-line py-3' : 'bg-brand-bg py-6'}`}>
      <div className="container mx-auto px-6 md:px-10 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 font-black text-2xl tracking-tighter text-brand-ink group">
          <div className="w-10 h-10 bg-brand-ink rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500">
             <Leaf className="w-6 h-6 text-brand-accent" />
          </div>
          <span className="hidden sm:block uppercase italic">{t('navbar.store')}</span>
        </Link>

        {/* Global Action Icons & Right Side */}
        <div className="flex items-center gap-2 md:gap-6">
          <button 
            onClick={toggleLanguage}
            className="hidden md:flex items-center gap-2 text-brand-muted hover:text-brand-ink font-black text-[9px] transition-all uppercase tracking-[0.2em] border border-brand-line px-4 py-2 rounded-xl bg-white hover:shadow-lg shadow-gray-100"
          >
            <Globe className="w-3 h-3" />
            {i18n.language === 'ar' ? 'English' : 'عربي'}
          </button>
          
          <Link to="/cart" className="relative group p-3 bg-white border border-brand-line rounded-2xl hover:bg-brand-ink transition-all shadow-sm">
            <ShoppingCart className="w-5 h-5 text-brand-ink group-hover:text-white transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-accent text-white text-[10px] font-black w-6 h-6 flex items-center justify-center rounded-full border-4 border-white shadow-xl">
                {totalItems}
              </span>
            )}
          </Link>

          <div className="hidden md:block h-8 w-px bg-brand-line mx-2"></div>

          {user ? (
            <div className="hidden md:flex items-center gap-4">
              {isAdmin && (
                <Link to="/admin/dashboard" className="flex items-center gap-2 bg-brand-accent text-white font-black text-[9px] uppercase tracking-widest px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-brand-accent/20 hover:scale-105 active:scale-95">
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  {t('navbar.admin')}
                </Link>
              )}
              <div className="flex items-center gap-1 group cursor-pointer" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || ''} className="w-10 h-10 rounded-2xl border-2 border-brand-line group-hover:border-brand-accent transition-all object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-2xl bg-brand-bg border-2 border-brand-line group-hover:border-brand-accent flex items-center justify-center transition-all">
                    <UserIcon className="w-5 h-5 text-brand-muted" />
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-4">
              <Link to="/login" className="text-[10px] uppercase tracking-[0.2em] text-brand-muted font-black hover:text-brand-ink transition-colors px-4">
                {t('navbar.login')}
              </Link>
              <Link to="/register" className="bg-brand-ink text-white px-8 py-3 rounded-2xl text-[10px] uppercase tracking-[0.2em] font-black hover:bg-black transition-all shadow-2xl shadow-gray-200">
                {t('common.register') || 'Join'}
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-3 bg-white border border-brand-line rounded-2xl text-brand-ink active:scale-90 transition-all"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="md:hidden fixed inset-0 z-50 bg-white/95 backdrop-blur-2xl py-24 px-10"
          >
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-8 right-10 p-4 rounded-3xl bg-brand-bg border border-brand-line"
            >
              <X className="w-8 h-8 text-brand-ink" />
            </button>

            <div className="flex flex-col h-full gap-12">
               <div className="space-y-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted">{t('navbar.store')}</span>
                  <nav className="flex flex-col gap-6">
                    <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-5xl font-black text-brand-ink tracking-tighter uppercase italic">{t('common.home') || 'Harvest'}</Link>
                    <Link to="/cart" onClick={() => setMobileMenuOpen(false)} className="text-5xl font-black text-brand-ink tracking-tighter uppercase italic">{t('navbar.cart') || 'Basket'}</Link>
                    {isAdmin && <Link to="/admin/dashboard" onClick={() => setMobileMenuOpen(false)} className="text-5xl font-black text-brand-accent tracking-tighter uppercase italic">{t('navbar.admin')}</Link>}
                  </nav>
               </div>

               <div className="mt-auto flex flex-col gap-4">
                  <button 
                    onClick={() => { toggleLanguage(); setMobileMenuOpen(false); }}
                    className="w-full flex items-center justify-center gap-4 py-6 bg-brand-bg rounded-[2.5rem] font-black uppercase tracking-widest text-xs border border-brand-line"
                  >
                    <Globe className="w-5 h-5" />
                    {i18n.language === 'ar' ? 'English Version' : 'النسخة العربية'}
                  </button>

                  {user ? (
                    <button 
                      onClick={() => { logout(); setMobileMenuOpen(false); navigate('/'); }}
                      className="w-full flex items-center justify-center gap-4 py-6 bg-red-50 text-red-500 rounded-[2.5rem] font-black uppercase tracking-widest text-xs border border-red-100"
                    >
                      <LogOut className="w-5 h-5" />
                      {t('common.logout')}
                    </button>
                  ) : (
                    <div className="grid grid-cols-2 gap-4">
                       <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center py-6 bg-brand-bg border border-brand-line rounded-[2rem] font-black uppercase tracking-widest text-xs">{t('navbar.login')}</Link>
                       <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center py-6 bg-brand-ink text-white rounded-[2rem] font-black uppercase tracking-widest text-xs">{t('common.register') || 'Join'}</Link>
                    </div>
                  )}
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
