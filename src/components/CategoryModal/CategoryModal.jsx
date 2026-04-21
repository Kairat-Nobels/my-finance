import { useEffect, useState } from 'react'
import styles from './categoryModal.module.css'

function CategoryModal({ onClose, onSubmit, initialData }) {
  const [formData, setFormData] = useState({
    name: '',
    type: 'expense',
    color: '#10b981',
    description: '',
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        type: initialData.type || 'expense',
        color: initialData.color || '#10b981',
        description: initialData.description || '',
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

    if (!formData.name.trim()) {
      newErrors.name = 'Введите название категории'
    }

    if (!formData.color.trim()) {
      newErrors.color = 'Укажите цвет'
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
          <h2>
            {initialData
              ? 'Редактировать категорию'
              : 'Добавить категорию'}
          </h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ✕
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label>Название</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Например, Еда"
            />
            {errors.name && (
              <span className={styles.error}>{errors.name}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>Тип</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
            >
              <option value="income">Доход</option>
              <option value="expense">Расход</option>
            </select>
          </div>

          <div className={styles.field}>
            <label>Цвет</label>
            <div className={styles.colorRow}>
              <input
                type="color"
                name="color"
                value={formData.color}
                onChange={handleChange}
                className={styles.colorPicker}
              />
              <input
                type="text"
                name="color"
                value={formData.color}
                onChange={handleChange}
                placeholder="#10b981"
              />
            </div>
            {errors.color && (
              <span className={styles.error}>{errors.color}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>Описание</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Краткое описание категории"
              rows="4"
            />
          </div>

          <div className={styles.preview}>
            <div
              className={styles.previewDot}
              style={{ backgroundColor: formData.color }}
            ></div>
            <div>
              <b>{formData.name || 'Новая категория'}</b>
              <p>
                {formData.type === 'income'
                  ? 'Категория доходов'
                  : 'Категория расходов'}
              </p>
            </div>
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

export default CategoryModal
