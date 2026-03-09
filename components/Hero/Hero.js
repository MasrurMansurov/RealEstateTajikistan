'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowDown } from 'lucide-react'
import styles from './Hero.module.css'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const handleScroll = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className={styles.hero} ref={ref}>
      <motion.div className={styles.bg} style={{ y }} aria-hidden="true">
        <div className={styles.grid}>
          {Array.from({ length: 80 }).map((_, i) => (
            <motion.div
              key={i}
              className={styles.gridCell}
              initial={{ opacity: 0 }}
              animate={{ opacity: Math.random() * 0.4 + 0.05 }}
              transition={{ delay: Math.random() * 2, duration: 1.5 + Math.random(), repeat: Infinity, repeatType: 'reverse' }}
            />
          ))}
        </div>
        <div className={styles.gradientOrb1} />
        <div className={styles.gradientOrb2} />
      </motion.div>

      <motion.div className={styles.inner} style={{ opacity }}>
        <motion.div
          className={styles.badge}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className={styles.badgeDot} />
          Агентство недвижимости — Душанбе, Таджикистан
        </motion.div>

        <div className={styles.titleWrap}>
          {['Найдите свой', 'идеальный дом'].map((line, i) => (
            <div key={i} className={styles.titleRow}>
              <motion.h1
                className={i === 1 ? styles.titleAccent : styles.titleLine}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                {line}
              </motion.h1>
            </div>
          ))}
          <div className={styles.titleRow}>
            <motion.span
              className={styles.titleItalic}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              в Душанбе
            </motion.span>
          </div>
        </div>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
        >
          Более 500 проверенных объектов. Юридическая защита каждой сделки.
          <br />Профессиональное сопровождение от выбора до регистрации.
        </motion.p>

        <motion.div
          className={styles.actions}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7 }}
        >
          <motion.a
            href="#properties"
            className={styles.btnPrimary}
            onClick={(e) => handleScroll(e, '#properties')}
            whileHover={{ scale: 1.03, x: 4 }}
            whileTap={{ scale: 0.97 }}
          >
            Смотреть объекты
            <ArrowRight size={18} />
          </motion.a>
          <motion.a
            href="#contact"
            className={styles.btnSecondary}
            onClick={(e) => handleScroll(e, '#contact')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Бесплатная консультация
          </motion.a>
        </motion.div>

        <motion.div
          className={styles.scrollHint}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          onClick={(e) => handleScroll(e, '#stats')}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={18} />
          </motion.div>
          <span>Прокрутите вниз</span>
        </motion.div>
      </motion.div>

      <motion.div
        className={styles.statsStrip}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        {[['500+', 'объектов'], ['12', 'лет опыта'], ['1400+', 'клиентов']].map(([val, label], i) => (
          <div key={i} className={styles.stripItem}>
            <span className={styles.stripVal}>{val}</span>
            <span className={styles.stripLabel}>{label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
