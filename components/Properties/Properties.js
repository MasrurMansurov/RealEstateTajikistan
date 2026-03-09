'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Maximize2, BedDouble, ArrowRight, ArrowUpRight } from 'lucide-react'
import styles from './Properties.module.css'

const properties = [
  {
    type: 'Квартира', tag: 'Новостройка',
    title: '3-комнатная квартира в центре Душанбе',
    address: 'пр. Исмоила Сомони, 14',
    district: 'Центральный район',
    price: '$165 000', priceNote: 'или 1 900 000 сомони',
    area: '98 м²', rooms: '3 комн.', floor: '5/9 эт.',
    accent: '#2D6A4F',
  },
  {
    type: 'Дом', tag: 'Срочная продажа',
    title: 'Современный коттедж в районе Сино',
    address: 'ул. Боги Боло, 88',
    district: 'Район Сино',
    price: '$280 000', priceNote: 'или 3 220 000 сомони',
    area: '240 м²', rooms: '5 комн.', floor: '2 этажа',
    accent: '#1A5C3A',
  },
  {
    type: 'Квартира', tag: 'Популярное',
    title: '2-комнатная с видом на горы Хисор',
    address: 'ул. Айни, 47',
    district: 'Шохмансур',
    price: '$89 000', priceNote: 'или 1 020 000 сомони',
    area: '62 м²', rooms: '2 комн.', floor: '8/12 эт.',
    accent: '#52B788',
  },
]

export default function Properties() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="properties" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <motion.span
              className={styles.eyebrow}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
            >Объекты недвижимости</motion.span>
            <motion.h2
              className={styles.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >Популярные предложения</motion.h2>
          </div>
          <motion.a
            href="#contact"
            className={styles.allLink}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            whileHover={{ x: 4 }}
          >
            Все объекты <ArrowRight size={15} />
          </motion.a>
        </div>

        <div className={styles.grid}>
          {properties.map((prop, i) => (
            <motion.article
              key={i}
              className={styles.card}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
            >
              <div className={styles.cardVisual} style={{ '--card-accent': prop.accent }}>
                <div className={styles.visualBg} />
                <div className={styles.visualContent}>
                  <span className={styles.propType}>{prop.type}</span>
                  <span className={styles.tag}>{prop.tag}</span>
                </div>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{prop.title}</h3>
                <div className={styles.location}>
                  <MapPin size={13} strokeWidth={1.5} />
                  <span>{prop.address}</span>
                  <span className={styles.district}> · {prop.district}</span>
                </div>

                <div className={styles.specs}>
                  <div className={styles.spec}><Maximize2 size={13} strokeWidth={1.5} />{prop.area}</div>
                  <div className={styles.spec}><BedDouble size={13} strokeWidth={1.5} />{prop.rooms}</div>
                  <div className={styles.spec}>{prop.floor}</div>
                </div>

                <div className={styles.cardFooter}>
                  <div>
                    <div className={styles.price}>{prop.price}</div>
                    <div className={styles.priceNote}>{prop.priceNote}</div>
                  </div>
                  <motion.button
                    className={styles.detailBtn}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ArrowUpRight size={16} />
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
