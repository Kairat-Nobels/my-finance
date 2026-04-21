import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { toast } from 'react-toastify'
import styles from './profilePage.module.css'
import { logoutUser } from '../../redux/slices/authSlice'
import { usersApi, getAuthHeaders } from '../../api/api'
import DeleteModal from '../../components/DeleteModal/DeleteModal'

function ProfilePage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { user, isAuth } = useSelector((state) => state.authReducer)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    currency: 'сом',
    monthlyGoal: '',
  })

  const [saving, setSaving] = useState(false)

  const [passwordModalOpen, setPasswordModalOpen] = useState(false)
  const [passwordSaving, setPasswordSaving] = useState(false)
  const [passwordData, setPasswordData] = useState({
    newPassword: '',
    confirmPassword: '',
  })
  const [passwordErrors, setPasswordErrors] = useState({})

  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)

    if (user) {
      setFormData({
        fullName: user.fullName || '',
        email: user.email || '',
        phone: user.phone || '',
        currency: user.currency || 'сом',
        monthlyGoal: user.monthlyGoal || '',
      })
    }
  }, [user])

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target

    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }))

    setPasswordErrors((prev) => ({
      ...prev,
      [name]: '',
    }))
  }

  const handleLogout = async () => {
    await dispatch(logoutUser())
    navigate('/login')
  }

  const handleSave = async () => {
    if (!user?.id) {
      toast.error('Пользователь не найден')
      return
    }

    try {
      setSaving(true)

      const updatedUser = {
        ...user,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        currency: formData.currency,
        monthlyGoal: Number(formData.monthlyGoal) || 0,
      }

      const response = await axios.patch(
        `${usersApi}/${user.id}`,
        updatedUser,
        {
          headers: getAuthHeaders(),
        }
      )

      localStorage.setItem('currentUser', JSON.stringify(response.data))
      toast.success('Профиль обновлён')

      window.location.reload()
    } catch (error) {
      const message =
        error.response?.data?.message || 'Ошибка при сохранении профиля'
      toast.error(message)
    } finally {
      setSaving(false)
    }
  }

  const validatePasswordForm = () => {
    const newErrors = {}

    if (!passwordData.newPassword.trim()) {
      newErrors.newPassword = 'Введите новый пароль'
    } else if (passwordData.newPassword.length < 6) {
      newErrors.newPassword = 'Пароль должен быть не короче 6 символов'
    }

    if (!passwordData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Подтвердите пароль'
    } else if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Пароли не совпадают'
    }

    setPasswordErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSavePassword = async (e) => {
    e.preventDefault()

    if (!user?.id) {
      toast.error('Пользователь не найден')
      return
    }

    if (!validatePasswordForm()) return

    try {
      setPasswordSaving(true)

      await axios.patch(
        `${usersApi}/${user.id}`,
        {
          password: passwordData.newPassword,
        },
        {
          headers: getAuthHeaders(),
        }
      )

      toast.success('Пароль успешно обновлён')
      setPasswordModalOpen(false)
      setPasswordData({
        newPassword: '',
        confirmPassword: '',
      })
      setPasswordErrors({})
    } catch (error) {
      const message =
        error.response?.data?.message || 'Ошибка при смене пароля'
      toast.error(message)
    } finally {
      setPasswordSaving(false)
    }
  }

  const handleDeleteAccount = async () => {
    if (!user?.id) {
      toast.error('Пользователь не найден')
      return
    }

    try {
      setDeleting(true)

      await axios.delete(`${usersApi}/${user.id}`, {
        headers: getAuthHeaders(),
      })

      toast.success('Аккаунт удалён')
      await dispatch(logoutUser())
      navigate('/register')
    } catch (error) {
      const message =
        error.response?.data?.message || 'Ошибка при удалении аккаунта'
      toast.error(message)
    } finally {
      setDeleting(false)
      setDeleteModalOpen(false)
    }
  }

  if (!isAuth) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className={styles.profilePage}>
      <section className={styles.headerSection}>
        <div>
          <span className={styles.badge}>Profile</span>
          <h1>Профиль</h1>
          <p>
            Управляйте личными данными и настройками приложения.
          </p>
        </div>

        <button
          className={styles.saveBtn}
          onClick={handleSave}
          disabled={saving}
          type="button"
        >
          {saving ? 'Сохранение...' : 'Сохранить изменения'}
        </button>
      </section>

      <section className={styles.contentGrid}>
        <div className={styles.leftColumn}>
          <div className={styles.profileCard}>
            <div className={styles.avatarBlock}>
              <div className={styles.avatar}>
                {formData.fullName?.charAt(0) || 'U'}
              </div>

              <div>
                <h2>{formData.fullName || 'Пользователь'}</h2>
                <p>Пользователь MyFinance</p>
              </div>
            </div>

            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <span>Email</span>
                <b>{formData.email || '—'}</b>
              </div>

              <div className={styles.infoItem}>
                <span>Телефон</span>
                <b>{formData.phone || '—'}</b>
              </div>

              <div className={styles.infoItem}>
                <span>Валюта</span>
                <b>{formData.currency}</b>
              </div>
            </div>
          </div>

          <div className={styles.statsCard}>
            <span className={styles.blockBadge}>Обзор</span>
            <h2>Аккаунт</h2>

            <div className={styles.statsList}>
              <div className={styles.statItem}>
                <p>Дата регистрации</p>
                <b>
                  {user?.createdAt
                    ? user.createdAt.slice(0, 10)
                    : '—'}
                </b>
              </div>

              <div className={styles.statItem}>
                <p>Email</p>
                <b>{user?.email}</b>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.rightColumn}>
          <div className={styles.formCard}>
            <span className={styles.blockBadge}>Настройки</span>
            <h2>Личная информация</h2>

            <form
              className={styles.form}
              onSubmit={(e) => e.preventDefault()}
            >
              <div className={styles.field}>
                <label>Имя</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.field}>
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.field}>
                <label>Телефон</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.field}>
                <label>Цель на месяц</label>
                <input
                  type="number"
                  name="monthlyGoal"
                  value={formData.monthlyGoal}
                  onChange={handleChange}
                />
              </div>
            </form>
          </div>

          <div className={styles.securityCard}>
            <span className={styles.blockBadge}>Безопасность</span>
            <h2>Управление аккаунтом</h2>

            <div className={styles.securityActions}>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => setPasswordModalOpen(true)}
              >
                Сменить пароль
              </button>

              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={handleLogout}
              >
                Выйти
              </button>

              <button
                type="button"
                className={styles.deleteBtn}
                onClick={() => setDeleteModalOpen(true)}
              >
                Удалить аккаунт
              </button>
            </div>
          </div>
        </div>
      </section>

      {passwordModalOpen && (
        <div
          className={styles.passwordOverlay}
          onClick={() => setPasswordModalOpen(false)}
        >
          <div
            className={styles.passwordModal}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.passwordTop}>
              <h2>Сменить пароль</h2>
              <button
                type="button"
                className={styles.passwordCloseBtn}
                onClick={() => setPasswordModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form className={styles.passwordForm} onSubmit={handleSavePassword}>
              <div className={styles.field}>
                <label>Новый пароль</label>
                <input
                  type="password"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                />
                {passwordErrors.newPassword && (
                  <span className={styles.passwordError}>
                    {passwordErrors.newPassword}
                  </span>
                )}
              </div>

              <div className={styles.field}>
                <label>Подтвердите пароль</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                />
                {passwordErrors.confirmPassword && (
                  <span className={styles.passwordError}>
                    {passwordErrors.confirmPassword}
                  </span>
                )}
              </div>

              <div className={styles.passwordActions}>
                <button
                  type="button"
                  className={styles.passwordCancelBtn}
                  onClick={() => setPasswordModalOpen(false)}
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className={styles.passwordSaveBtn}
                  disabled={passwordSaving}
                >
                  {passwordSaving ? 'Сохранение...' : 'Сохранить пароль'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <DeleteModal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteAccount}
        title={deleting ? 'Удаление...' : 'Удалить аккаунт'}
      />
    </div>
  )
}

export default ProfilePage
