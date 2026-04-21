import { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import styles from './budgetModal.module.css'

function BudgetModal({ onClose, onSubmit, initialData }) {
  const { categories } = useSelector((state) => state.categoriesReducer)

  const [formData, setFormData] = useState({
    categoryId: '',
    category: '',
    limit: '',
    spent: '',
    month: '',
    year: '',
  })

  const [errors, setErrors] = useState({})

  const expenseCategories = useMemo(() => {
    return categories.filter((item) => item.type === 'expense')
  }, [categories])

  useEffect(() => {
    if (initialData) {
      setFormData({
        categoryId: initialData.categoryId || '',
        category: initialData.category || '',
        limit: initialData.limit || '',
        spent: initialData.spent || '',
        month: initialData.month || '',
        year: initialData.year || '',
      })
    }
  }, [initialData])

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'categoryId') {
      const selectedCategory = expenseCategories.find(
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

    if (!formData.categoryId) {
      newErrors.category = 'Выберите категорию'
    }

    if (!formData.limit || Number(formData.limit) <= 0) {
      newErrors.limit = 'Введите корректный лимит'
    }

    if (formData.spent === '' || Number(formData.spent) < 0) {
      newErrors.spent = 'Введите корректную сумму расходов'
    }

    if (
      !formData.month ||
      Number(formData.month) < 1 ||
      Number(formData.month) > 12
    ) {
      newErrors.month = 'Укажите месяц от 1 до 12'
    }

    if (!formData.year || Number(formData.year) < 2000) {
      newErrors.year = 'Укажите корректный год'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    await onSubmit({
      ...formData,
      categoryId: Number(formData.categoryId),
    })
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.top}>
          <h2>{initialData ? 'Редактировать бюджет' : 'Добавить бюджет'}</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ✕
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label>Категория</label>
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              disabled={!expenseCategories.length}
            >
              <option value="">
                {expenseCategories.length
                  ? 'Выберите категорию'
                  : 'Нет доступных категорий'}
              </option>

              {expenseCategories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>

            {!expenseCategories.length && (
              <span className={styles.hint}>
                Сначала создайте категорию расхода в разделе «Категории».
              </span>
            )}

            {errors.category && (
              <span className={styles.error}>{errors.category}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>Лимит</label>
            <input
              type="number"
              name="limit"
              value={formData.limit}
              onChange={handleChange}
              placeholder="Введите лимит"
            />
            {errors.limit && (
              <span className={styles.error}>{errors.limit}</span>
            )}
          </div>

          <div className={styles.field}>
            <label>Потрачено</label>
            <input
              type="number"
              name="spent"
              value={formData.spent}
              onChange={handleChange}
              placeholder="Введите сумму расходов"
            />
            {errors.spent && (
              <span className={styles.error}>{errors.spent}</span>
            )}
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label>Месяц</label>
              <input
                type="number"
                name="month"
                value={formData.month}
                onChange={handleChange}
                placeholder="1-12"
              />
              {errors.month && (
                <span className={styles.error}>{errors.month}</span>
              )}
            </div>

            <div className={styles.field}>
              <label>Год</label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                placeholder="2026"
              />
              {errors.year && (
                <span className={styles.error}>{errors.year}</span>
              )}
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
            <button
              type="submit"
              className={styles.submitBtn}
              disabled={!expenseCategories.length}
            >
              {initialData ? 'Сохранить' : 'Добавить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default BudgetModal
