import { useState, useEffect } from 'react';
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import ProductCard from '../components/ProductCard';
import PromotionBanner from '../components/PromotionBanner';
import { Search, Filter, Loader2, ArrowLeft, ShoppingBag, Leaf, RefreshCcw, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ProductSkeleton } from '../components/Skeleton';
import { motion, AnimatePresence } from 'motion/react';

interface Product {
  id: string;
  name: string;
  price: number;
  currency: string;
  category: string;
  imageUrl: string;
  isDiscounted?: boolean;
  discountPercentage?: number;
}

export default function Home() {
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const productData: Product[] = [];
      snapshot.forEach((doc) => {
        productData.push({ id: doc.id, ...doc.data() } as Product);
      });
      setProducts(productData);
      setLoading(false);
      setPermissionError(false);
    }, (error) => {
      console.error("Home products listener failed:", error);
      if (error.code === 'permission-denied') {
        setPermissionError(true);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const [permissionError, setPermissionError] = useState(false);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="container mx-auto px-10 py-12 space-y-12">
        <div className="h-64 bg-brand-bg animate-pulse rounded-[3rem]" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (permissionError) {
    return (
      <div className="max-w-2xl mx-auto py-20 px-6 text-center">
        <div className="bg-red-50 p-12 rounded-3xl border border-red-100">
          <Filter className="w-16 h-16 text-red-300 mx-auto mb-6" />
          <h2 className="text-2xl font-black text-brand-ink tracking-tighter mb-4">{t('home.access_denied')}</h2>
          <p className="text-brand-muted font-medium mb-8 leading-relaxed">
            {t('home.access_denied_sub')}
          </p>
          <div className="bg-white p-6 rounded-2xl border border-red-100 text-left space-y-2 text-xs text-red-800 rtl:text-right">
             <p className="font-bold flex items-center gap-2"><ArrowLeft className="w-3 h-3 rtl:rotate-180"/> {t('home.access_denied_help')}</p>
             <ol className="list-decimal list-inside space-y-1 opacity-80">
                <li>{t('home.access_denied_step1')}</li>
                <li>{t('home.access_denied_step2')}</li>
                <li>{t('home.access_denied_step3')}</li>
                <li>{t('home.access_denied_step4')}</li>
             </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-16 pb-20">
      {/* Promotion Banners */}
      <PromotionBanner />

      {/* Hero Section */}
      <section className="bg-brand-ink text-white rounded-[3rem] p-12 md:p-20 relative overflow-hidden group">
        <div className="relative z-10 max-w-2xl">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-brand-accent font-black text-[10px] uppercase tracking-[0.4em] mb-6 block"
          >
            {t('home.hero.badge')}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter mb-8"
          >
            {t('home.hero.title')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-brand-bg/60 leading-relaxed font-medium max-w-md"
          >
            {t('home.hero.subtitle')}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 flex flex-wrap gap-4"
          >
            <button className="bg-brand-accent text-white px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-white hover:text-brand-ink transition-all shadow-2xl shadow-brand-accent/20">
              {t('home.shop_now') || 'Start Shopping'}
            </button>
            <div className="flex -space-x-3 rtl:space-x-reverse items-center">
               {[1,2,3].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-ink bg-brand-bg flex items-center justify-center text-[10px] font-black italic shadow-xl">
                   {String.fromCharCode(64 + i)}
                 </div>
               ))}
               <span className="ml-6 rtl:mr-6 text-[10px] font-black uppercase tracking-widest text-white/40">Trusted by 2k+ families</span>
            </div>
          </motion.div>
        </div>
        
        {/* Abstract Shapes */}
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block overflow-hidden pointer-events-none">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-accent rounded-full blur-[120px] opacity-10 animate-pulse"></div>
           <Leaf className="absolute top-20 right-20 w-40 h-40 text-brand-accent opacity-5 rotate-12 group-hover:rotate-45 transition-transform duration-[3s]" />
           <Leaf className="absolute bottom-20 right-40 w-24 h-24 text-brand-accent opacity-5 -rotate-12 translate-y-10 group-hover:translate-y-0 transition-transform duration-[2s]" />
        </div>
      </section>

      {/* Filter & Search Bar - Fixed Top on Scroll */}
      <div className="sticky top-4 z-40">
        <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-xl border border-brand-line shadow-2xl shadow-gray-200/50 rounded-[2.5rem] p-3 flex flex-col md:flex-row gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {['all', 'vegetables', 'fruits'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3.5 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all whitespace-nowrap shadow-sm border ${
                  activeCategory === cat 
                    ? 'bg-brand-ink text-brand-bg border-brand-ink' 
                    : 'bg-brand-bg text-brand-muted border-transparent hover:border-brand-accent'
                }`}
              >
                {t(`common.${cat}`)}
              </button>
            ))}
          </div>

          <div className="relative flex-grow min-w-[300px]">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted z-10" />
            <input 
              type="text" 
              placeholder={t('home.search_placeholder')} 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-4 bg-brand-bg/50 border-none rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all text-sm font-bold tracking-tight text-brand-ink"
            />
          </div>
        </div>
      </div>

      {/* Product Grid Section */}
      <section className="space-y-10">
        <div className="flex items-end justify-between border-b-2 border-brand-ink/5 pb-8">
           <div className="space-y-2">
             <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-brand-accent animate-ping" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-muted">{t('home.hero.badge')}</span>
             </div>
             <h2 className="text-4xl font-black text-brand-ink tracking-tighter uppercase italic leading-none">
                {activeCategory === 'all' ? t('home.all_products') || 'The Harvest' : t(`common.${activeCategory}`)}
             </h2>
           </div>
           <div className="hidden lg:flex items-center gap-4 text-brand-muted">
              <span className="text-[10px] font-black uppercase tracking-widest bg-brand-bg px-4 py-2 rounded-full border border-brand-line">
                {filteredProducts.length} {t('home.items_available') || 'Items'}
              </span>
           </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, idx) => (
                <motion.div 
                   key={product.id}
                   layout
                   initial={{ opacity: 0, y: 30 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, scale: 0.9 }}
                   transition={{ delay: idx * 0.05 }}
                >
                  <ProductCard {...product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-40 bg-white rounded-[4rem] border border-brand-line shadow-inner"
          >
             <div className="w-24 h-24 bg-brand-bg rounded-3xl flex items-center justify-center mx-auto mb-8 transform -rotate-6 border border-brand-line">
                <ShoppingBag className="w-10 h-10 text-brand-muted" />
             </div>
             <h3 className="text-3xl font-black text-brand-ink tracking-tighter mb-4">{t('home.no_products')}</h3>
             <p className="text-brand-muted font-medium mb-10 max-w-xs mx-auto">{t('home.no_products_sub')}</p>
             <button onClick={() => { setSearchTerm(''); setActiveCategory('all'); }} className="bg-brand-ink text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-brand-accent transition-all shadow-xl shadow-gray-200">
                Clear all filters
             </button>
          </motion.div>
        )}
      </section>

      {/* Values Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
         {[
           { icon: <Leaf className="w-8 h-8 text-green-500" />, title: 'Certified Fresh', desc: 'Sourced directly from organic certified farms every dawn.' },
           { icon: <RefreshCcw className="w-8 h-8 text-blue-500" />, title: 'Eco-Packaging', desc: '100% biodegradable and zero-plastic delivery Promise.' },
           { icon: <ArrowRight className="w-8 h-8 text-brand-accent" />, title: '60-Min Rocket', desc: 'Hyper-local logistics ensuring freshness is never lost.' }
         ].map((val, idx) => (
           <div key={idx} className="bg-white p-12 rounded-[3rem] border border-brand-line hover:shadow-2xl hover:shadow-gray-100 transition-all group">
              <div className="w-16 h-16 bg-brand-bg rounded-2xl flex items-center justify-center mb-8 border border-brand-line group-hover:scale-110 group-hover:rotate-3 transition-transform">
                {val.icon}
              </div>
              <h4 className="text-xl font-black text-brand-ink mb-3 uppercase tracking-tight">{val.title}</h4>
              <p className="text-brand-muted text-sm font-medium leading-relaxed">{val.desc}</p>
           </div>
         ))}
      </section>
    </div>
  );
}
