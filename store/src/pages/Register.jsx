import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createUserWithEmailAndPassword, updateProfile, signInWithPopup, GoogleAuthProvider } from 'firebase/auth'
import { auth } from '../lib/firebase'
import { useToast } from '../hooks/useToast'
import { Spinner } from '../components/ui'

function GoogleIcon() {
  return (
    <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M23.04 12.77c0-.76-.07-1.49-.19-2.19H12.5v4.14h5.92c-.26 1.39-1.04 2.57-2.22 3.36v2.79h3.6c2.1-1.93 3.24-4.77 3.24-8.1z" fill="#4285F4"/>
      <path d="M12.5 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.28-1.93-6.15-4.53H2.66v2.84C4.47 20.38 8.22 23 12.5 23z" fill="#34A853"/>
      <path d="M6.35 14.1c-.22-.66-.35-1.36-.35-2.1 0-.74.13-1.44.35-2.1V7.07H2.66C1.96 8.43 1.55 9.93 1.55 11.5s.41 3.07 1.11 4.43l3.69-2.84z" fill="#FBBC05"/>
      <path d="M12.5 5.38c1.61 0 3.06.55 4.2 1.64l3.15-3.15C17.95 2.09 15.46 1 12.5 1 8.22 1 4.47 3.62 2.66 7.26l3.69 2.84c.87-2.6 3.29-4.52 6.15-4.52z" fill="#EA4335"/>
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg width="22" height="27" viewBox="0 0 22 27" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.25 14.2c-.03-2.9 2.38-4.3 2.49-4.37-1.36-1.98-3.47-2.25-4.22-2.28-1.79-.18-3.51 1.06-4.42 1.06-.93 0-2.33-1.04-3.83-1.01C6.31 7.63 4.42 8.77 3.37 10.58c-2.1 3.64-.54 9.01 1.52 11.96 1.01 1.46 2.2 3.09 3.76 3.03 1.51-.06 2.08-.97 3.91-.97s2.34.97 3.93.94c1.63-.02 2.66-1.48 3.64-2.94 1.16-1.68 1.63-3.31 1.65-3.39-.04-.02-3.59-1.37-3.53-5.01zM15.06 4.95c.84-1.01 1.4-2.41 1.25-3.82-1.21.05-2.68.81-3.55 1.8-.78.88-1.47 2.31-1.28 3.67 1.34.1 2.72-.68 3.58-1.65z" fill="#000"/>
    </svg>
  )
}

function Checkbox({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`shrink-0 mt-0.5 rounded-full border-[3px] transition-colors w-[17px] h-[17px] md:w-[24px] md:h-[24px] ${
        checked ? 'bg-[#86654f] border-[#86654f]' : 'bg-white border-[#f3daca]'
      }`}
    />
  )
}

function AlreadyHaveAccount({ btnSize = 'sm' }) {
  return (
    <div className={`text-center ${btnSize === 'lg' ? '' : 'mt-8 px-4'}`}>
      <p className={`font-normal text-[#86654f] mb-4 ${btnSize === 'lg' ? 'text-[24px] mb-6' : 'text-[24px]'}`}>
        У мене є обліковий запис
      </p>
      <Link
        to="/login"
        className={`inline-flex items-center justify-center bg-[#86654f] text-white rounded-[100px] font-normal ${
          btnSize === 'lg'
            ? 'h-[64px] px-16 text-[32px]'
            : 'h-[45px] px-10 text-[24px]'
        }`}
      >
        Увійти
      </Link>
    </div>
  )
}

function Benefits() {
  return (
    <div className="mt-10 w-full text-center">
      <p className="text-[20px] font-normal text-[#86654f] mb-8">Що ви отримуєте від Léora</p>
      {/* Mobile: stacked + centered; xl desktop: 2-col grid matching Figma */}
      <div className="flex flex-col items-center gap-6 xl:grid xl:grid-cols-2 xl:items-start xl:gap-x-10 xl:gap-y-8 xl:text-left">
        <p className="text-[20px] font-normal text-[#86654f] max-w-[298px] xl:max-w-none">
          Підпишись на розсилку та отримай код -15% на суму від 1200 гривень, для ТРЬОХ перших замовлень!
        </p>
        <p className="text-[20px] font-normal text-[#86654f] max-w-[298px] xl:max-w-none">
          Зручний спосіб відстеження свого замовлення
        </p>
        <p className="text-[20px] font-normal text-[#86654f] max-w-[298px] xl:max-w-none xl:col-start-1">
          Легкий доступ до історії замовлень
        </p>
      </div>
    </div>
  )
}

