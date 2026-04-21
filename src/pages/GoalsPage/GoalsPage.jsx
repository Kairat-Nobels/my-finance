import { useEffect, useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import styles from './goalsPage.module.css'
import {
  addGoal,
  deleteGoal,
  getGoals,
  updateGoal,
} from '../../redux/slices/goalsSlice'
import GoalModal from '../../components/GoalModal/GoalModal'
import DeleteModal from '../../components/DeleteModal/DeleteModal'
import { formatMoney } from '../../utils/helper'

function GoalsPage() {
  const dispatch = useDispatch()

  const { isAuth, user } = useSelector((state) => state.authReducer)
  const { goals, loading, error } = useSelector((state) => state.goalsReducer)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingGoal, setEditingGoal] = useState(null)

  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [selectedDeleteId, setSelectedDeleteId] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)

    if (isAuth) {
      dispatch(getGoals())
    }
  }, [dispatch, isAuth])

  const preparedGoals = useMemo(() => {
    return goals.map((item) => {
      const targetAmount = Number(item.targetAmount || 0)
      const currentAmount = Number(item.currentAmount || 0)

      let progress = 0
      if (targetAmount > 0) {
        progress = Math.min(
          100,
          Math.round((currentAmount / targetAmount) * 100)
        )
      }

      const status =
        item.status || (progress >= 100 ? 'completed' : 'active')

      return {
        ...item,
        targetAmount,
        currentAmount,
        progress,
        status,
      }
    })
  }, [goals])

  const totalTarget = useMemo(
    () => preparedGoals.reduce((sum, item) => sum + item.targetAmount, 0),
    [preparedGoals]
  )

  const totalSaved = useMemo(
    () => preparedGoals.reduce((sum, item) => sum + item.currentAmount, 0),
    [preparedGoals]
  )

  const completedGoals = useMemo(
    () => preparedGoals.filter((item) => item.status === 'completed').length,
    [preparedGoals]
  )

  // 🔴 Открыть модалку удаления
  const handleOpenDelete = (id) => {
    setSelectedDeleteId(id)
    setDeleteModalOpen(true)
  }

  // 🔴 Закрыть
  const handleCloseDelete = () => {
    setSelectedDeleteId(null)
    setDeleteModalOpen(false)
  }

  // 🔴 Подтвердить
  const handleConfirmDelete = () => {
    if (!selectedDeleteId) return

    dispatch(deleteGoal(selectedDeleteId))
    handleCloseDelete()
  }

  const handleOpenCreate = () => {
    setEditingGoal(null)
    setIsModalOpen(true)
  }

  const handleOpenEdit = (goal) => {
    setEditingGoal(goal)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setEditingGoal(null)
    setIsModalOpen(false)
  }

  const handleSubmitGoal = async (formData) => {
    const preparedData = {
      ...formData,
      targetAmount: Number(formData.targetAmount),
      currentAmount: Number(formData.currentAmount),
      status:
        Number(formData.currentAmount) >= Number(formData.targetAmount)
          ? 'completed'
          : 'active',
    }

    if (editingGoal) {
      await dispatch(
        updateGoal({
          id: editingGoal.id,
          updatedData: preparedData,
        })
      )
    } else {
      await dispatch(
        addGoal({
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
    <div className={styles.goalsPage}>
      <section className={styles.headerSection}>
        <div>
          <span className={styles.badge}>Goals</span>
          <h1>Финансовые цели</h1>
          <p>
            Создавайте цели накоплений, следите за прогрессом и
            контролируйте путь к важным покупкам и резервам.
          </p>
        </div>

        <button className={styles.addBtn} onClick={handleOpenCreate}>
          + Добавить цель
        </button>
      </section>

      <section className={styles.summarySection}>
        <div className={styles.summaryGrid}>
          <div className={`${styles.summaryCard} ${styles.darkCard}`}>
            <span>Общая цель</span>
            <h3>{formatMoney(totalTarget)}</h3>
          </div>

          <div className={`${styles.summaryCard} ${styles.greenCard}`}>
            <span>Накоплено</span>
            <h3>{formatMoney(totalSaved)}</h3>
          </div>

          <div className={`${styles.summaryCard} ${styles.purpleCard}`}>
            <span>Завершено</span>
            <h3>{completedGoals}</h3>
          </div>
        </div>
      </section>

      <section className={styles.listSection}>
        {loading ? (
          <p className={styles.emptyText}>Загрузка...</p>
        ) : error ? (
          <p className={styles.errorText}>{error}</p>
        ) : preparedGoals.length > 0 ? (
          <div className={styles.grid}>
            {preparedGoals.map((item) => (
              <div key={item.id} className={styles.goalCard}>
                <div className={styles.cardTop}>
                  <span
                    className={`${styles.statusBadge} ${item.status === 'completed'
                      ? styles.completed
                      : styles.active
                      }`}
                  >
                    {item.status === 'completed'
                      ? 'Завершена'
                      : 'В процессе'}
                  </span>

                  <p className={styles.deadline}>
                    До: {item.deadline || 'Без срока'}
                  </p>
                </div>

                <h3>{item.title}</h3>

                <div className={styles.amounts}>
                  <div>
                    <span>Накоплено</span>
                    <b>{formatMoney(item.currentAmount)}</b>
                  </div>

                  <div>
                    <span>Цель</span>
                    <b>{formatMoney(item.targetAmount)}</b>
                  </div>
                </div>

                <div className={styles.progressInfo}>
                  <span>Прогресс</span>
                  <span>{item.progress}%</span>
                </div>

                <div className={styles.progressBar}>
                  <div
                    className={`${styles.progressFill} ${item.status === 'completed'
                      ? styles.progressCompleted
                      : styles.progressActive
                      }`}
                    style={{ width: `${item.progress}%` }}
                  ></div>
                </div>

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
            ))}
          </div>
        ) : (
          <p className={styles.emptyText}>Пока нет целей</p>
        )}
      </section>

      {isModalOpen && (
        <GoalModal
          onClose={handleCloseModal}
          onSubmit={handleSubmitGoal}
          initialData={editingGoal}
        />
      )}

      <DeleteModal
        open={deleteModalOpen}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        title="Удалить цель"
      />
    </div>
  )
}

export default GoalsPage
