import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../components/layout/Container'
import ProductCard from '../components/product/ProductCard'
import { Spinner } from '../components/ui'
import { fetchProducts } from '../lib/productsService'

function SectionDivider() {
  return (
    <div className="relative mx-auto h-6 w-full max-w-[1187px] text-[#9d8064]" aria-hidden="true">
      <span className="absolute left-0 right-0 top-1/2 h-[3px] -translate-y-1/2 bg-[#9d8064]" />
      <span className="absolute left-0 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#9d8064]" />
      <span className="absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 translate-x-1/2 rotate-45 bg-[#9d8064]" />
    </div>
  )
}

function SectionTitle({ children }) {
  return (
    <h2 className="px-4 py-6 text-center text-[32px] font-extrabold leading-tight text-[#86654f] md:text-[40px]">
      {children}
    </h2>
  )
}

function CtaButton({ to, children }) {
  return (
    <div className="flex justify-center px-4 pt-7">
      <Link
        to={to}
        className="flex h-[56px] w-full max-w-[332px] items-center justify-center rounded-[100px] bg-[#86654f] px-6 text-center text-[20px] font-normal leading-tight text-white transition-colors hover:bg-[#6b4f3d] md:h-[80px] md:max-w-[432px] md:whitespace-nowrap md:text-[28px]"
      >
        {children}
      </Link>
    </div>
  )
}

function ProductSection({ title, products, ctaTo, ctaLabel }) {
  return (
    <section className="py-8 md:py-10">
      <SectionTitle>{title}</SectionTitle>
      {products.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-5">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="py-8 text-center text-[18px] text-[#a08070]">Товарів ще немає</p>
      )}
      <CtaButton to={ctaTo}>{ctaLabel}</CtaButton>
    </section>
  )
}

export default function Home() {
  const [newProducts, setNewProducts] = useState([])
  const [popularProducts, setPopularProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true

    async function loadProducts() {
      try {
        const [newResult, popularResult] = await Promise.all([
          fetchProducts({ orderBy: 'createdAt', limit: 3 }),
          fetchProducts({ orderBy: 'price', limit: 3 }),
        ])

        if (!alive) return
        setNewProducts(newResult.products)
        setPopularProducts(popularResult.products)
      } catch {
        if (!alive) return
        setNewProducts([])
        setPopularProducts([])
      } finally {
        if (alive) setLoading(false)
      }
    }

    loadProducts()
    return () => { alive = false }
  }, [])

  return (
    <Container className="pt-8 md:pt-[35px]">
      <section className="mx-auto mb-12 max-w-[1005px]">
        <div className="relative aspect-[1005/576] overflow-hidden bg-white">
          <img
            src="/figma-assets/hero-sale.png"
            alt="Літній розпродаж Léora"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 flex flex-col items-center justify-center text-center text-[#806449]"
            style={{ fontFamily: 'Allura, cursive' }}
          >
            <p className="text-[48px] leading-none md:text-[96px]">summer sale</p>
            <p className="mt-3 text-[48px] leading-none md:text-[96px]">-50%</p>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner size={32} />
        </div>
      ) : (
        <>
          <SectionDivider />

          <ProductSection
            title="Новинки місяця"
            products={newProducts}
            ctaTo="/novinky"
            ctaLabel="Переглянути всі новинки"
          />

          <SectionDivider />

          <ProductSection
            title="Популярні товари"
            products={popularProducts}
            ctaTo="/populyarni"
            ctaLabel="Переглянути всі популярні"
          />
        </>
      )}
    </Container>
  )
}
