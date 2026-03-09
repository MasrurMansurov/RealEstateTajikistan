'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import styles from './Testimonials.module.css'

const testimonials = [
  {
    name: 'Фарход Рахимов',
    role: 'Предприниматель',
    city: 'Душанбе',
    text: 'Команда нашла нам офис в центре города за считанные дни. Все документы оформили за неделю. Очень профессиональный подход и честные цены.',
    stars: 5, initial: 'Ф',
  },
  {
    name: 'Мадина Юсупова',
    role: 'Врач',
    city: 'Душанбе',
    text: 'Купили квартиру через это агентство. Менеджер сопроводил все просмотры, юрист проверил документы. Чувствовала себя защищённой на каждом этапе.',
    stars: 5, initial: 'М',
  },
  {
    name: 'Алексей Кузнецов',
    role: 'Экспат',
    city: 'Переехал в Душанбе',
    text: 'Искал жильё при переезде. Ребята нашли отличную квартиру за 2 дня! Помогли с договором и объяснили все местные нюансы. Отличный сервис.',
    stars: 5, initial: 'А',
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <motion.span
            className={styles.eyebrow}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
          >Отзывы</motion.span>
          <motion.h2
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >Что говорят<br />наши клиенты</motion.h2>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
            >
              <div className={styles.cardTop}>
                <div className={styles.stars}>
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} size={13} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <Quote size={18} className={styles.quoteIcon} />
              </div>
              <p className={styles.text}>{t.text}</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.initial}</div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role} · {t.city}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
