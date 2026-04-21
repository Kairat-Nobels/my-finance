import { useEffect, useState } from 'react'
import styles from './goalModal.module.css'

function GoalModal({ onClose, onSubmit, initialData }) {
  const [formData, setFormData] = useState({
    title: '',
    targetAmount: '',
    currentAmount: '',
    deadline: '',
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        targetAmount: initialData.targetAmount || '',
        currentAmount: initialData.currentAmount || '',
        deadline: initialData.deadline || '',
      })
    }
  }, [initialData])

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }))
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Введите название цели'
    }

    if (!formData.targetAmount || Number(formData.targetAmount) <= 0) {
      newErrors.targetAmount = 'Введите корректную целевую сумму'
    }

    if (formData.currentAmount === '' || Number(formData.currentAmount) < 0) {
      newErrors.currentAmount = 'Введите корректную накопленную сумму'
    }

    if (!formData.deadline) {
      newErrors.deadline = 'Выберите срок'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    await onSubmit(formData)
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.top}>
          <h2>{initialData ? 'Редактировать цель' : 'Добавить цель'}</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ✕
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label>Название</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Например, Новый ноутбук"
            />
            {errors.title && (
              <span className={styles.error}>{errors.title}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>Целевая сумма</label>
            <input
              type="number"
              name="targetAmount"
              value={formData.targetAmount}
              onChange={handleChange}
              placeholder="Введите сумму"
            />
            {errors.targetAmount && (
              <span className={styles.error}>
                {errors.targetAmount}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label>Накоплено</label>
            <input
              type="number"
              name="currentAmount"
              value={formData.currentAmount}
              onChange={handleChange}
              placeholder="Введите накопленную сумму"
            />
            {errors.currentAmount && (
              <span className={styles.error}>
                {errors.currentAmount}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label>Срок</label>
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
            />
            {errors.deadline && (
              <span className={styles.error}>{errors.deadline}</span>
            )}
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onClose}
            >
              Отмена
            </button>
            <button type="submit" className={styles.submitBtn}>
              {initialData ? 'Сохранить' : 'Добавить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default GoalModal
