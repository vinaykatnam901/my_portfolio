'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useScroll, useTransform } from 'framer-motion'
import { siteConfig } from '@/config/site'

export default function Header() {
  const pathname = usePathname()
  const { scrollY } = useScroll()
  const headerBg = useTransform(
    scrollY,
    [0, 100],
    ['rgba(10, 11, 15, 0)', 'rgba(10, 11, 15, 0.85)']
  )
  const headerBlur = useTransform(scrollY, [0, 100], [0, 20])

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Work' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <motion.header
      className="site-header"
      style={{
        backgroundColor: headerBg,
        backdropFilter: useTransform(headerBlur, (v) => `blur(${v}px)`),
        WebkitBackdropFilter: useTransform(headerBlur, (v) => `blur(${v}px)`),
      }}
    >
      <div className="container header-inner">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/" className="logo">
            <span className="logo-mark">VK</span>
            <span className="logo-text">{siteConfig.name}</span>
          </Link>
        </motion.div>

        <nav className="main-nav">
          {navItems.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
            >
              <Link
                href={item.href}
                className={`nav-link ${pathname === item.href ? 'active' : ''}`}
              >
                {item.label}
                {pathname === item.href && (
                  <motion.span
                    className="nav-active-dot"
                    layoutId="activeNav"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            </motion.div>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link href="/contact" className="btn btn-primary btn-sm header-cta">
            Let&apos;s Talk
          </Link>
        </motion.div>
      </div>
    </motion.header>
  )
}
