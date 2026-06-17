import { Link } from 'react-router-dom'
import { Heart, Search } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../../context/CartContext'
import { LeoraIcon } from '../ui/index'
import Container from './Container'

function CartIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="43" viewBox="0 0 48 43" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M21.8586 0.770534C23.0126 -0.270718 24.7777 -0.254692 25.9133 0.806666L26.0246 0.916041L38.7287 14.0733H40.756C45.1842 14.0735 48.4996 18.1339 47.6144 22.4727L44.6554 36.9727C43.9903 40.232 41.1225 42.5733 37.7961 42.5733H9.96208C6.63573 42.5732 3.76785 40.2319 3.10271 36.9727L0.143721 22.4727C-0.74141 18.134 2.57409 14.0737 7.00212 14.0733H8.55095L21.7453 0.878932L21.8586 0.770534ZM7.00212 18.0733C5.10469 18.0737 3.68357 19.8137 4.06267 21.6729L7.02263 36.1729C7.30768 37.5696 8.53656 38.5732 9.96208 38.5733H37.7961C39.2217 38.5733 40.4505 37.5697 40.7355 36.1729L43.6955 21.6729C44.0747 19.8136 42.6536 18.0735 40.756 18.0733H7.00212ZM13.3859 21.251C14.7628 21.1528 15.9591 22.1896 16.0578 23.5664L16.7013 32.5801C16.7995 33.9571 15.7629 35.1535 14.3859 35.252C13.0087 35.3504 11.8124 34.3128 11.714 32.9356L11.0705 23.9229C10.9724 22.5459 12.0089 21.3494 13.3859 21.251ZM23.3791 21.0733C24.7597 21.0733 25.879 22.1926 25.8791 23.5733V32.5733C25.8791 33.954 24.7598 35.0733 23.3791 35.0733C21.9985 35.0731 20.8791 33.9539 20.8791 32.5733V23.5733C20.8791 22.1927 21.9985 21.0734 23.3791 21.0733ZM33.3859 20.8946C34.7628 20.993 35.7994 22.1896 35.7013 23.5664L35.0578 32.5801C34.9593 33.9571 33.7629 34.9938 32.3859 34.8955C31.0087 34.7972 29.9722 33.6008 30.0705 32.2237L30.714 23.21C30.8128 21.8332 32.009 20.7962 33.3859 20.8946ZM14.2072 14.0733H33.1681L23.8537 4.42581L14.2072 14.0733Z"
        fill="#86654F"
      />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="42" height="43" viewBox="0 0 42 43" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.3759 2.78945C13.3763 0.727464 17.0925 -0.319715 21.5673 0.0863214C25.2209 -0.0634109 30.3145 1.40878 34.3867 6.04433C38.5265 10.7571 41.4317 18.5225 41.0205 30.6566L41.0078 31.0326L40.8593 31.3773C39.6569 34.182 35.4285 39.3306 27.9941 38.1137C25.6602 40.2959 22.9932 41.533 21.0068 42.0297L20.5107 42.1537L20.0165 42.0248C17.0947 41.2625 14.7848 39.8581 12.9785 38.1371C11.2764 38.2295 8.97657 38.0654 6.75092 37.307C4.14511 36.419 1.43421 34.6347 0.154242 31.307L0.0331478 30.9926L0.0224056 30.6547C-0.150369 25.3845 0.639021 17.5111 3.68842 11.0707C5.22224 7.8314 7.37853 4.8496 10.3759 2.78945ZM24.7646 19.5668C22.5362 22.0758 19.5597 23.5223 16.7382 24.3568C14.796 24.9312 12.8536 25.2389 11.1435 25.4037C11.3732 27.2518 11.9535 29.5427 13.0898 31.6918C14.5493 34.452 16.8745 36.9018 20.5205 38.0092C22.1555 37.4953 24.4157 36.2943 26.204 34.2113C28.1231 31.9759 29.5719 28.6505 29.0341 23.81L29.4414 23.7641C28.0744 23.1141 26.9345 22.1592 26.0468 21.1908C25.5705 20.6711 25.1414 20.12 24.7646 19.5668ZM21.3271 4.07949C17.6685 3.72264 14.8538 4.56592 12.6415 6.08632C10.3937 7.63136 8.63627 9.96824 7.30366 12.7826C4.68454 18.3143 3.89965 25.2839 4.01264 30.1674C4.77605 31.8632 6.24959 32.9104 8.04096 33.5209C8.61189 33.7154 9.19685 33.8567 9.76948 33.9574C9.69595 33.8258 9.62358 33.6941 9.55366 33.5619C8.10445 30.821 7.39373 27.927 7.13764 25.5883C7.09844 25.5883 7.05941 25.5893 7.02143 25.5893V21.5893C8.97309 21.5893 12.3388 21.4877 15.6044 20.5219C18.8731 19.5551 21.7546 17.8129 23.2138 14.7328L25.6064 9.683L26.9619 15.1039C27.1191 15.7323 27.8097 17.1936 28.996 18.4877C30.1696 19.7679 31.5499 20.5891 33.0214 20.5893V23.4945C33.4862 27.8933 32.6061 31.4501 31.0439 34.2367C34.3012 33.8723 36.2661 31.62 37.0322 30.1176C37.3431 18.8995 34.6115 12.3607 31.3818 8.68398C28.1031 4.95165 24.1321 3.95101 21.6289 4.08632L21.4775 4.09413L21.3271 4.07949Z"
        fill="#86654F"
      />
    </svg>
  )
}

export default function Header() {
  const { count } = useCart()
  const [search, setSearch] = useState('')

  function handleSearch(event) {
    event.preventDefault()
    setSearch('')
  }

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <Container className="flex h-[45px] items-center gap-3 md:h-[71px]">
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Léora головна">
          <LeoraIcon size={42} className="hidden text-[#86654f] sm:block md:h-[61px] md:w-[64px]" />
          <span
            className="text-[40px] leading-none text-black md:text-[48px]"
            style={{ fontFamily: 'Allura, cursive' }}
          >
            Léora
          </span>
        </Link>

        <form onSubmit={handleSearch} className="mx-auto hidden w-full max-w-[390px] sm:block">
          <label className="flex h-[36px] items-center gap-2 rounded-[86px] border-2 border-[#ead4c9] bg-gradient-to-r from-[#f2e9dd] to-white px-4 md:h-[49px]">
            <span className="sr-only">Пошук</span>
            <input
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Пошук"
              className="min-w-0 flex-1 bg-transparent text-[16px] font-medium text-[#86654f] outline-none placeholder:text-[#86654f] md:text-[20px]"
            />
            <Search size={24} strokeWidth={1.7} className="shrink-0 text-[#e9aaa0] md:h-[34px] md:w-[34px]" />
          </label>
        </form>

        <div className="ml-auto hidden items-center gap-5 md:flex lg:gap-[54px]">
          <Link to="/cart" className="relative text-[#86654f] transition-opacity hover:opacity-75" aria-label="Кошик">
            <CartIcon />
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#86654f] text-[10px] font-bold text-white">
                {count > 9 ? '9+' : count}
              </span>
            )}
          </Link>
          <Link to="/obrane" className="text-[#86654f] transition-opacity hover:opacity-75" aria-label="Обране">
            <Heart size={43} strokeWidth={1.8} />
          </Link>
          <Link to="/account" className="text-[#86654f] transition-opacity hover:opacity-75" aria-label="Акаунт">
            <UserIcon />
          </Link>
        </div>
      </Container>
    </header>
  )
}
