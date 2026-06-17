import ProductCard from './ProductCard'

export default function ProductGrid({ products, variant = 'default' }) {
  if (!products?.length) return null

  const isFavorites = variant === 'favorites'

  return (
    <div
      className={isFavorites
        ? 'grid grid-cols-1 gap-x-6 gap-y-12 px-4 min-[520px]:grid-cols-2 md:grid-cols-3 md:px-0'
        : 'grid grid-cols-2 gap-4 px-4 md:grid-cols-3'}
    >
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          showColor={isFavorites}
          favoriteColor={isFavorites ? '#ff0050' : undefined}
        />
      ))}
    </div>
  )
}
