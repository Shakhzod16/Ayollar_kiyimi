import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { marketplaces } from '@/data/business';

const Marketplace = () => {
	const { t } = useTranslation();

	const marketplaceDescriptions: Record<string, string> = {
		wildberries: t('marketplace.wildberries'),
		ozon: t('marketplace.ozon'),
		uzum: t('marketplace.uzum'),
		yandex: t('marketplace.yandex'),
	};

	return (
		<Layout>
			<title>Donoxon - {t('marketplace.title')}</title>
			<meta name='description' content={t('marketplace.subtitle')} />

			<div className='section-padding bg-background'>
				<div className='container-custom'>
					{/* Header */}
					<div className='text-center mb-16'>
						<motion.h1
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							className='font-display text-4xl sm:text-5xl font-semibold text-foreground mb-4'>
							{t('marketplace.title')}
						</motion.h1>
						<motion.p
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1 }}
							className='text-lg text-muted-foreground max-w-2xl mx-auto'>
							{t('marketplace.subtitle')}
						</motion.p>
					</div>

					{/* Marketplace Cards */}
					<div className='grid md:grid-cols-2 gap-6 max-w-4xl mx-auto'>
						{marketplaces.map((marketplace, index) => (
							<motion.div
								key={marketplace.id}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.4, delay: index * 0.1 }}
								className='p-8 bg-card rounded-2xl shadow-soft hover:shadow-card transition-all'>
								<div className='flex items-center gap-4 mb-4'>
									<div
										className='w-14 h-14 rounded-xl flex items-center justify-center text-primary-foreground font-bold text-xl'
										style={{ backgroundColor: marketplace.color }}>
										{marketplace.name[0]}
									</div>
									<h3 className='font-display text-2xl font-semibold text-foreground'>{marketplace.name}</h3>
								</div>
								<p className='text-muted-foreground mb-6'>{marketplaceDescriptions[marketplace.id]}</p>
								<Button asChild variant='outline' className='w-full'>
									<a href={marketplace.url} target='_blank' rel='noopener noreferrer'>
										{t('marketplace.openMarketplace')}
										<ExternalLink className='h-4 w-4' />
									</a>
								</Button>
							</motion.div>
						))}
					</div>
				</div>
			</div>
		</Layout>
	);
};

export default Marketplace;
