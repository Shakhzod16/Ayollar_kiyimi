import { useTranslation } from 'react-i18next';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Product, formatPrice } from '@/data/products';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useWishlist } from '@/hooks/useWishlist';

interface ProductCardProps {
	product: Product;
	index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
	const { t, i18n } = useTranslation();
	const { isInWishlist, toggleWishlist } = useWishlist();
	const lang = i18n.language as keyof typeof product.name;

	const inWishlist = isInWishlist(product.id);

	return (
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4, delay: index * 0.1 }}
			className='group bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-300'>
			{/* Image */}
			<Link to={`/products/${product.id}`} className='block relative aspect-[3/4] overflow-hidden'>
				<img
					src={product.images[0]}
					alt={product.name[lang] || product.name.en}
					className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
					loading='lazy'
				/>

				{/* Wishlist Button */}
				<Button
					variant='ghost'
					size='icon'
					onClick={e => {
						e.preventDefault();
						toggleWishlist(product.id);
					}}
					className={cn(
						'absolute top-3 right-3 bg-background/80 backdrop-blur-sm hover:bg-background',
						inWishlist && 'text-destructive',
					)}
					aria-label={inWishlist ? t('products.removeFromWishlist') : t('products.addToWishlist')}>
					<Heart className={cn('h-5 w-5', inWishlist && 'fill-current')} />
				</Button>
			</Link>

			{/* Content */}
			<div className='p-4'>
				<Link to={`/products/${product.id}`}>
					<h3 className='font-display text-lg font-medium text-foreground mb-1 line-clamp-1 hover:text-primary transition-colors'>
						{product.name[lang] || product.name.en}
					</h3>
				</Link>
				<p className='text-lg font-semibold text-primary'>
					{formatPrice(product.price)} {t('common.currency')}
				</p>
			</div>
		</motion.div>
	);
};

export default ProductCard;
