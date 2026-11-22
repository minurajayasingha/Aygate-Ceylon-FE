import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '../../data/content'
import { Icon, Logo } from '../ui'
import { useAuth } from '../../lib/auth'
import { useShop } from '../../lib/shop'
import { CountBadge } from '../shop/ShopBits'

// Pages without a photo hero get the dark header.
const creamPages = ['/products/', '/login', '/register', '/account', '/checkout']

export function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { user } = useAuth()
  const { cartCount, saved, openDrawer, setSearchOpen } = useShop()
  const onCream = creamPages.some((p) => pathname.startsWith(p))
  const accountTo = user ? '/account' : '/login'
  const accountLabel = user ? 'My account' : 'Sign in'
  const text = onCream ? 'text-ink' : 'text-white'

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Desktop header stays on screen; once the page moves, the pill rides up and gets a tint so it reads over any section.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const glassTint = scrolled
    ? onCream ? 'bg-ivory/75 glass-pill-light' : 'bg-[rgb(15_14_14/0.42)]'
    : onCream ? 'bg-white/30 glass-pill-light' : 'bg-white/[0.07]'

  return (
    // Mobile: scrolls away with the page. Desktop: fixed glass pill (Figma Home, "Rectangle 234").
    <header className={`absolute inset-x-0 top-0 z-30 lg:pointer-events-none lg:fixed ${text}`}>
      <div className={`relative mx-auto h-[120px] max-w-[1440px] transition-transform duration-500 ease-out motion-reduce:transition-none max-lg:h-[70px] lg:[&>*]:pointer-events-auto ${scrolled ? 'lg:-translate-y-[46px]' : ''}`}>
        <div aria-hidden className={`absolute top-[62px] right-[51px] left-[43px] hidden h-[61px] glass-pill transition-colors duration-500 lg:block ${glassTint}`} />
        <Logo tone={onCream ? 'dark' : 'light'} className={`absolute top-[72px] left-[64px] h-[42px] w-[150px] max-lg:left-[18px] max-lg:h-[35px] max-lg:w-[126px] ${onCream ? 'max-lg:top-[21px]' : 'max-lg:top-[29px]'}`} />

        <nav aria-label="Main" className="absolute top-[82px] left-[391px] hidden h-[21px] w-[735px] lg:block">
          {navLinks.map(({ label, to, left }) => {
            const active = to !== '#' && (to === '/' ? pathname === '/' : pathname.startsWith(to))
            return (
              <NavLink key={label} to={to} style={{ left }} className={`absolute top-0 text-[16px] leading-[20.8px] whitespace-nowrap hover:text-gold ${active ? '' : 'link-sweep'} ${active ? `font-bold ${onCream ? 'text-gold-deep' : 'text-gold'}` : 'font-normal'}`}>
                {label}
                {active && <span className={`absolute top-[21px] left-1/2 h-px w-[21px] -translate-x-1/2 ${onCream ? 'bg-gold-deep' : 'bg-gold'}`} />}
              </NavLink>
            )
          })}
        </nav>

        <div className={`absolute top-[83px] right-[68px] flex items-center gap-[23px] max-lg:top-[34px] max-lg:right-[16px] max-lg:gap-[17px] max-lg:[&_path]:stroke-[1.4] ${onCream ? 'max-lg:text-gold' : ''}`}>
          <button type="button" aria-label="Search products" onClick={() => setSearchOpen(true)} className="icon-lift hover:text-gold"><Icon name="search" size={20} className="max-lg:!size-[21px]" /></button>
          <button type="button" aria-label={`Cart, ${cartCount} item${cartCount === 1 ? '' : 's'}`} onClick={() => openDrawer('cart')} className="icon-lift relative hover:text-gold"><Icon name="cart" size={20} className="max-lg:!size-[21px]" /><CountBadge count={cartCount} /></button>
          <button type="button" aria-label={`Saved products, ${saved.length}`} onClick={() => openDrawer('saved')} className="icon-lift relative hover:text-gold"><Icon name={saved.length ? 'heart-filled' : 'heart'} size={16} className="max-lg:!size-[21px]" /><CountBadge count={saved.length} /></button>
          <Link to={accountTo} aria-label={accountLabel} title={accountLabel} className="icon-lift relative hover:text-gold">
            <Icon name="user" size={20} className="max-lg:!size-[21px]" />
            {user && <span className="absolute -top-[2px] -right-[3px] size-[7px] rounded-full bg-gold" />}
          </Link>
          {/* Mobile only: desktop already shows the nav links. */}
          <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="icon-lift hover:text-gold lg:hidden"><Icon name="menu" size={21} /></button>
        </div>
      </div>

      {open && (
        <nav aria-label="Menu" className="absolute inset-x-[16px] top-[70px] rounded-panel border border-gold bg-ivory p-4 text-ink shadow-card lg:hidden">
          {navLinks.map(({ label, to }) => (
            <Link key={label} to={to} onClick={() => setOpen(false)} className="link-nudge block py-2 text-p2 transition-[color,translate] duration-300 hover:text-gold">{label}</Link>
          ))}
          <Link to={accountTo} onClick={() => setOpen(false)} className="link-nudge mt-2 flex items-center gap-2 border-t border-gold/30 pt-3 text-p2 font-medium text-gold-deep transition-[color,translate] duration-300 hover:text-gold">
            <Icon name="user" size={18} />{user ? 'My Account' : 'Sign In / Register'}
          </Link>
        </nav>
      )}
    </header>
  )
}
