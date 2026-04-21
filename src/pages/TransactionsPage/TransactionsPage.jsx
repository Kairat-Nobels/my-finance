import { useEffect, useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import styles from './transactionsPage.module.css'
import {
  addTransaction,
  deleteTransaction,
  getTransactions,
  updateTransaction,
} from '../../redux/slices/transactionsSlice'
import TransactionModal from '../../components/TransactionModal/TransactionModal'
import DeleteModal from '../../components/DeleteModal/DeleteModal'
import { formatMoney } from '../../utils/helper'

function TransactionsPage() {
  const dispatch = useDispatch()

  const { isAuth, user } = useSelector((state) => state.authReducer)
  const {
    transactions,
    loading,
    error,
  } = useSelector((state) => state.transactionsReducer)

  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)

  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedDeleteId, setSelectedDeleteId] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)

    if (isAuth) {
      dispatch(getTransactions())
    }
  }, [dispatch, isAuth])

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(transactions.map((item) => item.category).filter(Boolean)),
    ]
    return uniqueCategories
  }, [transactions])

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      const title = item.title?.toLowerCase() || ''
      const category = item.category?.toLowerCase() || ''
      const note = item.note?.toLowerCase() || ''
      const searchValue = search.toLowerCase()

      const matchesSearch =
        title.includes(searchValue) ||
        category.includes(searchValue) ||
        note.includes(searchValue)

      const matchesType =
        typeFilter === 'all' ? true : item.type === typeFilter

      const matchesCategory =
        categoryFilter === 'all'
          ? true
          : item.category === categoryFilter

      return matchesSearch && matchesType && matchesCategory
    })
  }, [transactions, search, typeFilter, categoryFilter])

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

    dispatch(deleteTransaction(selectedDeleteId))
    handleCloseDelete()
  }

  const handleOpenCreate = () => {
    setEditingTransaction(null)
    setIsModalOpen(true)
  }

  const handleOpenEdit = (transaction) => {
    setEditingTransaction(transaction)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingTransaction(null)
  }

  const handleSubmitTransaction = async (formData) => {
    if (editingTransaction) {
      await dispatch(
        updateTransaction({
          id: editingTransaction.id,
          updatedData: formData,
        })
      )
    } else {
      await dispatch(
        addTransaction({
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
    <div className={styles.transactionsPage}>
      <section className={styles.headerSection}>
        <div>
          <span className={styles.badge}>Transactions</span>
          <h1>Транзакции</h1>
          <p>
            Добавляйте и просматривайте все доходы и расходы,
            используйте поиск и фильтрацию для быстрого анализа.
          </p>
        </div>

        <button className={styles.addBtn} onClick={handleOpenCreate}>
          + Добавить транзакцию
        </button>
      </section>

      <section className={styles.filtersSection}>
        <div className={styles.filtersGrid}>
          <div className={styles.field}>
            <label htmlFor="search">Поиск</label>
            <input
              id="search"
              type="text"
              placeholder="Поиск по названию, категории или заметке"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="type">Тип</label>
            <select
              id="type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="all">Все</option>
              <option value="income">Доходы</option>
              <option value="expense">Расходы</option>
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="category">Категория</label>
            <select
              id="category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">Все категории</option>
              {categories.map((category, index) => (
                <option key={index} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className={styles.tableSection}>
        <div className={styles.tableCard}>
          <div className={styles.tableTop}>
            <h2>Список операций</h2>
            <span>{filteredTransactions.length} записей</span>
          </div>

          {loading ? (
            <p className={styles.emptyText}>Загрузка...</p>
          ) : error ? (
            <p className={styles.errorText}>{error}</p>
          ) : (
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Название</th>
                    <th>Категория</th>
                    <th>Тип</th>
                    <th>Дата</th>
                    <th>Заметка</th>
                    <th>Сумма</th>
                    <th>Действия</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTransactions.length > 0 ? (
                    filteredTransactions.map((item) => (
                      <tr key={item.id}>
                        <td>{item.title}</td>
                        <td>{item.category || 'Без категории'}</td>
                        <td>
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
                        </td>
                        <td>{item.date}</td>
                        <td>{item.note || '—'}</td>
                        <td
                          className={
                            item.type === 'income'
                              ? styles.amountIncome
                              : styles.amountExpense
                          }
                        >
                          {item.type === 'income' ? '+' : '-'}
                          {formatMoney(item.amount)}
                        </td>
                        <td>
                          <div className={styles.actions}>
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
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className={styles.emptyRow}>
                        Ничего не найдено по текущим фильтрам
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {isModalOpen && (
        <TransactionModal
          onClose={handleCloseModal}
          onSubmit={handleSubmitTransaction}
          initialData={editingTransaction}
        />
      )}

      <DeleteModal
        open={deleteModalOpen}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        title="Удалить транзакцию"
      />
    </div>
  )
}

export default TransactionsPage
