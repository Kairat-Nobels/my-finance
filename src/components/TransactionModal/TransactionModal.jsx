import { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import styles from './transactionModal.module.css'

function TransactionModal({ onClose, onSubmit, initialData }) {
  const { categories } = useSelector((state) => state.categoriesReducer)

  const [formData, setFormData] = useState({
    title: '',
    categoryId: '',
    category: '',
    type: 'expense',
    amount: '',
    date: '',
    note: '',
  })

  const [errors, setErrors] = useState({})

  const filteredCategories = useMemo(() => {

    return categories.filter((item) => item.type === formData.type)
  }, [categories, formData.type])

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        categoryId: initialData.categoryId || '',
        category: initialData.category || '',
        type: initialData.type || 'expense',
        amount: initialData.amount || '',
        date: initialData.date || '',
        note: initialData.note || '',
      })
    }
  }, [initialData])

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'type') {
      setFormData((prev) => ({
        ...prev,
        type: value,
        categoryId: '',
        category: '',
      }))

      setErrors((prev) => ({
        ...prev,
        type: '',
        category: '',
      }))
      return
    }

    if (name === 'categoryId') {
      const selectedCategory = categories.find(
        (item) => String(item.id) === String(value)
      )

      setFormData((prev) => ({
        ...prev,
        categoryId: value,
        category: selectedCategory?.name || '',
      }))

      setErrors((prev) => ({
        ...prev,
        category: '',
      }))
      return
    }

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
      newErrors.title = 'Введите название'
    }

    if (!formData.categoryId) {
      newErrors.category = 'Выберите категорию'
    }

    if (!formData.amount || Number(formData.amount) <= 0) {
      newErrors.amount = 'Введите корректную сумму'
    }

    if (!formData.date) {
      newErrors.date = 'Выберите дату'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    await onSubmit({
      ...formData,
      amount: Number(formData.amount),
      categoryId: Number(formData.categoryId),
    })
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.top}>
          <h2>
            {initialData
              ? 'Редактировать транзакцию'
              : 'Добавить транзакцию'}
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
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Например, Продукты"
            />
            {errors.title && (
              <span className={styles.error}>{errors.title}</span>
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
            <label>Категория</label>
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              disabled={!filteredCategories.length}
            >
              <option value="">
                {filteredCategories.length
                  ? 'Выберите категорию'
                  : 'Нет доступных категорий'}
              </option>

              {filteredCategories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>

            {!filteredCategories.length && (
              <span className={styles.hint}>
                Сначала создайте категорию в разделе «Категории».
              </span>
            )}

            {errors.category && (
              <span className={styles.error}>{errors.category}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>Сумма</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Введите сумму"
            />
            {errors.amount && (
              <span className={styles.error}>{errors.amount}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>Дата</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
            {errors.date && (
              <span className={styles.error}>{errors.date}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>Заметка</label>
            <textarea
              name="note"
              value={formData.note}
              onChange={handleChange}
              placeholder="Дополнительная информация"
              rows="4"
            />
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onClose}
            >
              Отмена
            </button>
            <button
              type="submit"
              className={styles.submitBtn}
              disabled={!filteredCategories.length}
            >
              {initialData ? 'Сохранить' : 'Добавить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TransactionModal
