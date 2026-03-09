'use client'
import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, Phone, MapPin, Mail, ArrowUpRight } from 'lucide-react'
import styles from './ContactForm.module.css'

const propertyTypes = [
  { value: '', label: 'Выберите тип запроса' },
  { value: 'apartment_buy', label: 'Купить квартиру' },
  { value: 'house_buy', label: 'Купить дом / коттедж' },
  { value: 'apartment_rent', label: 'Арендовать квартиру' },
  { value: 'commercial', label: 'Коммерческая недвижимость' },
  { value: 'sell', label: 'Продать объект' },
  { value: 'assessment', label: 'Оценка недвижимости' },
]

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', type: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Введите имя'
    if (!form.phone.trim()) e.phone = 'Введите телефон'
    else if (!/^[\d\s\+\-\(\)]{7,}$/.test(form.phone)) e.phone = 'Некорректный номер'
    if (!form.type) e.type = 'Выберите тип'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return }
    setSubmitted(true)
  }

  return (
    <section id="contact" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <motion.div
          className={styles.info}
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className={styles.eyebrow}>Связаться с нами</span>
          <h2 className={styles.title}>Оставьте заявку — ответим в течение часа</h2>
          <p className={styles.subtitle}>Бесплатная консультация. Без навязчивых звонков.</p>

          <div className={styles.contacts}>
            {[
              { icon: Phone, label: 'Телефон', value: '+992 372 23-00-00', href: 'tel:+992372230000' },
              { icon: Mail, label: 'Email', value: 'info@dushanbe-realty.tj', href: 'mailto:info@dushanbe-realty.tj' },
              { icon: MapPin, label: 'Адрес', value: 'пр. Рудаки, 33, офис 5, Душанбе', href: null },
            ].map(({ icon: Icon, label, value, href }, i) => (
              <motion.div
                key={i}
                className={styles.contactItem}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
              >
                <div className={styles.contactIcon}><Icon size={16} strokeWidth={1.5} /></div>
                <div>
                  <span className={styles.contactLabel}>{label}</span>
                  {href
                    ? <a href={href} className={styles.contactValue}>{value}</a>
                    : <span className={styles.contactValue}>{value}</span>
                  }
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className={styles.formWrap}
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {submitted ? (
            <motion.div
              className={styles.success}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className={styles.successIcon}><Send size={24} strokeWidth={1.5} /></div>
              <h3 className={styles.successTitle}>Заявка отправлена</h3>
              <p className={styles.successText}>Свяжемся с вами по номеру {form.phone} в течение часа.</p>
            </motion.div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="name">Имя</label>
                  <input id="name" name="name" type="text"
                    className={`${styles.input} ${errors.name ? styles.hasError : ''}`}
                    placeholder="Фарход Рахимов" value={form.name} onChange={handleChange} />
                  {errors.name && <span className={styles.error}>{errors.name}</span>}
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="phone">Телефон</label>
                  <input id="phone" name="phone" type="tel"
                    className={`${styles.input} ${errors.phone ? styles.hasError : ''}`}
                    placeholder="+992 9XX XXX-XX-XX" value={form.phone} onChange={handleChange} />
                  {errors.phone && <span className={styles.error}>{errors.phone}</span>}
                </div>
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="type">Тип запроса</label>
                <select id="type" name="type"
                  className={`${styles.select} ${errors.type ? styles.hasError : ''}`}
                  value={form.type} onChange={handleChange}>
                  {propertyTypes.map(opt => (
                    <option key={opt.value} value={opt.value} disabled={!opt.value}>{opt.label}</option>
                  ))}
                </select>
                {errors.type && <span className={styles.error}>{errors.type}</span>}
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="message">Сообщение (необязательно)</label>
                <textarea id="message" name="message" rows={4}
                  className={styles.textarea}
                  placeholder="Район, бюджет, пожелания..."
                  value={form.message} onChange={handleChange} />
              </div>
              <motion.button
                type="submit"
                className={styles.submitBtn}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.97 }}
              >
                Отправить заявку
                <ArrowUpRight size={18} />
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
