import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import styles from './registerPage.module.css'
import { registerUser } from '../../redux/slices/authSlice'

function RegisterPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { loading } = useSelector((state) => state.authReducer)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [errors, setErrors] = useState({})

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

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Введите имя'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Введите email'
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Введите пароль'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Пароль должен быть не короче 6 символов'
    }

    if (!formData.confirmPassword.trim()) {
      newErrors.confirmPassword = 'Подтвердите пароль'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Пароли не совпадают'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    const newUser = {
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
      avatar: '',
      currency: 'сом',
      monthlyGoal: 0,
      createdAt: new Date().toISOString(),
    }

    const resultAction = await dispatch(registerUser(newUser))

    if (registerUser.fulfilled.match(resultAction)) {
      navigate('/login')
    }
  }

  return (
    <div className={styles.registerPage}>
      <div className={styles.card}>
        <div className={styles.top}>
          <span className={styles.badge}>MyFinance</span>
          <h1>Создание аккаунта</h1>
          <p>
            Зарегистрируйтесь, чтобы вести учет доходов, расходов,
            бюджета и финансовых целей в одном приложении.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="fullName">Имя</label>
            <input
              id="fullName"
              type="text"
              name="fullName"
              placeholder="Введите имя"
              value={formData.fullName}
              onChange={handleChange}
            />
            {errors.fullName && (
              <span className={styles.error}>{errors.fullName}</span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Введите email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && (
              <span className={styles.error}>{errors.email}</span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="password">Пароль</label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="Введите пароль"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && (
              <span className={styles.error}>{errors.password}</span>
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor="confirmPassword">Подтверждение пароля</label>
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              placeholder="Повторите пароль"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && (
              <span className={styles.error}>
                {errors.confirmPassword}
              </span>
            )}
          </div>

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={loading}
          >
            {loading ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>
        </form>

        <div className={styles.bottom}>
          <p>
            Уже есть аккаунт? <Link to="/login">Войти</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
