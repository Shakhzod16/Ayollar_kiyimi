import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
	children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
	return (
		<div className='min-h-screen flex flex-col'>
			<Header />
			<motion.main className='flex-1' initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
				{children}
			</motion.main>
			<Footer />
		</div>
	);
};

export default Layout;
