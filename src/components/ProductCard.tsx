import React from 'react';
import { ShoppingCart, Leaf } from 'lucide-react';
import { useShoppingCart } from '../context/ShoppingCartContext';
import { formatPrice } from '../lib/utils';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { DEFAULT_PRODUCT_IMAGE } from '../constants';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  currency: string;
  category: string;
  imageUrl: string;
  isDiscounted?: boolean;
  discountPercentage?: number;
}

export default function ProductCard({ id, name, price, currency, category, imageUrl, isDiscounted, discountPercentage }: ProductCardProps) {
  const { addToCart } = useShoppingCart();
  const { t, i18n } = useTranslation();

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = DEFAULT_PRODUCT_IMAGE;
  };

  const discountedPrice = isDiscounted && discountPercentage 
    ? price * (1 - discountPercentage / 100)
    : price;

  const originalPriceFormatted = formatPrice(price, currency);
  const currentPriceFormatted = formatPrice(discountedPrice, currency);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -8, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="bg-white rounded-[2.5rem] overflow-hidden border border-brand-line hover:border-brand-accent transition-all group flex flex-col shadow-sm hover:shadow-2xl hover:shadow-gray-200/50 relative"
    >
      <div className="relative aspect-square overflow-hidden bg-brand-bg p-4 flex items-center justify-center">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={name} 
            loading="lazy"
            className="w-full h-full object-cover rounded-[1.5rem] transition-transform duration-700 ease-out"
            referrerPolicy="no-referrer"
            onError={handleImageError}
          />
        ) : (
          <div className="w-full h-full bg-brand-accent-light rounded-2xl flex flex-col items-center justify-center gap-3">
             <Leaf className="w-12 h-12 text-brand-accent opacity-40" />
             <span className="text-[10px] font-black uppercase tracking-widest text-brand-accent opacity-30">{t('common.harvesting')}</span>
          </div>
        )}
        
        <div className={`absolute top-6 flex flex-col gap-2 ${i18n.language === 'ar' ? 'right-6' : 'left-6'} items-${i18n.language === 'ar' ? 'end' : 'start'}`}>
           <span className="bg-white/80 backdrop-blur-md text-brand-ink text-[8px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full shadow-sm border border-brand-line">
             {t(`common.${category}`)}
           </span>
           {isDiscounted && discountPercentage && (
             <span className="bg-brand-accent text-white text-[8px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full shadow-md">
               {discountPercentage}% {t('home.offers.badge')}
             </span>
           )}
        </div>

        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-brand-ink/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-8">
           <button 
             onClick={(e) => {
               e.stopPropagation();
               addToCart({ id, name, price: discountedPrice, currency, imageUrl, quantity: 1 });
             }}
             className="bg-white text-brand-ink w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-brand-accent hover:text-white"
           >
             {t('product.add_to_cart')}
           </button>
        </div>
      </div>
      
      <div className="p-6 pt-2 flex flex-col flex-grow">
        <div className="mb-4">
          <h3 className="font-black text-brand-ink tracking-tight text-lg leading-tight mb-1 group-hover:text-brand-accent transition-colors line-clamp-1">{name}</h3>
          <div className="flex items-center gap-2">
            <span className="text-xl font-black text-brand-ink tracking-tighter">{currentPriceFormatted.egp}</span>
            {isDiscounted && (
              <span className="text-xs text-brand-muted line-through opacity-50 decoration-brand-accent">{originalPriceFormatted.egp}</span>
            )}
          </div>
          <p className="text-[10px] text-brand-muted font-bold tracking-widest uppercase mt-1">{currentPriceFormatted.usd}</p>
        </div>
      </div>
    </motion.div>
  );
}
