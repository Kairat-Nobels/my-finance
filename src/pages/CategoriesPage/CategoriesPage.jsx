import { useEffect, useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import styles from './categoriesPage.module.css'
import {
  addCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from '../../redux/slices/categoriesSlice'
import CategoryModal from '../../components/CategoryModal/CategoryModal'
import DeleteModal from '../../components/DeleteModal/DeleteModal'

function CategoriesPage() {
  const dispatch = useDispatch()

  const { isAuth, user } = useSelector((state) => state.authReducer)
  const {
    categories,
    loading,
    error,
  } = useSelector((state) => state.categoriesReducer)

  const [typeFilter, setTypeFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)

  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedDeleteId, setSelectedDeleteId] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)

    if (isAuth) {
      dispatch(getCategories())
    }
  }, [dispatch, isAuth])

  const filteredCategories = useMemo(() => {
    return categories.filter((item) => {
      const name = item.name?.toLowerCase() || ''
      const description = item.description?.toLowerCase() || ''
      const searchValue = search.toLowerCase()

      const matchesType =
        typeFilter === 'all' ? true : item.type === typeFilter

      const matchesSearch =
        name.includes(searchValue) || description.includes(searchValue)

      return matchesType && matchesSearch
    })
  }, [categories, typeFilter, search])

  const handleOpenDelete = (id) => {
    setSelectedDeleteId(id)
    setDeleteModalOpen(true)
  }

  const handleCloseDelete = () => {
    setSelectedDeleteId(null)
    setDeleteModalOpen(false)
  }

  const handleConfirmDelete = () => {
    if (!selectedDeleteId) return

    dispatch(deleteCategory(selectedDeleteId))
    handleCloseDelete()
  }

  const handleOpenCreate = () => {
    setEditingCategory(null)
    setIsModalOpen(true)
  }

  const handleOpenEdit = (category) => {
    setEditingCategory(category)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setEditingCategory(null)
    setIsModalOpen(false)
  }

  const handleSubmitCategory = async (formData) => {
    if (editingCategory) {
      await dispatch(
        updateCategory({
          id: editingCategory.id,
          updatedData: formData,
        })
      )
    } else {
      await dispatch(
        addCategory({
          ...formData,
          userId: user?.id,
          createdAt: new Date().toISOString(),
        })
      )
    }

    handleCloseModal()
  }

  if (!isAuth) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className={styles.categoriesPage}>
      <section className={styles.headerSection}>
        <div>
          <span className={styles.badge}>Categories</span>
          <h1>Категории</h1>
          <p>
            Создавайте и управляйте категориями доходов и расходов,
            чтобы вести учет финансов более структурированно.
          </p>
        </div>

        <button className={styles.addBtn} onClick={handleOpenCreate}>
          + Добавить категорию
        </button>
      </section>

      <section className={styles.filtersSection}>
        <div className={styles.filtersGrid}>
          <div className={styles.field}>
            <label htmlFor="search">Поиск</label>
            <input
              id="search"
              type="text"
              placeholder="Поиск по названию или описанию"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="typeFilter">Тип</label>
            <select
              id="typeFilter"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="all">Все</option>
              <option value="income">Доходы</option>
              <option value="expense">Расходы</option>
            </select>
          </div>
        </div>
      </section>

      <section className={styles.gridSection}>
        {loading ? (
          <p className={styles.emptyText}>Загрузка...</p>
        ) : error ? (
          <p className={styles.errorText}>{error}</p>
        ) : (
          <div className={styles.grid}>
            {filteredCategories.length > 0 ? (
              filteredCategories.map((item) => (
                <div key={item.id} className={styles.card}>
                  <div className={styles.cardTop}>
                    <div
                      className={styles.colorCircle}
                      style={{
                        backgroundColor: item.color || '#10b981',
                      }}
                    ></div>

                    <span
                      className={
                        item.type === 'income'
                          ? styles.incomeBadge
                          : styles.expenseBadge
                      }
                    >
                      {item.type === 'income'
                        ? 'Доход'
                        : 'Расход'}
                    </span>
                  </div>

                  <h3>{item.name}</h3>
                  <p>{item.description || 'Без описания'}</p>

                  <div className={styles.cardBottom}>
                    <button
                      className={styles.editBtn}
                      onClick={() => handleOpenEdit(item)}
                    >
                      Редактировать
                    </button>
                    <button
                      className={styles.deleteBtn}
                      onClick={() => handleOpenDelete(item.id)}
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className={styles.emptyState}>
                <h3>Категории не найдены</h3>
                <p>Попробуйте изменить фильтр или строку поиска.</p>
              </div>
            )}
          </div>
        )}
      </section>

      {isModalOpen && (
        <CategoryModal
          onClose={handleCloseModal}
          onSubmit={handleSubmitCategory}
          initialData={editingCategory}
        />
      )}

      <DeleteModal
        open={deleteModalOpen}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        title="Удалить категорию"
      />
    </div>
  )
}

export default CategoriesPage
