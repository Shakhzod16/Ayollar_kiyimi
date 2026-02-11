import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Phone, Send, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { z } from 'zod';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { businessInfo } from '@/data/business';
import { cn } from '@/lib/utils';

const Contact = () => {
	const { t, i18n } = useTranslation();
	const lang = i18n.language as 'uz' | 'ru' | 'en' | 'fr' | 'tr';

	const [formData, setFormData] = useState({
		name: '',
		email: '',
		message: '',
	});
	const [errors, setErrors] = useState<Record<string, string>>({});
	const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

	const contactSchema = z.object({
		name: z.string().trim().min(1, 'Required').max(100),
		email: z.string().trim().min(1, 'Required').max(255),
		message: z.string().trim().min(1, 'Required').max(1000),
	});

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();

		const result = contactSchema.safeParse(formData);

		if (!result.success) {
			const fieldErrors: Record<string, string> = {};
			result.error.errors.forEach(err => {
				if (err.path[0]) {
					fieldErrors[err.path[0] as string] = err.message;
				}
			});
			setErrors(fieldErrors);
			setStatus('error');
			return;
		}

		// Simulate form submission
		setErrors({});
		setStatus('success');
		setFormData({ name: '', email: '', message: '' });
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
		if (errors[e.target.name]) {
			setErrors({ ...errors, [e.target.name]: '' });
		}
	};

	return (
		<Layout>
			<title>Donoxon - {t('contact.title')}</title>
			<meta name='description' content={t('contact.subtitle')} />

			<div className='section-padding bg-background'>
				<div className='container-custom'>
					{/* Header */}
					<div className='text-center mb-16'>
						<motion.h1
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							className='font-display text-4xl sm:text-5xl font-semibold text-foreground mb-4'>
							{t('contact.title')}
						</motion.h1>
						<motion.p
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.1 }}
							className='text-lg text-muted-foreground'>
							{t('contact.subtitle')}
						</motion.p>
					</div>

					<div className='grid lg:grid-cols-2 gap-12'>
						{/* Contact Info */}
						<motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
							<div className='space-y-8'>
								{/* Address */}
								<div className='flex gap-4'>
									<div className='w-12 h-12 shrink-0 bg-primary/10 rounded-xl flex items-center justify-center'>
										<MapPin className='h-6 w-6 text-primary' />
									</div>
									<div>
										<h3 className='font-display text-lg font-semibold text-foreground mb-1'>{t('contact.address')}</h3>
										<p className='text-muted-foreground'>{businessInfo.address[lang] || businessInfo.address.en}</p>
										<p className='text-sm text-primary mt-2'>📍 {t('contact.locationNote')}</p>
									</div>
								</div>

								{/* Phone */}
								<div className='flex gap-4'>
									<div className='w-12 h-12 shrink-0 bg-primary/10 rounded-xl flex items-center justify-center'>
										<Phone className='h-6 w-6 text-primary' />
									</div>
									<div>
										<h3 className='font-display text-lg font-semibold text-foreground mb-1'>{t('contact.phone')}</h3>
										<a
											href={`tel:${businessInfo.phoneClean}`}
											className='text-muted-foreground hover:text-primary transition-colors'>
											{businessInfo.phone}
										</a>
									</div>
								</div>

								{/* Telegram */}
								<div className='flex gap-4'>
									<div className='w-12 h-12 shrink-0 bg-primary/10 rounded-xl flex items-center justify-center'>
										<Send className='h-6 w-6 text-primary' />
									</div>
									<div>
										<h3 className='font-display text-lg font-semibold text-foreground mb-1'>{t('contact.telegram')}</h3>
										<a
											href={businessInfo.telegramLink}
											target='_blank'
											rel='noopener noreferrer'
											className='text-muted-foreground hover:text-primary transition-colors'>
											{businessInfo.telegram}
										</a>
									</div>
								</div>
							</div>

							{/* Map Placeholder */}
							<div className='mt-8 p-6 bg-secondary rounded-2xl'>
								<h3 className='font-display text-lg font-semibold text-foreground mb-2'>{t('contact.map.title')}</h3>
								<p className='text-muted-foreground mb-4'>{t('contact.map.description')}</p>

								<div className='aspect-video rounded-xl overflow-hidden'>
									<iframe
										src='https://www.google.com/maps?q=20.808139,0.000000&z=14&output=embed'
										width='100%'
										height='100%'
										style={{ border: 0 }}
										allowFullScreen
										loading='lazy'
										referrerPolicy='no-referrer-when-downgrade'></iframe>
								</div>
							</div>
						</motion.div>

						{/* Contact Form */}
						<motion.div
							initial={{ opacity: 0, x: 20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.5, delay: 0.1 }}>
							<form onSubmit={handleSubmit} className='p-8 bg-card rounded-2xl shadow-soft'>
								<div className='space-y-6'>
									{/* Name */}
									<div>
										<Label htmlFor='name' className='text-foreground'>
											{t('contact.form.name')}
										</Label>
										<Input
											id='name'
											name='name'
											value={formData.name}
											onChange={handleChange}
											className={cn('mt-2', errors.name && 'border-destructive')}
											aria-invalid={!!errors.name}
										/>
										{errors.name && <p className='text-sm text-destructive mt-1'>{errors.name}</p>}
									</div>

									{/* Email/Phone */}
									<div>
										<Label htmlFor='email' className='text-foreground'>
											{t('contact.form.email')}
										</Label>
										<Input
											id='email'
											name='email'
											value={formData.email}
											onChange={handleChange}
											className={cn('mt-2', errors.email && 'border-destructive')}
											aria-invalid={!!errors.email}
										/>
										{errors.email && <p className='text-sm text-destructive mt-1'>{errors.email}</p>}
									</div>

									{/* Message */}
									<div>
										<Label htmlFor='message' className='text-foreground'>
											{t('contact.form.message')}
										</Label>
										<Textarea
											id='message'
											name='message'
											value={formData.message}
											onChange={handleChange}
											rows={5}
											className={cn('mt-2', errors.message && 'border-destructive')}
											aria-invalid={!!errors.message}
										/>
										{errors.message && <p className='text-sm text-destructive mt-1'>{errors.message}</p>}
									</div>

									{/* Status Messages */}
									{status === 'success' && (
										<div className='flex items-center gap-2 text-primary'>
											<CheckCircle className='h-5 w-5' />
											<span>{t('contact.form.success')}</span>
										</div>
									)}

									<Button type='submit' size='lg' className='w-full'>
										{t('contact.form.submit')}
									</Button>
								</div>
							</form>
						</motion.div>
					</div>
				</div>
			</div>
		</Layout>
	);
};

export default Contact;
