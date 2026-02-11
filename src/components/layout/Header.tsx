import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { languages } from '@/i18n';
import { cn } from '@/lib/utils';
import Images from '@/lib/images';

const Header = () => {
	const { t, i18n } = useTranslation();
	const location = useLocation();
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	const navItems = [
		{ path: '/', label: t('nav.home') },
		{ path: '/products', label: t('nav.products') },
		{ path: '/services', label: t('nav.services') },
		{ path: '/marketplace', label: t('nav.marketplace') },
		{ path: '/contact', label: t('nav.contact') },
	];

	const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

	const changeLanguage = (code: string) => {
		i18n.changeLanguage(code);
	};

	return (
		<header className='sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80'>
			<nav className='container-custom mt-2 flex h-16 items-center justify-between' aria-label='Main navigation'>
				{/* Logo */}
				<Link to='/' className='flex items-center gap-2' aria-label='Home'>
					<span className='w-[120px]'><img src={Images.LogoImg} alt=""  /></span>
				</Link>

				{/* Desktop Navigation */}
				<div className='hidden md:flex items-center gap-8'>
					{navItems.map(item => (
						<Link
							key={item.path}
							to={item.path}
							className={cn(
								'text-sm font-medium transition-colors link-underline',
								location.pathname === item.path ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
							)}>
							{item.label}
						</Link>
					))}
				</div>

				{/* Language Switcher & Mobile Menu Toggle */}
				<div className='flex items-center gap-4'>
					{/* Language Dropdown */}
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button variant='ghost' size='sm' className='gap-2' aria-label='Select language'>
								<span className='text-lg'>{currentLanguage.flag}</span>
								<span className='hidden sm:inline text-sm'>{currentLanguage.code.toUpperCase()}</span>
								<ChevronDown className='h-4 w-4 opacity-50' />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align='end'>
							{languages.map(lang => (
								<DropdownMenuItem
									key={lang.code}
									onClick={() => changeLanguage(lang.code)}
									className={cn('gap-2 cursor-pointer', lang.code === i18n.language && 'bg-accent')}>
									<span className='text-lg'>{lang.flag}</span>
									<span>{lang.name}</span>
								</DropdownMenuItem>
							))}
						</DropdownMenuContent>
					</DropdownMenu>

					{/* Mobile Menu Toggle */}
					<Button
						variant='ghost'
						size='icon'
						className='md:hidden'
						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
						aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
						aria-expanded={mobileMenuOpen}>
						{mobileMenuOpen ? <X className='h-5 w-5' /> : <Menu className='h-5 w-5' />}
					</Button>
				</div>
			</nav>

			{/* Mobile Navigation */}
			<AnimatePresence>
				{mobileMenuOpen && (
					<motion.div
						initial={{ opacity: 0, height: 0 }}
						animate={{ opacity: 1, height: 'auto' }}
						exit={{ opacity: 0, height: 0 }}
						className='md:hidden border-t border-border/50 bg-background'>
						<div className='container-custom py-4 flex flex-col gap-2'>
							{navItems.map(item => (
								<Link
									key={item.path}
									to={item.path}
									onClick={() => setMobileMenuOpen(false)}
									className={cn(
										'py-3 px-4 rounded-lg text-sm font-medium transition-colors',
										location.pathname === item.path
											? 'bg-primary/10 text-primary'
											: 'text-muted-foreground hover:bg-accent hover:text-foreground',
									)}>
									{item.label}
								</Link>
							))}
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</header>
	);
};

export default Header;
