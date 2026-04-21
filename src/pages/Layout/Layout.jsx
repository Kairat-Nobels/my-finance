import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styles from './layout.module.css'
import { checkAuth, logoutUser } from '../../redux/slices/authSlice'
import { getCategories } from '../../redux/slices/categoriesSlice'
import { getTransactions } from '../../redux/slices/transactionsSlice'
import { getBudgets } from '../../redux/slices/budgetsSlice'
import { getGoals } from '../../redux/slices/goalsSlice'

function Layout() {
    const [burger, setBurger] = useState(false)

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const { isAuth, user } = useSelector((state) => state.authReducer)

    useEffect(() => {
        const token = localStorage.getItem('token')

        if (token) {
            dispatch(checkAuth())
        }
        dispatch(getCategories())
        dispatch(getTransactions())
        dispatch(getBudgets())
        dispatch(getGoals())
    }, [dispatch])

    useEffect(() => {
        document.body.style.overflow = burger ? 'hidden' : ''

        return () => {
            document.body.style.overflow = ''
        }
    }, [burger])

    const closeMenu = () => setBurger(false)

    const handleLogout = async () => {
        await dispatch(logoutUser())
        closeMenu()
        navigate('/login')
    }

    return (
        <div className={styles.layout}>
            <header className={styles.header}>
                <div className={`${styles.container} ${styles.headerInner}`}>
                    <NavLink to="/" className={styles.logo} onClick={closeMenu}>
                        <div className={styles.logoIcon}>M</div>
                        <div className={styles.logoText}>
                            <h1>MyFinance</h1>
                            <p>Учет личных финансов</p>
                        </div>
                    </NavLink>

                    <nav className={styles.desktopNav}>
                        <NavLink
                            to="/"
                            className={({ isActive }) => (isActive ? styles.active : '')}
                        >
                            Главная
                        </NavLink>

                        {isAuth && (
                            <>
                                <NavLink
                                    to="/dashboard"
                                    className={({ isActive }) => (isActive ? styles.active : '')}
                                >
                                    Дашборд
                                </NavLink>
                                <NavLink
                                    to="/transactions"
                                    className={({ isActive }) => (isActive ? styles.active : '')}
                                >
                                    Транзакции
                                </NavLink>
                                <NavLink
                                    to="/categories"
                                    className={({ isActive }) => (isActive ? styles.active : '')}
                                >
                                    Категории
                                </NavLink>
                                <NavLink
                                    to="/budgets"
                                    className={({ isActive }) => (isActive ? styles.active : '')}
                                >
                                    Бюджеты
                                </NavLink>
                                <NavLink
                                    to="/goals"
                                    className={({ isActive }) => (isActive ? styles.active : '')}
                                >
                                    Цели
                                </NavLink>
                            </>
                        )}
                    </nav>

                    <div className={styles.actions}>
                        {isAuth ? (
                            <>
                                <NavLink
                                    to="/profile"
                                >
                                    <div className={styles.userBox}>
                                        <span className={styles.userName}>
                                            {user?.fullName || 'Пользователь'}
                                        </span>
                                    </div>
                                </NavLink>

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className={styles.logoutBtn}
                                >
                                    Выйти
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink to="/login" className={styles.loginBtn}>
                                    Войти
                                </NavLink>
                                <NavLink to="/register" className={styles.registerBtn}>
                                    Регистрация
                                </NavLink>
                            </>
                        )}

                        <button
                            className={styles.burgerBtn}
                            onClick={() => setBurger(!burger)}
                            aria-label="Открыть меню"
                            type="button"
                        >
                            <span
                                className={
                                    burger ? styles.burgerLineActive : styles.burgerLine
                                }
                            ></span>
                        </button>
                    </div>
                </div>
            </header>

            {burger && (
                <>
                    <div className={styles.overlay} onClick={closeMenu}></div>

                    <div className={styles.mobileMenu}>
                        <div className={styles.mobileTop}>
                            <div className={styles.mobileLogo}>
                                <div className={styles.logoIcon}>M</div>
                                <div className={styles.logoText}>
                                    <h1>MyFinance</h1>
                                    <p>Учет личных финансов</p>
                                </div>
                            </div>
                        </div>

                        <nav className={styles.mobileNav}>
                            <NavLink
                                to="/"
                                onClick={closeMenu}
                                className={({ isActive }) => (isActive ? styles.active : '')}
                            >
                                Главная
                            </NavLink>

                            {isAuth && (
                                <>
                                    <NavLink
                                        to="/dashboard"
                                        onClick={closeMenu}
                                        className={({ isActive }) =>
                                            isActive ? styles.active : ''
                                        }
                                    >
                                        Дашборд
                                    </NavLink>
                                    <NavLink
                                        to="/transactions"
                                        onClick={closeMenu}
                                        className={({ isActive }) =>
                                            isActive ? styles.active : ''
                                        }
                                    >
                                        Транзакции
                                    </NavLink>
                                    <NavLink
                                        to="/categories"
                                        onClick={closeMenu}
                                        className={({ isActive }) =>
                                            isActive ? styles.active : ''
                                        }
                                    >
                                        Категории
                                    </NavLink>
                                    <NavLink
                                        to="/budgets"
                                        onClick={closeMenu}
                                        className={({ isActive }) =>
                                            isActive ? styles.active : ''
                                        }
                                    >
                                        Бюджеты
                                    </NavLink>
                                    <NavLink
                                        to="/goals"
                                        onClick={closeMenu}
                                        className={({ isActive }) =>
                                            isActive ? styles.active : ''
                                        }
                                    >
                                        Цели
                                    </NavLink>
                                    <NavLink
                                        to="/profile"
                                        onClick={closeMenu}
                                        className={({ isActive }) =>
                                            isActive ? styles.active : ''
                                        }
                                    >
                                        Профиль
                                    </NavLink>
                                </>
                            )}
                        </nav>

                        <div className={styles.mobileButtons}>
                            {isAuth ? (
                                <>
                                    <div className={styles.mobileUserBox}>
                                        <span className={styles.userName}>
                                            {user?.fullName || 'Пользователь'}
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className={styles.logoutBtn}
                                    >
                                        Выйти
                                    </button>
                                </>
                            ) : (
                                <>
                                    <NavLink
                                        to="/login"
                                        onClick={closeMenu}
                                        className={styles.loginBtn}
                                    >
                                        Войти
                                    </NavLink>
                                    <NavLink
                                        to="/register"
                                        onClick={closeMenu}
                                        className={styles.registerBtn}
                                    >
                                        Регистрация
                                    </NavLink>
                                </>
                            )}
                        </div>
                    </div>
                </>
            )}

            <main className={styles.main}>
                <div className={styles.container}>
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default Layout
