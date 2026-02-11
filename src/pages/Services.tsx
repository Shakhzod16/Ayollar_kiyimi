import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Scissors, Ruler, Sparkles, Wrench, Users, Send } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { businessInfo } from '@/data/business';

const Services = () => {
	const { t } = useTranslation();

	const services = [
		{ key: 'custom', icon: Ruler },
		{ key: 'national', icon: Sparkles },
		{ key: 'modern', icon: Scissors },
		{ key: 'alterations', icon: Wrench },
		{ key: 'bulk', icon: Users },
	];

	return (
		<Layout>
			<title>Donoxon - {t('services.title')}</title>
			<meta name='description' content={t('services.subtitle')} />

			<div className='section-padding bg-background'>
				<div className='container-custom'>
					{/* Header */}
					<div className='text-center mb-16'>
						<motion.h1
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							className='font-display text-4xl sm:text-5xl font-semibold text-foreground mb-4'>
							{t('services.title')}
						</motion.h1>
						<motion.p
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1 }}
							className='text-lg text-muted-foreground max-w-2xl mx-auto'>
							{t('services.subtitle')}
						</motion.p>
					</div>

					{/* Services Grid */}
					<div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16'>
						{services.map((service, index) => (
							<motion.div
								key={service.key}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.4, delay: index * 0.1 }}
								className='p-8 bg-card rounded-2xl shadow-soft hover:shadow-card transition-shadow'>
								<div className='w-16 h-16 mb-6 bg-primary/10 rounded-2xl flex items-center justify-center'>
									<service.icon className='h-8 w-8 text-primary' />
								</div>
								<h3 className='font-display text-2xl font-semibold text-foreground mb-3'>
									{t(`services.${service.key}.title`)}
								</h3>
								<p className='text-muted-foreground'>{t(`services.${service.key}.description`)}</p>
							</motion.div>
						))}
					</div>

					{/* CTA Section */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						className='bg-gradient-warm rounded-3xl p-8 sm:p-12 text-center text-primary-foreground'>
						<h2 className='font-display text-3xl sm:text-4xl font-semibold mb-4'>{t('services.cta')}</h2>
						<p className='text-primary-foreground/80 mb-8 max-w-xl mx-auto'>{t('services.custom.description')}</p>
						<Button asChild variant='secondary' size='xl'>
							<a href={businessInfo.telegramLink} target='_blank' rel='noopener noreferrer'>
								<Send className='h-5 w-5' />
								Telegram
							</a>
						</Button>
					</motion.div>
				</div>
			</div>
		</Layout>
	);
};

export default Services;
