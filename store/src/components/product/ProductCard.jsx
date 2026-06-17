import { Link } from 'react-router-dom'
import { useFavorites } from '../../context/FavoritesContext'

function formatPrice(value) {
  return value ? `${Number(value).toLocaleString('uk-UA')} грн` : ''
}

function getProductColor(product) {
  const variantColor = product.variants?.find(variant => variant?.color)?.color
  const color = product.color || product.colorName || product.colors?.[0] || variantColor
  if (!color) return ''
  return typeof color === 'string' ? color : color.name || color.label || ''
}

function FavoriteHeartIcon({ filled, filledColor = '#86654f' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="41" viewBox="0 0 48 41" fill="none" aria-hidden="true">
      <path
        d="M44.9041 21.2938C40.0986 30.1229 27.8179 38.4327 23.5463 40.5101C6.88717 33.0313 0.408621 19.9088 0.0526537 14.5421C-0.80166 3.32391 8.95176 0.17312 13.9353 0C18.634 0 22.3004 3.80864 23.5463 5.71296C28.245 -1.35034 36.539 0 40.0986 1.55808C43.6583 3.28928 50.9166 10.2471 44.9041 21.2938Z"
        fill={filled ? filledColor : '#878383'}
      />
    </svg>
  )
}

export default function ProductCard({ product, showColor = false, favoriteColor }) {
  const { isFavorite, toggle } = useFavorites()
  const fav = isFavorite(product.id)
  const imageUrl = product.images?.[0] || product.mainImageUrl || product.image || ''
  const price = product.price ?? product.salePrice ?? product.basePrice
  const slug = product.slug || product.id
  const color = showColor ? getProductColor(product) : ''

  return (
    <article className="group block text-[#86654f]">
      <Link to={`/product/${slug}`} className="block overflow-hidden rounded-[10px] bg-white">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name}
            className="aspect-[385.338/513.716] w-full rounded-[10px] object-cover transition-opacity group-hover:opacity-90"
            loading="lazy"
          />
        ) : (
          <div className="flex aspect-[385.338/513.716] w-full items-center justify-center rounded-[10px] bg-white text-[18px] font-normal text-[#86654f]">
            Немає фото
          </div>
        )}
      </Link>

      <div className="relative pr-[56px] pt-2">
        <Link to={`/product/${slug}`} className="block">
          <h2 className="line-clamp-1 text-[18px] font-normal leading-tight text-[#86654f] md:text-[20px]">
            {product.name}
          </h2>
          {color && (
            <p className="mt-0.5 line-clamp-1 text-[16px] font-normal leading-tight text-[#86654f] md:text-[20px]">
              Колір - {color}
            </p>
          )}
          <p className="mt-1.5 text-[28px] font-extrabold leading-tight text-[#86654f] md:text-[30px]">
            {formatPrice(price)}
          </p>
        </Link>

        <button
          type="button"
          onClick={() => toggle(product.id)}
          className="absolute bottom-0 right-0 flex h-[41px] w-[48px] items-center justify-center text-[#848484] transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#86654f]/40"
          aria-label={fav ? 'Прибрати з обраного' : 'Додати в обране'}
        >
          <FavoriteHeartIcon filled={fav} filledColor={favoriteColor} />
        </button>
      </div>
    </article>
  )
}
