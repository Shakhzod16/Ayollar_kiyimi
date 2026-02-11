import { Images } from '@/lib/images';

/* ========================================================= */

export type Category = 'national' | 'modern' | 'sets' ;
export type Lang = 'uz' | 'ru' | 'en' | 'fr' | 'tr';
export type MultiLangText = Record<Lang, string>;

export interface Product {
	id: string;
	slug: string;
	name: MultiLangText;
	description: MultiLangText;
	price: number;
	category: Category;
	images: string[];
	sizes: string[];
	material: MultiLangText;
	careInstructions: MultiLangText;
	createdAt: string;
	isNew?: boolean;
	isBestseller?: boolean;
}

/* ================= SLUG GENERATOR ================= */

const slugify = (text: string) =>
	text
		.toLowerCase()
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/[^a-z0-9\s-]/g, '')
		.trim()
		.replace(/\s+/g, '-');

/* ================= RAW DATA (slug yo‘q) ================= */

const rawProducts = [
	{
		id: 'client_5',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 210000,
		category: 'sets' as Category,
		images: [Images.rasm13],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_6',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 210000,
		category: 'sets' as Category,
		images: [Images.rasm14],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_7',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 220000,
		category: 'sets' as Category,
		images: [Images.rasm19],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_8',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 220000,
		category: 'sets' as Category,
		images: [Images.rasm20],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_9',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 220000,
		category: 'sets' as Category,
		images: [Images.rasm23],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_10',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 130000,
		category: 'national' as Category,
		images: [Images.rasm27],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_11',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 130000,
		category: 'national' as Category,
		images: [Images.rasm28],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_12',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 130000,
		category: 'national' as Category,
		images: [Images.rasm29],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_13',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 100000,
		category: 'national' as Category,
		images: [Images.rasm30],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_14',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 100000,
		category: 'national' as Category,
		images: [Images.rasm32],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_15',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 200000,
		category: 'national' as Category,
		images: [Images.rasm35],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_16',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 200000,
		category: 'national' as Category,
		images: [Images.rasm36],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_17',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 150000,
		category: 'national' as Category,
		images: [Images.rasm37],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_18',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 150000,
		category: 'national' as Category,
		images: [Images.rasm38],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_19',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 70000,
		category: 'modern' as Category,
		images: [Images.rasm40],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
	{
		id: 'client_20',
		name: {
			uz: "Atlas modern ko'ylak",
			ru: 'Атласное современное платье',
			en: 'Atlas Modern Dress',
			fr: 'Robe moderne en Atlas',
			tr: 'Atlas Modern Elbise',
		},
		description: {
			uz: "Zamonaviy dizayndagi atlas ko'ylak.",
			ru: 'Современное платье из атласа.',
			en: 'Modern atlas dress.',
			fr: 'Robe moderne en atlas.',
			tr: 'Modern atlas elbise.',
		},
		price: 70000,
		category: 'modern' as Category,
		images: [Images.rasm44],
		sizes: ['S', 'M', 'L', 'XL', 'Custom'],
		material: {
			uz: 'Atlas ipak',
			ru: 'Атласный шёлк',
			en: 'Atlas silk',
			fr: 'Soie atlas',
			tr: 'Atlas ipek',
		},
		careInstructions: {
			uz: "Qo'lda yuvish",
			ru: 'Ручная стирка',
			en: 'Hand wash',
			fr: 'Lavage à la main',
			tr: 'El yıkama',
		},
		createdAt: '2026-02-15T10:00:00Z',
		isNew: true,
	},
];

/* ================= FINAL PRODUCTS ================= */

export const products: Product[] = rawProducts.map(p => ({
	...p,
	slug: slugify(p.name.en),
}));

/* ================= FUNCTIONS ================= */

export const getProductById = (id: string) => products.find(p => p.id === id);

export const getProductBySlug = (slug: string) => products.find(p => p.slug === slug);

export const getProductsByCategory = (category: Category | 'all') =>
	category === 'all' ? products : products.filter(p => p.category === category);

export const getBestsellers = () => products.filter(p => p.isBestseller);

export const isNewProduct = (product: Product) => {
	const created = new Date(product.createdAt).getTime();
	const now = Date.now();
	const diffDays = (now - created) / (1000 * 60 * 60 * 24);
	return diffDays <= 14;
};

export const getRelatedProducts = (product: Product) =>
	products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

export const searchProducts = (query: string, lang: Lang) => {
	const q = query.toLowerCase();
	return products.filter(p => p.name[lang].toLowerCase().includes(q));
};

export const formatPrice = (price: number, lang: Lang = 'uz') => {
	const currencyMap: Record<Lang, string> = {
		uz: 'UZS',
		ru: 'RUB',
		en: 'USD',
		fr: 'EUR',
		tr: 'TRY',
	};

	return new Intl.NumberFormat(lang, {
		style: 'currency',
		currency: currencyMap[lang],
		maximumFractionDigits: 0,
	}).format(price);
};
