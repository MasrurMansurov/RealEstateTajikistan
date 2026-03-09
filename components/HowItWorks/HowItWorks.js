'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle, Search, FileCheck, KeyRound } from 'lucide-react'
import styles from './HowItWorks.module.css'

const steps = [
  { icon: MessageCircle, num: '01', title: 'Заявка', desc: 'Оставьте заявку или позвоните. Специалист уточнит ваши потребности и бюджет.' },
  { icon: Search, num: '02', title: 'Подбор', desc: 'Формируем персональную подборку из базы и организуем просмотры в удобное время.' },
  { icon: FileCheck, num: '03', title: 'Проверка', desc: 'Юристы проверяют документы. Проводим переговоры и согласовываем условия сделки.' },
  { icon: KeyRound, num: '04', title: 'Сделка', desc: 'Оформляем договор, сопровождаем расчёты и регистрируем право собственности.' },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="how" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <motion.span
            className={styles.eyebrow}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
          >Процесс работы</motion.span>
          <motion.h2
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >Четыре шага<br />до результата</motion.h2>
        </div>

        <div className={styles.steps}>
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={i}
                className={styles.step}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
              >
                <div className={styles.stepHeader}>
                  <span className={styles.stepNum}>{step.num}</span>
                  <div className={styles.iconBox}><Icon size={20} strokeWidth={1.5} /></div>
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
                {i < steps.length - 1 && (
                  <motion.div
                    className={styles.connector}
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                  />
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
