const ProductCardSkeleton = () => {
	return (
		<div className='bg-card rounded-xl overflow-hidden shadow-soft animate-pulse'>
			{/* Image Skeleton */}
			<div className='aspect-[3/4] bg-muted' />

			{/* Content Skeleton */}
			<div className='p-4 space-y-3'>
				<div className='h-5 bg-muted rounded w-3/4' />
				<div className='h-5 bg-muted rounded w-1/3' />
			</div>
		</div>
	);
};

export default ProductCardSkeleton;
