import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Package } from 'lucide-react';
import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import ProductCard from '@/components/products/ProductCard';

/* 🔥 TO‘G‘RI IMPORT */
import { getProductsByCategory, isNewProduct, type Category } from '@/data/products';

type SortType = 'newest' | 'priceLow' | 'priceHigh';

const Products = () => {
	const { t, i18n } = useTranslation();
	const [searchParams, setSearchParams] = useSearchParams();
	const lang = i18n.language as 'uz' | 'ru' | 'en' | 'fr' | 'tr';

	const [searchQuery, setSearchQuery] = useState('');
	const [sortBy, setSortBy] = useState<SortType>('newest');

	/* ================= CATEGORY ================= */

	const categoryFromUrl = (searchParams.get('category') as Category | null) || 'all';

	const categories: { id: Category | 'all'; label: string }[] = [
		{ id: 'all', label: t('products.allCategories') },
		{ id: 'national', label: t('categories.national') },
		{ id: 'modern', label: t('categories.modern') },
		{ id: 'sets', label: t('categories.sets') },
	];

	const handleCategoryChange = (category: Category | 'all') => {
		const params = new URLSearchParams(searchParams);

		if (category === 'all') {
			params.delete('category');
		} else {
			params.set('category', category);
		}

		setSearchParams(params);
	};

	/* ================= SORT TYPE GUARD (ENG MUHIM) ================= */

	const handleSortChange = (value: string) => {
		if (value === 'newest' || value === 'priceLow' || value === 'priceHigh') {
			setSortBy(value);
		}
	};

	/* ================= FILTER + SORT ================= */

	const filteredAndSortedProducts = useMemo(() => {
		let filtered = getProductsByCategory(categoryFromUrl);

		// SEARCH
		if (searchQuery.trim()) {
			const query = searchQuery.toLowerCase();

			filtered = filtered.filter(product => {
				const name = product.name[lang] || product.name.en;
				const description = product.description[lang] || product.description.en;

				return name.toLowerCase().includes(query) || description.toLowerCase().includes(query);
			});
		}

		// SORT
		switch (sortBy) {
			case 'priceLow':
				return [...filtered].sort((a, b) => a.price - b.price);

			case 'priceHigh':
				return [...filtered].sort((a, b) => b.price - a.price);

			case 'newest':
			default:
				return [...filtered].sort((a, b) => {
					const aNew = isNewProduct(a) ? 1 : 0;
					const bNew = isNewProduct(b) ? 1 : 0;
					return bNew - aNew;
				});
		}
	}, [categoryFromUrl, searchQuery, sortBy, lang]);

	return (
		<Layout>
			<div className='section-padding bg-background'>
				<div className='container-custom'>
					{/* Header */}
					<div className='text-center mb-12'>
						<h1 className='font-display text-4xl sm:text-5xl font-semibold text-foreground mb-3'>
							{t('products.title')}
						</h1>
						<p className='text-muted-foreground text-lg'>{t('products.subtitle')}</p>
					</div>

					{/* Filters */}
					<div className='flex flex-col lg:flex-row gap-4 mb-8'>
						{/* Search */}
						<div className='relative flex-1 max-w-md'>
							<Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground' />
							<Input
								type='text'
								placeholder={t('products.search')}
								value={searchQuery}
								onChange={e => setSearchQuery(e.target.value)}
								className='pl-10'
							/>
						</div>

						{/* Sort */}
						<Select value={sortBy} onValueChange={handleSortChange}>
							<SelectTrigger className='w-full lg:w-48'>
								<SlidersHorizontal className='h-4 w-4 mr-2' />
								<SelectValue placeholder={t('products.sort')} />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value='newest'>{t('products.sortOptions.newest')}</SelectItem>
								<SelectItem value='priceLow'>{t('products.sortOptions.priceLow')}</SelectItem>
								<SelectItem value='priceHigh'>{t('products.sortOptions.priceHigh')}</SelectItem>
							</SelectContent>
						</Select>
					</div>

					{/* Categories */}
					<div className='flex flex-wrap gap-2 mb-8'>
						{categories.map(category => (
							<Button
								key={category.id}
								variant={categoryFromUrl === category.id ? 'default' : 'outline'}
								size='sm'
								onClick={() => handleCategoryChange(category.id)}>
								{category.label}
							</Button>
						))}
					</div>

					{/* Products */}
					{filteredAndSortedProducts.length > 0 ? (
						<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6'>
							{filteredAndSortedProducts.map((product, index) => (
								<ProductCard key={product.id} product={product} index={index} />
							))}
						</div>
					) : (
						<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className='text-center py-16'>
							<Package className='h-16 w-16 mx-auto text-muted-foreground/50 mb-4' />
							<h3 className='font-display text-xl font-semibold text-foreground mb-2'>{t('products.noProducts')}</h3>
							<p className='text-muted-foreground'>{t('products.noProductsDesc')}</p>
						</motion.div>
					)}
				</div>
			</div>
		</Layout>
	);
};

export default Products;
