import { Link } from 'react-router-dom'
import Container from './Container'

const shopLinks = [
  { to: '/returns', label: 'Повернення' },
  { to: '/returns', label: 'Термін і вартість доставки' },
  { to: '/payment', label: 'Оплата' },
  { to: '/returns', label: 'Повернення' },
  { to: '/terms', label: 'Умови використання інтернет-магазину' },
]

const policyLinks = [
  { to: '/privacy', label: 'Політика конфіденційності' },
  { to: '/cookies', label: 'Політика щодо файлів cookie' },
]

function FooterLinks({ title, links }) {
  return (
    <div className="min-w-0 flex-1">
      <h2 className="mb-3 text-[24px] font-extrabold leading-tight text-[#86654f] md:text-[32px]">
        {title}
      </h2>
      <ul className="list-disc space-y-2 pl-6 text-[#86654f]">
        {links.map(({ to, label }, index) => (
          <li key={`${label}-${index}`}>
            <Link to={to} className="text-[16px] leading-tight text-[#86654f] transition-opacity hover:opacity-70 md:text-[20px]">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="mt-8 bg-white">
      <Container className="grid gap-10 px-8 py-10 md:min-h-[383px] md:grid-cols-3 md:gap-8 lg:px-0">
        <FooterLinks title="Інтернет-магазин" links={shopLinks} />
        <FooterLinks title="Політика конфіденційності" links={policyLinks} />

        <div className="min-w-0">
          <h2 className="mb-4 text-[24px] font-extrabold leading-tight text-[#86654f] md:text-[32px]">
            Додаток Léora
          </h2>
          <div className="mb-8 flex flex-col gap-3">
            <a href="#" aria-label="Завантажити з Google Play" className="block h-[54px] w-[191px] overflow-hidden">
              <img
                src="/figma-assets/store-badges.png"
                alt=""
                className="h-[181px] w-[276px] max-w-none -translate-x-[42px] -translate-y-[16px] object-cover"
              />
            </a>
            <a href="#" aria-label="Завантажити з App Store" className="block h-[56px] w-[188px] overflow-hidden">
              <img
                src="/figma-assets/store-badges.png"
                alt=""
                className="h-[195px] w-[291px] max-w-none -translate-x-[47px] -translate-y-[101px] object-cover"
              />
            </a>
          </div>

          <h2 className="mb-4 text-[24px] font-extrabold leading-tight text-[#86654f] md:text-[32px]">
            Дізнатися більше
          </h2>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="TikTok" className="block h-[72px] w-[72px] transition-opacity hover:opacity-75 md:h-[112px] md:w-[112px]">
              <img src="/figma-assets/tiktok.png" alt="" className="h-full w-full object-contain" />
            </a>
            <a href="#" aria-label="Instagram" className="block h-[72px] w-[72px] transition-opacity hover:opacity-75 md:h-[111px] md:w-[111px]">
              <img src="/figma-assets/instagram.png" alt="" className="h-full w-full object-contain" />
            </a>
          </div>
        </div>
      </Container>

      <div className="h-[90px] md:hidden" />
    </footer>
  )
}
