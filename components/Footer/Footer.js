'use client'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react'
import styles from './Footer.module.css'

const links = {
  Компания: [
    { label: 'О нас', href: '#about' },
    { label: 'Услуги', href: '#services' },
    { label: 'Как мы работаем', href: '#how' },
    { label: 'Отзывы', href: '#testimonials' },
  ],
  Объекты: [
    { label: 'Квартиры', href: '#properties' },
    { label: 'Дома и коттеджи', href: '#properties' },
    { label: 'Коммерческая', href: '#properties' },
    { label: 'Аренда', href: '#properties' },
  ],
}

export default function Footer() {
  const handleNav = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoMain}>Душанбе</span>
            <span className={styles.logoSub}>Недвижимость</span>
          </div>
          <p className={styles.brandDesc}>
            Профессиональное агентство недвижимости в Таджикистане. Работаем с 2012 года. Более 1400 закрытых сделок.
          </p>
          <div className={styles.social}>
            <a href="#" className={styles.socialLink} aria-label="Instagram"><Instagram size={16} strokeWidth={1.5} /></a>
            <a href="#" className={styles.socialLink} aria-label="Facebook"><Facebook size={16} strokeWidth={1.5} /></a>
          </div>
        </div>

        {Object.entries(links).map(([title, items]) => (
          <div key={title} className={styles.col}>
            <h4 className={styles.colTitle}>{title}</h4>
            <ul className={styles.colList}>
              {items.map(item => (
                <li key={item.label}>
                  <a href={item.href} className={styles.colLink} onClick={(e) => handleNav(e, item.href)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className={styles.col}>
          <h4 className={styles.colTitle}>Контакты</h4>
          <div className={styles.contactList}>
            <a href="tel:+992372230000" className={styles.contactRow}><Phone size={13} strokeWidth={1.5} />+992 372 23-00-00</a>
            <a href="mailto:info@dushanbe-realty.tj" className={styles.contactRow}><Mail size={13} strokeWidth={1.5} />info@dushanbe-realty.tj</a>
            <div className={styles.contactRow}><MapPin size={13} strokeWidth={1.5} /><span>пр. Рудаки, 33, офис 5<br />Душанбе, Таджикистан</span></div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <span className={styles.copy}>&copy; {new Date().getFullYear()} Душанбе Недвижимость</span>
          <div className={styles.legal}>
            <a href="#" className={styles.legalLink}>Политика конфиденциальности</a>
            <a href="#" className={styles.legalLink}>Условия использования</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
