import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Heart, ChevronLeft } from 'lucide-react'
import { fetchProductById } from '../lib/productsService'
import { useCart } from '../context/CartContext'
import { useFavorites } from '../context/FavoritesContext'
import { useToast } from '../hooks/useToast'
import { Spinner } from '../components/ui'
import { addRecentlyViewedProduct } from '../lib/recentViews'
import { clsx } from 'clsx'

function getColorKey(color) {
  return color?.code || color?.name || color || ''
}

function getColorLabel(color) {
  return color?.name || color || ''
}

function getColorValue(color) {
  return color?.hex || color || '#f3daca'
}

function getVariantSizes(variant) {
  return Object.entries(variant?.sizes || {})
    .filter(([, stock]) => Number(stock) > 0)
    .map(([size]) => size)
}

function getProductGallery(product, variant) {
  const images = [
    product?.mainImageUrl,
    product?.image,
    ...(product?.images || []),
    ...(variant?.images || []),
  ].filter(Boolean)

  return images.filter((image, index, all) => all.indexOf(image) === index)
}

export default function Product() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const { isFavorite, toggle } = useFavorites()
  const showToast = useToast()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedVariant, setSelectedVariant] = useState(null)

  useEffect(() => {
    setLoading(true)
    setActiveImage(0)
    setSelectedSize(null)
    fetchProductById(slug)
      .then(p => {
        setProduct(p)
        setSelectedVariant(p?.variants?.[0] || null)
      })
      .finally(() => setLoading(false))
  }, [slug])

  useEffect(() => {
    if (product?.id) addRecentlyViewedProduct(product.id)
  }, [product?.id])

  if (loading) {
    return (
      <div className="flex min-h-[360px] items-center justify-center">
        <Spinner size={36} />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center px-4 py-24 text-center">
        <p className="text-lg font-medium text-[#86654f]">Товар не знайдено</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 flex items-center gap-1 text-sm text-[#a08070] transition-colors hover:text-[#86654f]"
        >
          <ChevronLeft size={16} />
          Назад
        </button>
      </div>
    )
  }

  const variants = product.variants || []
  const images = getProductGallery(product, selectedVariant)
  const currentImage = images[activeImage] || images[0] || ''
  const sizes = selectedVariant ? getVariantSizes(selectedVariant) : product.sizes || []
  const colors = variants
    .map(v => v.color)
    .filter(Boolean)
    .filter((color, index, all) => all.findIndex(c => getColorKey(c) === getColorKey(color)) === index)
  const fav = isFavorite(product.id)

  function handleSelectVariant(color) {
    const key = getColorKey(color)
    const nextVariant = variants.find(v => getColorKey(v.color) === key)
    if (!nextVariant) return
    setSelectedVariant(nextVariant)
    setSelectedSize(null)
    setActiveImage(0)
  }

  function handleAddToCart() {
    if (sizes.length > 0 && !selectedSize) {
      showToast('Будь ласка, оберіть розмір', 'error')
      return
    }
    addItem({
      productId: product.id,
      variantId: selectedVariant?.id || product.id,
      size: selectedSize || '',
      color: selectedVariant?.color || '',
      quantity: 1,
      price: product.price || 0,
      name: product.name,
      image: currentImage,
    })
    showToast('Товар додано до кошика')
  }

  return (
    <section className="mx-auto w-full max-w-[1210px] px-4 pb-12 pt-7 lg:px-0 lg:pb-[112px]">
      <button
        onClick={() => navigate(-1)}
        className="mb-5 flex items-center gap-1 text-sm font-medium text-[#a08070] transition-colors hover:text-[#86654f] lg:hidden"
      >
        <ChevronLeft size={16} />
        Назад
      </button>

      <div className="grid gap-7 md:grid-cols-[minmax(0,520px)_minmax(320px,1fr)] md:items-start lg:grid-cols-[489px_1fr] lg:gap-[116px]">
        <div className="grid gap-4 sm:grid-cols-[74px_minmax(0,1fr)] lg:grid-cols-[84px_386px]">
          {images.length > 0 && (
            <div className="order-2 flex gap-3 overflow-x-auto pb-1 sm:order-1 sm:max-h-[514px] sm:flex-col sm:overflow-y-auto sm:overflow-x-hidden sm:pb-0 sm:pr-1">
              {images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={clsx(
                    'h-[94px] w-[70px] shrink-0 overflow-hidden rounded-[8px] bg-white ring-2 ring-offset-2 ring-offset-[#efe6db] transition sm:h-[112px] sm:w-[74px] lg:h-[112px] lg:w-[84px]',
                    activeImage === i ? 'ring-[#86654f]' : 'ring-transparent hover:ring-[#d7bfae]'
                  )}
                  aria-label={`Фото товару ${i + 1}`}
                >
                  <img src={img} alt={`${product.name} ${i + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="order-1 overflow-hidden rounded-[8px] bg-white sm:order-2">
            <div className="aspect-[386/514] w-full">
              {currentImage ? (
                <img src={currentImage} alt={product.name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#f3daca] text-sm font-medium text-[#a08070]">
                  Немає фото
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pt-0 text-[#86654f] md:pt-3 lg:pt-4">
          <h1 className="max-w-[520px] text-[22px] font-extrabold leading-tight md:text-[24px] lg:text-[26px]">
            {product.name}
          </h1>

          <p className="mt-5 text-[30px] font-extrabold leading-none md:text-[32px]">
            {product.price ? `${product.price.toLocaleString('uk-UA')} грн` : ''}
          </p>

          {colors.length > 0 && (
            <div className="mt-7 flex items-center gap-[8px]">
              {colors.map(color => {
                const key = getColorKey(color)
                const isSelected = getColorKey(selectedVariant?.color) === key
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectVariant(color)}
                    className={clsx(
                      'h-[25px] w-[25px] rounded-full border-2 transition',
                      isSelected ? 'border-[#00f143] ring-1 ring-[#00f143]' : 'border-[#86654f] hover:ring-1 hover:ring-[#86654f]'
                    )}
                    style={{ backgroundColor: getColorValue(color) }}
                    aria-label={`Колір: ${getColorLabel(color)}`}
                    title={getColorLabel(color)}
                  />
                )
              })}
            </div>
          )}

          {sizes.length > 0 && (
            <div className="mt-[58px]">
              <p className="mb-3 text-[16px] font-normal leading-tight text-[#9b765f]">
                Продовжити покупки - Оберіть розмір
              </p>
              <div className="flex flex-wrap gap-4 md:gap-[21px]">
                {sizes.map(size => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={clsx(
                      'flex h-[37px] min-w-[71px] items-center justify-center rounded-[30px] border-2 px-5 text-[16px] font-medium leading-none transition',
                      selectedSize === size
                        ? 'border-[#86654f] bg-[#86654f] text-white'
                        : 'border-[#9b765f] bg-white text-[#1f1b18] hover:border-[#86654f]'
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.description && (
            <p className="mt-8 max-w-[520px] text-[15px] leading-relaxed text-[#6f5546]">
              {product.description}
            </p>
          )}

          <div className="mt-[84px] flex items-center gap-8 md:gap-[52px]">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex h-[65px] w-full max-w-[391px] items-center justify-center rounded-[100px] bg-[#86654f] px-8 text-center text-[24px] font-medium leading-none text-white transition-colors hover:bg-[#6b4f3d] active:scale-[.99] md:text-[30px]"
            >
              Додати до кошика
            </button>
            <button
              type="button"
              onClick={() => toggle(product.id)}
              className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full text-[#8e8a8a] transition-colors hover:text-[#86654f]"
              aria-label={fav ? 'Прибрати з обраного' : 'Додати до обраного'}
            >
              <Heart size={43} strokeWidth={0} className={clsx(fav ? 'fill-[#86654f]' : 'fill-current')} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
