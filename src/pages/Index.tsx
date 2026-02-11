import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Ruler, Award, Heart, ChevronDown } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import ProductCard from '@/components/products/ProductCard';
import { getBestsellers, products } from '@/data/products';
import { testimonials, businessInfo } from '@/data/business';
import { Images } from '@/lib/images';

const Index = () => {
	const { t, i18n } = useTranslation();
	const lang = i18n.language as 'uz' | 'ru' | 'en' | 'fr' | 'tr';
	const bestsellers = getBestsellers().slice(0, 4);

	const categories = [
		{ id: 'national', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600' },
		{ id: 'modern', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600' },
		{ id: 'sets', image: 'https://images.unsplash.com/photo-1485968579169-a6b68850d6c6?w=600' },
		{ id: 'accessories', image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600' },
	];

	const whyUsItems = [
		{ key: 'quality', icon: Sparkles },
		{ key: 'custom', icon: Ruler },
		{ key: 'traditional', icon: Award },
		{ key: 'detail', icon: Heart },
	];

	const faqItems = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'];

	return (
		<Layout>
			{/* SEO */}
			<title>Donoxon - {t('hero.title')}</title>
			<meta name='description' content={t('hero.subtitle')} />

			{/* Hero Section */}
			<section className='relative min-h-[90vh] flex items-center bg-gradient-hero overflow-hidden'>
				<div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558171813-4c088753af8f?w=1920')] bg-cover bg-center opacity-10" />
				<div className='container-custom relative z-10 py-20'>
					<div className='max-w-3xl'>
						<motion.span
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5 }}
							className='inline-block text-sm font-medium text-primary mb-4'>
							{t('about.established')}
						</motion.span>
						<motion.h1
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.1 }}
							className='font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-foreground mb-6 leading-tight'>
							{t('hero.title')}
						</motion.h1>
						<motion.p
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.2 }}
							className='text-lg sm:text-xl text-muted-foreground mb-8 max-w-xl'>
							{t('hero.subtitle')}
						</motion.p>
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.5, delay: 0.3 }}
							className='flex flex-wrap gap-4'>
							<Button asChild variant='hero' size='lg'>
								<Link to='/products'>
									{t('hero.cta_products')}
									<ArrowRight className='h-5 w-5' />
								</Link>
							</Button>
							<Button asChild variant='heroOutline' size='lg'>
								<Link to='/contact'>{t('hero.cta_contact')}</Link>
							</Button>
						</motion.div>
					</div>
				</div>

				{/* Scroll indicator */}
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 1 }}
					className='absolute bottom-8 left-1/2 -translate-x-1/2'>
					<motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
						<ChevronDown className='h-6 w-6 text-muted-foreground' />
					</motion.div>
				</motion.div>
			</section>

			{/* About Section */}
			<section id='about' className='section-padding bg-background'>
				<div className='container-custom'>
					<div className='grid md:grid-cols-2 gap-12 items-center'>
						{/* TEXT */}
						<motion.div
							initial={{ opacity: 0, x: -20 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true, margin: '-100px' }}
							transition={{ duration: 0.6 }}>
							<h2 className='font-display text-3xl sm:text-4xl font-semibold text-foreground mb-4'>
								{t('about.title')}
							</h2>

							<p className='text-lg text-primary font-medium mb-4'>{t('about.subtitle')}</p>

							<p className='text-muted-foreground mb-6 leading-relaxed'>{t('about.description')}</p>

							<div className='text-sm text-muted-foreground space-y-1'>
								<p className='font-medium'>{businessInfo.name}</p>
								<p>{businessInfo.address[lang] || businessInfo.address.en}</p>
							</div>
						</motion.div>

						{/* VIDEO */}
						<motion.div
							initial={{ opacity: 0, x: 20 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true, margin: '-100px' }}
							transition={{ duration: 0.6, delay: 0.2 }}
							className='relative'>
							<div className='aspect-[4/5] rounded-2xl overflow-hidden shadow-elevated bg-muted'>
								<video
									className='w-full h-full object-cover'
									src={Images.Video}
									autoPlay
									muted
									loop
									playsInline
									preload='none'
									poster='/poster.jpg'
								/>
							</div>

							{/* decorations */}
							<div className='absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10 blur-xl' />
							<div className='absolute -top-6 -right-6 w-24 h-24 bg-accent rounded-2xl -z-10 blur-xl' />
						</motion.div>
					</div>
				</div>
			</section>

			{/* Why Choose Us */}
			<section className='section-padding bg-background'>
				<div className='container-custom'>
					<div className='text-center mb-12'>
						<h2 className='font-display text-3xl sm:text-4xl font-semibold text-foreground mb-3'>{t('whyUs.title')}</h2>
						<p className='text-muted-foreground'>{t('whyUs.subtitle')}</p>
					</div>
					<div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6'>
						{whyUsItems.map((item, index) => (
							<motion.div
								key={item.key}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.4, delay: index * 0.1 }}
								className='p-6 bg-card rounded-xl shadow-soft text-center'>
								<div className='w-14 h-14 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center'>
									<item.icon className='h-7 w-7 text-primary' />
								</div>
								<h3 className='font-display text-xl font-semibold text-foreground mb-2'>
									{t(`whyUs.${item.key}.title`)}
								</h3>
								<p className='text-sm text-muted-foreground'>{t(`whyUs.${item.key}.description`)}</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			{/* Testimonials */}
			<section className='section-padding bg-background'>
				<div className='container-custom'>
					<div className='text-center mb-12'>
						<h2 className='font-display text-3xl sm:text-4xl font-semibold text-foreground mb-3'>
							{t('testimonials.title')}
						</h2>
						<p className='text-muted-foreground'>{t('testimonials.subtitle')}</p>
					</div>
					<div className='grid md:grid-cols-3 gap-6'>
						{testimonials.map((testimonial, index) => (
							<motion.div
								key={testimonial.id}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.4, delay: index * 0.1 }}
								className='p-6 bg-card rounded-xl shadow-soft'>
								<p className='text-muted-foreground mb-4 italic'>"{testimonial.text[lang] || testimonial.text.en}"</p>
								<div>
									<p className='font-medium text-foreground'>{testimonial.name[lang] || testimonial.name.en}</p>
									<p className='text-sm text-muted-foreground'>
										{testimonial.location[lang] || testimonial.location.en}
									</p>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			{/* FAQ */}
			<section className='section-padding bg-secondary/30'>
				<div className='container-custom'>
					<div className='text-center mb-12'>
						<h2 className='font-display text-3xl sm:text-4xl font-semibold text-foreground mb-3'>{t('faq.title')}</h2>
						<p className='text-muted-foreground'>{t('faq.subtitle')}</p>
					</div>
					<div className='max-w-3xl mx-auto'>
						<Accordion type='single' collapsible className='space-y-4'>
							{faqItems.map((item, index) => {
								const uniqueValue = `faq-${index}`;

								return (
									<AccordionItem
										key={uniqueValue}
										value={uniqueValue}
										className='bg-card rounded-xl px-6 border-none shadow-soft'>
										<AccordionTrigger className='text-left font-display text-lg hover:no-underline'>
											{t(`faq.${item}`)}
										</AccordionTrigger>

										<AccordionContent className='text-muted-foreground'>{t(`faq.a${index + 1}`)}</AccordionContent>
									</AccordionItem>
								);
							})}
						</Accordion>
					</div>
				</div>
			</section>

			{/* CTA */}
			<section className='section-padding bg-primary text-primary-foreground'>
				<div className='container-custom text-center'>
					<h2 className='font-display text-3xl sm:text-4xl font-semibold mb-4'>{t('services.cta')}</h2>
					<p className='text-primary-foreground/80 mb-8 max-w-xl mx-auto'>{t('about.description').slice(0, 100)}...</p>
					<Button asChild variant='secondary' size='lg'>
						<a href={businessInfo.telegramLink} target='_blank' rel='noopener noreferrer'>
							{t('products.orderViaTelegram')}
							<ArrowRight className='h-5 w-5' />
						</a>
					</Button>
				</div>
			</section>
		</Layout>
	);
};

export default Index;
