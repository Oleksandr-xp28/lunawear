import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { useCart } from '../context/CartContext'

const QUANTITY_OPTIONS = Array.from({ length: 10 }, (_, index) => index + 1)

function formatPrice(value) {
  return `${Number(value || 0).toLocaleString('uk-UA')} грн`
}

function getCartItemKey(item) {
  return `${item.productId}-${item.variantId}-${item.size}`
}

function SectionDivider() {
  return (
    <div className="my-8 flex justify-center md:my-10" aria-hidden="true" data-node-id="35:601">
      <div className="h-[12px] w-full max-w-[544px] px-2 md:px-0">
        <svg
          preserveAspectRatio="none"
          width="100%"
          height="100%"
          viewBox="0 0 543.547 11.547"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block"
        >
          <path
            d="M0 5.7735L5.7735 11.547L11.547 5.7735L5.7735 0L0 5.7735ZM543.547 5.7735L537.774 0L532 5.7735L537.774 11.547L543.547 5.7735ZM5.7735 5.7735V6.7735H537.774V5.7735V4.7735H5.7735V5.7735Z"
            fill="#86654F"
          />
        </svg>
      </div>
    </div>
  )
}

function QuantitySelect({ item, updateQty }) {
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef(null)
  const quantityOptions = QUANTITY_OPTIONS.includes(item.quantity)
    ? QUANTITY_OPTIONS
    : [...QUANTITY_OPTIONS, item.quantity].sort((a, b) => a - b)

  useEffect(() => {
    if (!open) return undefined

    function handlePointerDown(event) {
      if (!dropdownRef.current?.contains(event.target)) setOpen(false)
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  function selectQuantity(quantity) {
    updateQty(item.productId, item.variantId, item.size, quantity)
    setOpen(false)
  }

  return (
    <div ref={dropdownRef} className="relative h-[56px] w-[128px] md:h-[65px] md:w-[185px]">
      <button
        type="button"
        onClick={() => setOpen(current => !current)}
        className="relative h-full w-full rounded-[100px] border-[3px] border-[#f3daca] bg-white pl-6 pr-14 text-left text-[28px] font-extrabold leading-none text-[#86654f] outline-none transition-colors hover:border-[#ead4c9] focus:border-[#86654f] focus:ring-2 focus:ring-[#86654f]/30 md:pl-[30px] md:text-[40px]"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Кількість товару"
      >
        {item.quantity}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute right-5 top-1/2 h-[14px] w-[16px] -translate-y-1/2 transition-transform duration-200 md:right-7 ${open ? 'rotate-180' : 'rotate-0'}`}
        >
          <svg
            preserveAspectRatio="none"
            width="100%"
            height="100%"
            overflow="visible"
            style={{ display: 'block' }}
            viewBox="0 0 23.3827 20.25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M11.6913 0L23.3827 20.25H0L11.6913 0Z" fill="var(--fill-0, #86654F)" />
          </svg>
        </span>
      </button>

      {open && (
        <ul
          className="absolute left-0 top-full z-50 mt-2 max-h-[260px] w-full overflow-y-auto rounded-[24px] border-[3px] border-[#f3daca] bg-white py-2 text-[#86654f] shadow-lg"
          role="listbox"
          aria-label="Кількість товару"
        >
          {quantityOptions.map(quantity => (
            <li key={quantity} role="option" aria-selected={quantity === item.quantity}>
              <button
                type="button"
                onClick={() => selectQuantity(quantity)}
                className="block w-full px-6 py-2 text-left text-[24px] font-extrabold leading-tight transition-colors hover:bg-[#efe6db] focus:bg-[#efe6db] focus:outline-none md:px-[30px] md:text-[32px]"
              >
                {quantity}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function RemoveButton({ item, removeItem }) {
  return (
    <button
      type="button"
      onClick={() => removeItem(item.productId, item.variantId, item.size)}
      className="group relative h-[76px] w-[77px] justify-self-start rounded-[8px] transition-colors focus:outline-none focus:ring-2 focus:ring-[#86654f]/40 md:mt-[272px] md:justify-self-end"
      aria-label={`Видалити ${item.name}`}
    >
      <img
        src="/figma-assets/trash-default.svg"
        alt=""
        className="absolute left-1/2 top-1/2 h-[49px] w-[50px] -translate-x-1/2 -translate-y-1/2 transition-opacity group-hover:opacity-0 group-focus-visible:opacity-0"
      />
      <img
        src="/figma-assets/trash-hover.svg"
        alt=""
        className="absolute left-1/2 top-1/2 h-[49px] w-[50px] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      />
    </button>
  )
}

function CartItem({ item, updateQty, removeItem, isLast }) {
  return (
    <article>
      <div className="grid gap-4 md:grid-cols-[288px_1fr_54px] md:gap-5">
        <div className="h-[260px] overflow-hidden rounded-[10px] bg-white md:h-[353px]">
          {item.image ? (
            <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-white text-center text-[18px] font-normal text-[#86654f]">
              Немає фото
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col md:min-h-[353px]">
          <div>
            <h2 className="text-[22px] font-extrabold leading-tight text-[#86654f] md:text-[24px]">
              {item.name}
            </h2>
            {item.size && (
              <p className="mt-2 text-[16px] font-normal leading-tight text-[#86654f] md:text-[18px]">
                розмір {item.size}
              </p>
            )}
            <p className="mt-1 text-[28px] font-extrabold leading-tight text-[#86654f] md:text-[30px]">
              {formatPrice(item.price)}
            </p>
          </div>

          <div className="mt-6 md:mt-auto">
            <QuantitySelect item={item} updateQty={updateQty} />
          </div>
        </div>

        <RemoveButton item={item} removeItem={removeItem} />
      </div>

      {!isLast && <SectionDivider />}
    </article>
  )
}

function CartSummary({ total }) {
  return (
    <aside className="bg-[#e9ded2] px-4 py-6 text-[#86654f] md:sticky md:top-[150px] md:h-[549px] md:w-[492px] md:px-0 md:py-0">
      <div className="md:px-0">
        <h2 className="text-[30px] font-extrabold leading-tight md:text-[32px]">Підсумок</h2>

        <div className="mt-3 grid grid-cols-[1fr_auto] gap-x-5 gap-y-1 text-[18px] font-normal leading-tight">
          <span>Ціна товарів</span>
          <span className="text-right">{formatPrice(total)}</span>
          <span>Доставка</span>
          <span className="text-right">від 0 грн</span>
        </div>

        <div className="mt-8 grid grid-cols-[1fr_auto] items-center gap-5 text-[24px] font-extrabold leading-tight">
          <span>Загальна сума</span>
          <span className="text-right">{formatPrice(total)}</span>
        </div>

        <p className="mt-[38px] text-right text-[18px] font-normal leading-tight">
          Бали Léora Club за покупки {Math.floor(Number(total || 0) / 10)} балів
        </p>

        <Link
          to="/checkout"
          className="mt-8 flex h-[65px] w-full items-center justify-end rounded-[100px] bg-[#86654f] pl-6 pr-[17px] text-right text-[28px] font-normal leading-none text-white transition-colors hover:bg-[#6b4f3d] focus:outline-none focus:ring-2 focus:ring-[#86654f] focus:ring-offset-2 focus:ring-offset-[#e9ded2] md:ml-[38px] md:w-[402px] md:text-[32px]"
        >
          <span className="whitespace-nowrap">Перейти до оформення</span>
        </Link>

        <ul className="mt-6 list-disc pl-6 text-[18px] font-normal leading-tight md:mt-[25px]">
          <li>Безпечні покупки</li>
          <li>Повернення товарів великогабаритних розмірів тільки кур&apos;єрською службою</li>
          <li>Післяплата від 70 UAH</li>
          <li>30 днів на повернення або 20 додаткових балів за неповернене замовлення</li>
        </ul>
      </div>
    </aside>
  )
}

export default function Cart() {
  const { items, total, updateQty, removeItem } = useCart()

  if (items.length === 0) {
    return (
      <section className="mx-auto flex min-h-[421px] w-full max-w-[1200px] flex-col items-center px-4 pb-20 pt-4 text-center md:pb-[154px] md:pt-3">
        <h1 className="text-[24px] font-extrabold leading-tight text-[#86654f] md:text-[32px]">
          Ваш кошик пустий
        </h1>

        <div className="mt-5 flex h-[130px] w-[130px] items-center justify-center rounded-full bg-[#fbf7f1]">
          <img
            src="/figma-assets/empty-cart-bag.png"
            alt=""
            className="h-[140px] w-[210px] max-w-none object-contain mix-blend-multiply md:h-[150px] md:w-[225px]"
          />
        </div>

        <p className="mt-7 max-w-[360px] text-[18px] font-normal leading-snug text-[#86654f] md:max-w-none md:text-[24px]">
          Товари, які ви додасте, з&apos;являться тут
        </p>

        <Link
          to="/"
          className="mt-5 inline-flex h-[56px] min-w-[260px] items-center justify-center rounded-[100px] bg-[#86654f] px-8 text-[24px] font-normal leading-none text-white transition-colors hover:bg-[#6b4f3d] focus:outline-none focus:ring-2 focus:ring-[#86654f] focus:ring-offset-2 focus:ring-offset-[#f1e2d7] md:h-[68px] md:min-w-[274px] md:text-[32px]"
        >
          Переглянути товари
        </Link>
      </section>
    )
  }

  return (
    <div className="bg-[#efe6db] px-4 pb-10 pt-8 md:px-0 md:pb-[82px] md:pt-[109px]">
      <div className="mx-auto grid max-w-[1204px] gap-8 md:grid-cols-[695px_492px] md:gap-[29px]">
        <section className="bg-[#e9ded2] px-4 py-6 text-[#86654f] md:min-h-[1512px] md:px-0 md:pb-[27px] md:pt-[26px]">
          <div className="md:px-0">
            <h1 className="text-[30px] font-extrabold leading-tight md:text-[32px]">
              Мій кошик • {items.length}
            </h1>
            <p className="mt-2 text-[16px] font-normal leading-tight md:text-[18px]">
              Повернення товарів великогабаритних розмірів тільки кур&apos;єрською службою
            </p>
          </div>

          <div className="mt-8 space-y-8 md:mt-[57px] md:space-y-0">
            {items.map((item, index) => (
              <CartItem
                key={getCartItemKey(item)}
                item={item}
                updateQty={updateQty}
                removeItem={removeItem}
                isLast={index === items.length - 1}
              />
            ))}
          </div>
        </section>

        <CartSummary total={total} />
      </div>
    </div>
  )
}
