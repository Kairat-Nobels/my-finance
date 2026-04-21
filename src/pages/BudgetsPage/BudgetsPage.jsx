import { useEffect, useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import styles from './budgetsPage.module.css'
import {
  addBudget,
  deleteBudget,
  getBudgets,
  updateBudget,
} from '../../redux/slices/budgetsSlice'
import BudgetModal from '../../components/BudgetModal/BudgetModal'
import DeleteModal from '../../components/DeleteModal/DeleteModal'
import { formatMoney } from '../../utils/helper'

function BudgetsPage() {
  const dispatch = useDispatch()

  const { isAuth, user } = useSelector((state) => state.authReducer)
  const { budgets, loading, error } = useSelector(
    (state) => state.budgetsReducer
  )

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingBudget, setEditingBudget] = useState(null)

  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedDeleteId, setSelectedDeleteId] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)

    if (isAuth) {
      dispatch(getBudgets())
    }
  }, [dispatch, isAuth])

  const preparedBudgets = useMemo(() => {
    return budgets.map((item) => {
      const limit = Number(item.limit || 0)
      const spent = Number(item.spent || 0)
      const remaining = limit - spent

      let progress = 0
      if (limit > 0) {
        progress = Math.min(100, Math.round((spent / limit) * 100))
      }

      let status = 'normal'
      if (spent > limit) {
        status = 'exceeded'
      } else if (progress >= 85) {
        status = 'warning'
      }

      return {
        ...item,
        limit,
        spent,
        remaining,
        progress,
        status,
      }
    })
  }, [budgets])

  const totalLimit = useMemo(
    () => preparedBudgets.reduce((sum, item) => sum + item.limit, 0),
    [preparedBudgets]
  )

  const totalSpent = useMemo(
    () => preparedBudgets.reduce((sum, item) => sum + item.spent, 0),
    [preparedBudgets]
  )

  const totalRemaining = totalLimit - totalSpent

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

    dispatch(deleteBudget(selectedDeleteId))
    handleCloseDelete()
  }

  const handleOpenCreate = () => {
    setEditingBudget(null)
    setIsModalOpen(true)
  }

  const handleOpenEdit = (budget) => {
    setEditingBudget(budget)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setEditingBudget(null)
    setIsModalOpen(false)
  }

  const handleSubmitBudget = async (formData) => {
    const preparedData = {
      ...formData,
      limit: Number(formData.limit),
      spent: Number(formData.spent),
    }

    if (editingBudget) {
      await dispatch(
        updateBudget({
          id: editingBudget.id,
          updatedData: preparedData,
        })
      )
    } else {
      await dispatch(
        addBudget({
          ...preparedData,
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
    <div className={styles.budgetsPage}>
      <section className={styles.headerSection}>
        <div>
          <span className={styles.badge}>Budgets</span>
          <h1>Бюджеты</h1>
          <p>
            Устанавливайте лимиты по категориям и отслеживайте,
            сколько уже потрачено и сколько осталось до конца месяца.
          </p>
        </div>

        <button className={styles.addBtn} onClick={handleOpenCreate}>
          + Добавить бюджет
        </button>
      </section>

      <section className={styles.summarySection}>
        <div className={styles.summaryGrid}>
          <div className={`${styles.summaryCard} ${styles.darkCard}`}>
            <span>Общий лимит</span>
            <h3>{formatMoney(totalLimit)}</h3>
            <p>Сумма всех установленных бюджетов</p>
          </div>

          <div className={`${styles.summaryCard} ${styles.greenCard}`}>
            <span>Потрачено</span>
            <h3>{formatMoney(totalSpent)}</h3>
            <p>Текущие расходы по всем категориям</p>
          </div>

          <div
            className={`${styles.summaryCard} ${totalRemaining >= 0 ? styles.lightCard : styles.redCard
              }`}
          >
            <span>Остаток</span>
            <h3>{formatMoney(totalRemaining)}</h3>
            <p>
              {totalRemaining >= 0
                ? 'Доступно до конца периода'
                : 'Превышение общего бюджета'}
            </p>
          </div>
        </div>
      </section>

      <section className={styles.listSection}>
        <div className={styles.listCard}>
          <div className={styles.listTop}>
            <h2>Категории бюджета</h2>
            <span>{preparedBudgets.length} категорий</span>
          </div>

          {loading ? (
            <p className={styles.emptyText}>Загрузка...</p>
          ) : error ? (
            <p className={styles.errorText}>{error}</p>
          ) : preparedBudgets.length > 0 ? (
            <div className={styles.budgetList}>
              {preparedBudgets.map((item) => (
                <div key={item.id} className={styles.budgetItem}>
                  <div className={styles.itemHeader}>
                    <div>
                      <h3>{item.category}</h3>
                      <p>
                        Лимит: {formatMoney(item.limit)} • Потрачено:
                        {formatMoney(item.spent)}
                      </p>
                    </div>

                    <span
                      className={`${styles.statusBadge} ${item.status === 'normal'
                        ? styles.normal
                        : item.status === 'warning'
                          ? styles.warning
                          : styles.exceeded
                        }`}
                    >
                      {item.status === 'normal' && 'Норма'}
                      {item.status === 'warning' && 'Почти лимит'}
                      {item.status === 'exceeded' && 'Превышен'}
                    </span>
                  </div>

                  <div className={styles.progressInfo}>
                    <span>
                      Осталось:{' '}
                      <b
                        className={
                          item.remaining >= 0
                            ? styles.remainingPositive
                            : styles.remainingNegative
                        }
                      >
                        {formatMoney(item.remaining)}
                      </b>
                    </span>

                    <span>{item.progress}%</span>
                  </div>

                  <div className={styles.progressBar}>
                    <div
                      className={`${styles.progressFill} ${item.status === 'normal'
                        ? styles.progressNormal
                        : item.status === 'warning'
                          ? styles.progressWarning
                          : styles.progressExceeded
                        }`}
                      style={{ width: `${item.progress}%` }}
                    ></div>
                  </div>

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
                </div>
              ))}
            </div>
          ) : (
            <p className={styles.emptyText}>Пока нет бюджетов</p>
          )}
        </div>
      </section>

      {isModalOpen && (
        <BudgetModal
          onClose={handleCloseModal}
          onSubmit={handleSubmitBudget}
          initialData={editingBudget}
        />
      )}

      <DeleteModal
        open={deleteModalOpen}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        title="Удалить бюджет"
      />
    </div>
  )
}

export default BudgetsPage
