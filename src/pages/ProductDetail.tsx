import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Heart, Phone, Send, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getProductById, formatPrice } from '@/data/products';
import { businessInfo } from '@/data/business';
import { useWishlist } from '@/hooks/useWishlist';
import { cn } from '@/lib/utils';

const ProductDetail = () => {
	const { id } = useParams<{ id: string }>();
	const { t, i18n } = useTranslation();
	const { isInWishlist, toggleWishlist } = useWishlist();
	const lang = i18n.language as 'uz' | 'ru' | 'en' | 'fr' | 'tr';

	const product = getProductById(id || '');

	if (!product) {
		return (
			<Layout>
				<div className='section-padding bg-background'>
					<div className='container-custom text-center'>
						<h1 className='font-display text-2xl font-semibold mb-4'>Product not founded
						</h1>
						<Button asChild>
							<Link to='/products'>
								<ArrowLeft className='h-4 w-4' />
								Back to Products
							</Link>
						</Button>
					</div>
				</div>
			</Layout>
		);
	}

	const inWishlist = isInWishlist(product.id);

	const telegramMessage = encodeURIComponent(
		`${t('products.orderViaTelegram')}: ${product.name[lang] || product.name.en} - ${formatPrice(product.price)} ${t('common.currency')}`,
	);
	const telegramLink = `${businessInfo.telegramLink}?text=${telegramMessage}`;

	return (
		<Layout>
			<title>{product.name[lang] || product.name.en} - Donoxon</title>
			<meta name='description' content={product.description[lang] || product.description.en} />

			<div className='section-padding bg-background'>
				<div className='container-custom'>
					{/* Breadcrumb */}
					<nav className='flex items-center gap-2 text-sm text-muted-foreground mb-8' aria-label='Breadcrumb'>
						<Link to='/' className='hover:text-foreground transition-colors'>
							{t('nav.home')}
						</Link>
						<ChevronRight className='h-4 w-4' />
						<Link to='/products' className='hover:text-foreground transition-colors'>
							{t('nav.products')}
						</Link>
						<ChevronRight className='h-4 w-4' />
						<span className='text-foreground'>{product.name[lang] || product.name.en}</span>
					</nav>

					<div className='grid lg:grid-cols-2 gap-8 lg:gap-12'>
						{/* Images */}
						<motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
							<div className='aspect-[3/4] rounded-2xl overflow-hidden shadow-elevated bg-muted'>
								<img
									src={product.images[0]}
									alt={product.name[lang] || product.name.en}
									className='w-full h-full object-cover'
								/>
							</div>
							{product.images.length > 1 && (
								<div className='flex gap-3 mt-4'>
									{product.images.map((image, index) => (
										<div
											key={index}
											className='w-20 h-24 rounded-lg overflow-hidden bg-muted cursor-pointer ring-2 ring-transparent hover:ring-primary transition-all'>
											<img src={image} alt='' className='w-full h-full object-cover' />
										</div>
									))}
								</div>
							)}
						</motion.div>

						{/* Details */}
						<motion.div
							initial={{ opacity: 0, x: 20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.5, delay: 0.1 }}>
							<h1 className='font-display text-3xl sm:text-4xl font-semibold text-foreground mb-4'>
								{product.name[lang] || product.name.en}
							</h1>

							<p className='text-3xl font-bold text-primary mb-6'>
								{formatPrice(product.price)} {t('common.currency')}
							</p>

							{/* Description */}
							<div className='mb-6'>
								<h2 className='font-display text-lg font-semibold text-foreground mb-2'>{t('products.description')}</h2>
								<p className='text-muted-foreground'>{product.description[lang] || product.description.en}</p>
							</div>

							{/* Sizes */}
							<div className='mb-6'>
								<h2 className='font-display text-lg font-semibold text-foreground mb-3'>{t('products.sizes')}</h2>
								<div className='flex flex-wrap gap-2'>
									{product.sizes.map(size => (
										<div key={size} className='px-4 py-2 border border-border rounded-lg text-sm font-medium'>
											{size === 'Custom' ? t('products.customSize') : size}
										</div>
									))}
								</div>
							</div>

							{/* Material */}
							<div className='mb-6'>
								<h2 className='font-display text-lg font-semibold text-foreground mb-2'>{t('products.material')}</h2>
								<p className='text-muted-foreground'>{product.material[lang] || product.material.en}</p>
							</div>

							{/* Care Instructions */}
							<div className='mb-8'>
								<h2 className='font-display text-lg font-semibold text-foreground mb-2'>
									{t('products.careInstructions')}
								</h2>
								<p className='text-muted-foreground'>{product.careInstructions[lang] || product.careInstructions.en}</p>
							</div>

							{/* Actions */}
							<div className='flex flex-col sm:flex-row gap-3'>
								<Button asChild variant='telegram' size='lg' className='flex-1'>
									<a href={telegramLink} target='_blank' rel='noopener noreferrer'>
										<Send className='h-5 w-5' />
										{t('products.orderViaTelegram')}
									</a>
								</Button>
								<Button asChild variant='outline' size='lg'>
									<a href={`tel:${businessInfo.phoneClean}`}>
										<Phone className='h-5 w-5' />
										{t('products.call')}
									</a>
								</Button>
								<Button
									variant='outline'
									size='lg'
									onClick={() => toggleWishlist(product.id)}
									className={cn(inWishlist && 'text-destructive border-destructive')}
									aria-label={inWishlist ? t('products.removeFromWishlist') : t('products.addToWishlist')}>
									<Heart className={cn('h-5 w-5', inWishlist && 'fill-current')} />
								</Button>
							</div>
						</motion.div>
					</div>
				</div>
			</div>
		</Layout>
	);
};

export default ProductDetail;