export default function Register() {
  const navigate = useNavigate()
  const showToast = useToast()
  const [form, setForm] = useState({ email: '', firstName: '', lastName: '', password: '' })
  const [agreeMarketing, setAgreeMarketing] = useState(false)
  const [agreePrivacy, setAgreePrivacy] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleChange(e) { setForm(prev => ({ ...prev, [e.target.name]: e.target.value })) }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.email || !form.firstName || !form.password) { showToast('Заповніть всі поля', 'error'); return }
    if (!agreePrivacy) { showToast('Прийміть Політику конфіденційності', 'error'); return }
    if (form.password.length < 6) { showToast('Пароль має бути не менше 6 символів', 'error'); return }
    setLoading(true)
    try {
      const { user } = await createUserWithEmailAndPassword(auth, form.email, form.password)
      const displayName = [form.firstName, form.lastName].filter(Boolean).join(' ')
      await updateProfile(user, { displayName })
      navigate('/account')
    } catch (err) {
      const msg = err.code === 'auth/email-already-in-use'
        ? 'Цей email вже використовується'
        : 'Помилка реєстрації. Спробуйте ще раз.'
      showToast(msg, 'error')
    } finally { setLoading(false) }
  }

  async function handleGoogle() {
    try {
      await signInWithPopup(auth, new GoogleAuthProvider())
      navigate('/account')
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') showToast('Помилка входу через Google', 'error')
    }
  }

  const pillInput = [
    'w-full border-[3px] border-[#f3daca] rounded-[100px]',
    'h-[51px] md:h-[65px] px-5',
    'text-[18px] min-[440px]:text-[20px] text-[#86654f] font-normal bg-white',
    'outline-none focus:border-[#86654f] placeholder:text-[#86654f]',
  ].join(' ')

  const pillSocial = [
    'w-full border-[3px] border-[#f3daca] rounded-[100px]',
    'h-[51px] md:h-[65px] px-4 min-[440px]:px-5',
    'text-[#86654f] font-normal bg-white',
    'flex items-center justify-between gap-2',
  ].join(' ')

  const card = (
    <div className="mx-4 mt-4 sm:mx-auto sm:max-w-[500px] lg:mx-0 lg:mt-0 lg:w-[595px] lg:max-w-none lg:shrink-0 lg:mr-[115px] bg-white rounded-[10px] py-8 lg:py-10">
      <h2 className="text-center text-[24px] font-normal text-[#86654f] mb-6 px-4">
        У мене немає облікового запису
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-[18px] px-5 sm:px-10 lg:px-[102px]">
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Логін"
          className={pillInput}
          autoComplete="email"
        />
        <input
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
          placeholder="Ім'я"
          className={pillInput}
          autoComplete="given-name"
        />
        <input
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
          placeholder="Прізвище"
          className={pillInput}
          autoComplete="family-name"
        />
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Пароль"
          className={pillInput}
          autoComplete="new-password"
        />

        <p className="text-[16px] font-normal text-[#86654f]">або продовжуйте з</p>

        <button type="button" onClick={handleGoogle} className={pillSocial}>
          <span className="text-[15px] min-[440px]:text-[20px]">Продовжити з Google</span>
          <GoogleIcon />
        </button>

        <button type="button" className={`${pillSocial} opacity-40 cursor-not-allowed`}>
          <span className="text-[15px] min-[440px]:text-[20px]">Продовжити з Apple</span>
          <AppleIcon />
        </button>

        <label className="flex items-start gap-3 w-full cursor-pointer">
          <Checkbox checked={agreeMarketing} onChange={setAgreeMarketing} />
          <span className="text-[14px] min-[440px]:text-[18px] text-[#86654f] font-normal leading-snug">
            Так, я хочу підписатися на розсилку новин та отримати знижку 10%.
          </span>
        </label>

        <label className="flex items-start gap-3 w-full cursor-pointer">
          <Checkbox checked={agreePrivacy} onChange={setAgreePrivacy} />
          <span className="text-[14px] min-[440px]:text-[18px] text-[#86654f] font-normal leading-snug">
            Я ознайомлений(a) і погоджуюсь з{' '}
            <Link to="/privacy" className="underline">Політикою конфіденційності</Link>.
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full h-[51px] md:h-[65px] bg-[#86654f] text-white rounded-[100px] flex items-center justify-center disabled:opacity-50 mt-2"
          style={{ fontFamily: 'Allura, cursive', fontSize: 24 }}
        >
          {loading ? <Spinner size={20} /> : 'Створити обліковий запис'}
        </button>
      </form>
    </div>
  )

  return (
    <div className="max-w-[1210px] mx-auto pb-10 lg:pb-20">
      {/* Desktop (≥1024px): two-column layout — needs ≥1024px to avoid squishing the left column */}
      <div className="hidden lg:flex items-start pt-[84px]">
        {/* Left: already have account + benefits */}
        <div className="flex-1 flex flex-col items-center pt-2 pr-8">
          <AlreadyHaveAccount btnSize="lg" />
          <Benefits />
        </div>
        {card}
      </div>

      {/* Mobile / tablet: stacked layout */}
      <div className="lg:hidden">
        {card}
        <AlreadyHaveAccount />
        <Benefits />
      </div>
    </div>
  )
}
