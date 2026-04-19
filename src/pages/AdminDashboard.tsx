import { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  BarChart3, 
  Package, 
  ShoppingBag, 
  Plus, 
  LogOut, 
  LayoutDashboard,
  Settings,
  Store
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AdminProductList from './dashboard/AdminProductList';
import AdminOrderList from './dashboard/AdminOrderList';
import ProductForm from './dashboard/ProductForm';
import AdminPromotions from './dashboard/AdminPromotions';
import { useTranslation } from 'react-i18next';

export default function AdminDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { t, i18n } = useTranslation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Close sidebar on mobile by default
  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const navItems = [
    { label: t('admin.dashboard.inventory'), path: '/admin/dashboard/products', icon: Package },
    { label: t('admin.dashboard.orders'), path: '/admin/dashboard/orders', icon: ShoppingBag },
    { label: t('admin.promotions.title'), path: '/admin/dashboard/promotions', icon: Plus },
  ];

  return (
    <div className="flex min-h-[80vh] bg-brand-bg rounded-[3rem] overflow-hidden border border-brand-line shadow-2xl relative">
      {/* Sidebar */}
      <aside className={`bg-white border-brand-line flex flex-col transition-all duration-500 ease-in-out relative z-30 ${i18n.language === 'ar' ? 'border-l' : 'border-r'} ${isSidebarOpen ? 'w-72' : 'w-24'}`}>
        <div className="p-8 border-b border-brand-line flex items-center justify-between">
          <div className={`overflow-hidden transition-all duration-300 ${isSidebarOpen ? 'w-auto opacity-100' : 'w-0 opacity-0'}`}>
            <span className="font-black text-[12px] uppercase tracking-[0.3em] text-brand-ink whitespace-nowrap">{t('admin.dashboard.settings')}</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
            className="p-3 hover:bg-brand-bg rounded-2xl transition-all active:scale-95"
          >
            <Settings className={`w-5 h-5 text-brand-muted transition-transform duration-500 ${isSidebarOpen ? 'rotate-90' : 'rotate-0'}`} />
          </button>
        </div>

        <nav className="flex-grow p-6 space-y-3 overflow-y-auto no-scrollbar">
          <Link
            to="/admin/dashboard"
            className={`flex items-center gap-4 px-5 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all group border ${
              location.pathname === '/admin/dashboard' 
                ? 'bg-brand-ink text-white border-brand-ink shadow-2xl shadow-brand-ink/20' 
                : 'text-brand-muted border-transparent hover:border-brand-line hover:text-brand-ink'
            }`}
          >
            <LayoutDashboard className={`w-5 h-5 shrink-0 transition-transform ${location.pathname === '/admin/dashboard' ? 'scale-110' : 'group-hover:scale-110'}`} />
            <span className={`transition-all duration-300 absolute left-20 ${i18n.language === 'ar' ? 'right-20' : 'left-20'} whitespace-nowrap ${!isSidebarOpen && 'opacity-0 pointer-events-none translate-x-10'}`}>
              {i18n.language === 'ar' ? 'نظرة عامة' : 'Overview'}
            </span>
          </Link>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-5 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all group border relative ${
                location.pathname === item.path 
                  ? 'bg-brand-ink text-white border-brand-ink shadow-2xl shadow-brand-ink/20' 
                  : 'text-brand-muted border-transparent hover:border-brand-line hover:text-brand-ink'
              }`}
            >
              <item.icon className="w-5 h-5 shrink-0 transition-transform group-hover:scale-110" />
              <span className={`transition-all duration-300 absolute left-20 ${i18n.language === 'ar' ? 'right-20' : 'left-20'} whitespace-nowrap ${!isSidebarOpen && 'opacity-0 pointer-events-none translate-x-10'}`}>
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-brand-line space-y-3 bg-brand-bg/20">
          <Link 
            to="/" 
            className="flex items-center gap-4 px-5 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] text-brand-muted hover:bg-white hover:text-brand-ink transition-all border border-transparent hover:border-brand-line"
          >
             <Store className="w-5 h-5 shrink-0" />
             <span className={`transition-opacity duration-300 whitespace-nowrap ${!isSidebarOpen && 'opacity-0 pointer-events-none'}`}>{t('navbar.store')}</span>
          </Link>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] text-red-500 hover:bg-red-50 transition-all border border-transparent hover:border-red-100"
          >
            <LogOut className="w-5 h-5 shrink-0 rtl:rotate-180" />
            <span className={`transition-opacity duration-300 whitespace-nowrap ${!isSidebarOpen && 'opacity-0 pointer-events-none'}`}>{t('admin.dashboard.logout')}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow overflow-y-auto no-scrollbar bg-brand-bg h-[80vh]">
        <div className="p-10 md:p-16 min-h-full">
          <Routes>
            <Route path="/" element={<DashboardOverview />} />
            <Route path="/products" element={<AdminProductList />} />
            <Route path="/products/add" element={<ProductForm />} />
            <Route path="/products/edit/:id" element={<ProductForm />} />
            <Route path="/orders" element={<AdminOrderList />} />
            <Route path="/promotions" element={<AdminPromotions />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function DashboardOverview() {
  const { t } = useTranslation();
  return (
    <div className="space-y-12 max-w-5xl">
      <header>
        <span className="text-brand-accent font-black text-[10px] uppercase tracking-widest mb-2 block">System Status</span>
        <h1 className="text-4xl font-black text-brand-ink tracking-tighter leading-none">{t('admin.dashboard.inventory')}</h1>
        <p className="text-brand-muted mt-2 font-medium">Welcome back, Admin. Here's a summary of your store.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-brand-line flex items-center gap-6 group hover:border-brand-accent transition-all">
           <div className="bg-brand-bg p-4 rounded-2xl border border-brand-line group-hover:bg-brand-accent-light group-hover:border-brand-accent transition-all text-brand-muted group-hover:text-brand-accent">
             <ShoppingBag className="w-6 h-6" />
           </div>
           <div>
             <p className="text-[10px] font-black text-brand-muted uppercase tracking-widest mb-1">{t('admin.dashboard.orders')}</p>
             <p className="text-3xl font-black text-brand-ink">0</p>
           </div>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-brand-line flex items-center gap-6 group hover:border-brand-accent transition-all">
           <div className="bg-brand-bg p-4 rounded-2xl border border-brand-line group-hover:bg-brand-accent-light group-hover:border-brand-accent transition-all text-brand-muted group-hover:text-brand-accent">
             <BarChart3 className="w-6 h-6" />
           </div>
           <div>
             <p className="text-[10px] font-black text-brand-muted uppercase tracking-widest mb-1">{t('admin.dashboard.total_revenue')}</p>
             <p className="text-3xl font-black text-brand-ink">0.00</p>
           </div>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-brand-line flex items-center gap-6 group hover:border-brand-accent transition-all">
           <div className="bg-brand-bg p-4 rounded-2xl border border-brand-line group-hover:bg-brand-accent-light group-hover:border-brand-accent transition-all text-brand-muted group-hover:text-brand-accent">
             <Package className="w-6 h-6" />
           </div>
           <div>
             <p className="text-[10px] font-black text-brand-muted uppercase tracking-widest mb-1">{t('admin.dashboard.active_items')}</p>
             <p className="text-3xl font-black text-brand-ink">0</p>
           </div>
        </div>
      </div>

      <div className="bg-white p-12 rounded-3xl border border-brand-line">
         <h2 className="text-lg font-black text-brand-ink mb-6 tracking-tighter uppercase text-[12px] tracking-[0.2em] border-b border-brand-line pb-4">Recent Activity</h2>
         <div className="flex flex-col items-center justify-center py-16 text-brand-muted">
            <BarChart3 className="w-12 h-12 text-brand-line mb-4" />
            <p className="text-sm font-medium">Real-time statistics will appear soon.</p>
         </div>
      </div>
    </div>
  );
}
