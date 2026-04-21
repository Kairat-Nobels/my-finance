import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import styles from './loginPage.module.css'
import { loginUser } from '../../redux/slices/authSlice'

function LoginPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const { loading, isAuth } = useSelector((state) => state.authReducer)

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isAuth) {
      navigate('/dashboard')
    }
  }, [isAuth, navigate])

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

    if (!formData.email.trim()) {
      newErrors.email = 'Введите email'
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Введите пароль'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    const resultAction = await dispatch(
      loginUser({
        email: formData.email,
        password: formData.password,
      })
    )

    if (loginUser.fulfilled.match(resultAction)) {
      navigate('/dashboard')
    }
  }

  return (
    <div className={styles.loginPage}>
      <div className={styles.card}>
        <div className={styles.top}>
          <span className={styles.badge}>MyFinance</span>
          <h1>Вход в аккаунт</h1>
          <p>
            Войдите, чтобы управлять своими доходами, расходами,
            бюджетами и финансовыми целями.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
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

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={loading}
          >
            {loading ? 'Вход...' : 'Войти'}
          </button>
        </form>

        <div className={styles.bottom}>
          <p>
            Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
