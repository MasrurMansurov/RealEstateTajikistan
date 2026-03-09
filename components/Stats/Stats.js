'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import styles from './Stats.module.css'

const stats = [
  { value: '500+', label: 'Объектов в базе', desc: 'Квартиры, дома, коммерческие' },
  { value: '12', label: 'Лет на рынке', desc: 'Работаем с 2012 года' },
  { value: '1400+', label: 'Закрытых сделок', desc: 'Довольных клиентов' },
  { value: '8', label: 'Районов охвата', desc: 'По всему Душанбе' },
]

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="stats" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            className={styles.item}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className={styles.value}>{stat.value}</span>
            <span className={styles.label}>{stat.label}</span>
            <span className={styles.desc}>{stat.desc}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
