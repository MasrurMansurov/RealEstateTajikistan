'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Home, TrendingUp, Key, Building2, BarChart3, Shield } from 'lucide-react'
import styles from './Services.module.css'

const services = [
  { icon: Home, title: 'Покупка жилья', desc: 'Подберём квартиру или дом по вашим критериям. Полное сопровождение сделки от просмотра до ключей.' },
  { icon: TrendingUp, title: 'Продажа', desc: 'Оценим недвижимость по рыночной цене и найдём покупателя в кратчайшие сроки.' },
  { icon: Key, title: 'Аренда', desc: 'Большая база квартир и домов. Помогаем арендаторам и арендодателям заключить выгодный договор.' },
  { icon: Building2, title: 'Коммерческая', desc: 'Офисы, торговые площади, склады и производственные помещения в Душанбе и регионах.' },
  { icon: BarChart3, title: 'Оценка', desc: 'Независимая оценка объектов для сделок, ипотечного кредитования и страхования.' },
  { icon: Shield, title: 'Юридическое сопровождение', desc: 'Проверка документов, договоры и регистрация права собственности под ключ.' },
]

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="services" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <motion.span
            className={styles.eyebrow}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Наши услуги
          </motion.span>
          <motion.h2
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            Полный спектр услуг<br />в сфере недвижимости
          </motion.h2>
        </div>

        <div className={styles.grid}>
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={i}
                className={styles.card}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
              >
                <div className={styles.cardTop}>
                  <div className={styles.iconWrap}>
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <span className={styles.cardNum}>0{i + 1}</span>
                </div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
