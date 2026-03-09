'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, ArrowUpRight } from 'lucide-react'
import styles from './About.module.css'

const advantages = [
  'Более 12 лет на рынке недвижимости Таджикистана',
  'Штат из 40 опытных специалистов и юристов',
  'Собственная база из 500+ проверенных объектов',
  'Прозрачные условия и фиксированная комиссия',
  'Гарантия юридической чистоты каждой сделки',
  'Постпродажное сопровождение клиентов',
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="about" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <motion.div
          className={styles.left}
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className={styles.eyebrow}>О компании</span>
          <h2 className={styles.title}>Мы знаем<br />рынок Душанбе</h2>
          <p className={styles.text}>
            «Душанбе Недвижимость» — ведущее агентство на рынке жилой и коммерческой недвижимости Таджикистана. С 2012 года помогаем семьям найти дом, а бизнесу — лучшие коммерческие площадки.
          </p>
          <p className={styles.text}>
            Глубокое знание местного рынка и доверительные отношения с застройщиками позволяют предлагать объекты по честным ценам с полной правовой защитой.
          </p>
          <div className={styles.metrics}>
            <div className={styles.metric}>
              <span className={styles.metricVal}>1400+</span>
              <span className={styles.metricLabel}>сделок закрыто</span>
            </div>
            <div className={styles.metricDivider} />
            <div className={styles.metric}>
              <span className={styles.metricVal}>98%</span>
              <span className={styles.metricLabel}>довольных клиентов</span>
            </div>
            <div className={styles.metricDivider} />
            <div className={styles.metric}>
              <span className={styles.metricVal}>12</span>
              <span className={styles.metricLabel}>лет опыта</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className={styles.right}
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.listHeader}>Почему выбирают нас</div>
          <ul className={styles.list}>
            {advantages.map((item, i) => (
              <motion.li
                key={i}
                className={styles.listItem}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.07, duration: 0.5 }}
              >
                <span className={styles.checkIcon}><Check size={12} strokeWidth={3} /></span>
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>

          <motion.div
            className={styles.badge}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <div className={styles.badgeLeft}>
              <span className={styles.badgeNum}>№1</span>
              <span className={styles.badgeText}>Агентство в рейтинге<br />недвижимости Таджикистана</span>
            </div>
            <ArrowUpRight size={20} className={styles.badgeIcon} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
