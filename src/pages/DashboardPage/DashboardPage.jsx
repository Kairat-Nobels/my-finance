import { useEffect, useMemo } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'
import styles from './dashboardPage.module.css'
import { getTransactions } from '../../redux/slices/transactionsSlice'
import { getBudgets } from '../../redux/slices/budgetsSlice'
import { getGoals } from '../../redux/slices/goalsSlice'
import { formatMoney } from '../../utils/helper'

function DashboardPage() {
  const dispatch = useDispatch()

  const { isAuth } = useSelector((state) => state.authReducer)
  const {
    transactions,
    loading: transactionsLoading,
  } = useSelector((state) => state.transactionsReducer)
  const { budgets, loading: budgetsLoading } = useSelector(
    (state) => state.budgetsReducer
  )
  const { goals, loading: goalsLoading } = useSelector(
    (state) => state.goalsReducer
  )

  useEffect(() => {
    window.scrollTo(0, 0)

    if (isAuth) {
      dispatch(getTransactions())
      dispatch(getBudgets())
      dispatch(getGoals())
    }
  }, [dispatch, isAuth])

  const formatDate = (value) => {
    if (!value) return '—'

    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return value

    return date.toLocaleDateString()
  }

  const incomeTransactions = useMemo(
    () => transactions.filter((item) => item.type === 'income'),
    [transactions]
  )

  const expenseTransactions = useMemo(
    () => transactions.filter((item) => item.type === 'expense'),
    [transactions]
  )

  const totalIncome = useMemo(
    () =>
      incomeTransactions.reduce(
        (sum, item) => sum + Number(item.amount || 0),
        0
      ),
    [incomeTransactions]
  )

  const totalExpense = useMemo(
    () =>
      expenseTransactions.reduce(
        (sum, item) => sum + Number(item.amount || 0),
        0
      ),
    [expenseTransactions]
  )

  const totalBalance = totalIncome - totalExpense

  const totalSavings = useMemo(
    () =>
      goals.reduce((sum, item) => sum + Number(item.currentAmount || 0), 0),
    [goals]
  )

  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5)
  }, [transactions])

  const expenseByCategory = useMemo(() => {
    const grouped = expenseTransactions.reduce((acc, item) => {
      const key = item.category || 'Без категории'
      const amount = Number(item.amount || 0)

      if (!acc[key]) {
        acc[key] = 0
      }

      acc[key] += amount
      return acc
    }, {})

    const palette = [
      '#10b981',
      '#3b82f6',
      '#f59e0b',
      '#ef4444',
      '#8b5cf6',
      '#14b8a6',
      '#f97316',
      '#6366f1',
    ]

    return Object.entries(grouped).map(([name, value], index) => ({
      name,
      value,
      color: palette[index % palette.length],
    }))
  }, [expenseTransactions])

  const goalsChartData = useMemo(() => {
    return goals.slice(0, 6).map((item) => {
      const currentAmount = Number(item.currentAmount || 0)
      const targetAmount = Number(item.targetAmount || 0)
      const progress =
        targetAmount > 0
          ? Math.min(100, Math.round((currentAmount / targetAmount) * 100))
          : 0

      return {
        name: item.title,
        progress,
      }
    })
  }, [goals])

  const loading = transactionsLoading || budgetsLoading || goalsLoading

  if (!isAuth) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className={styles.dashboardPage}>
      <section className={styles.headerSection}>
        <div>
          <span className={styles.badge}>Dashboard</span>
          <h1>Финансовая панель</h1>
          <p>
            Смотрите баланс, последние операции, бюджеты и прогресс
            по целям в одном месте.
          </p>
        </div>

        <div className={styles.headerButtons}>
          <Link to="/transactions" className={styles.primaryBtn}>
            Все транзакции
          </Link>
          <Link to="/goals" className={styles.secondaryBtn}>
            Мои цели
          </Link>
        </div>
      </section>

      <section className={styles.summarySection}>
        <div className={styles.summaryGrid}>
          <div className={`${styles.summaryCard} ${styles.balance}`}>
            <span>Общий баланс</span>
            <h3
              className={
                totalBalance >= 0
                  ? styles.positiveBalance
                  : styles.negativeBalance
              }
            >
              {formatMoney(totalBalance)}
            </h3>
            <p>Текущий доступный остаток</p>
          </div>

          <div className={`${styles.summaryCard} ${styles.income}`}>
            <span>Доходы</span>
            <h3>{formatMoney(totalIncome)}</h3>
            <p>Все поступления пользователя</p>
          </div>

          <div className={`${styles.summaryCard} ${styles.expense}`}>
            <span>Расходы</span>
            <h3>{formatMoney(totalExpense)}</h3>
            <p>Все траты пользователя</p>
          </div>

          <div className={`${styles.summaryCard} ${styles.saving}`}>
            <span>Накопления</span>
            <h3>{formatMoney(totalSavings)}</h3>
            <p>Сумма, собранная по целям</p>
          </div>
        </div>
      </section>

      <section className={styles.chartsSection}>
        <div className={styles.chartCard}>
          <div className={styles.chartTop}>
            <span className={styles.blockBadge}>Аналитика</span>
            <h2>Расходы по категориям</h2>
          </div>

          {loading ? (
            <p className={styles.emptyText}>Загрузка...</p>
          ) : expenseByCategory.length > 0 ? (
            <div className={styles.chartWrapper}>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={expenseByCategory}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={3}
                  >
                    {expenseByCategory.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => formatMoney(value)}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className={styles.chartLegend}>
                {expenseByCategory.map((item) => (
                  <div key={item.name} className={styles.legendItem}>
                    <div
                      className={styles.legendDot}
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span>{item.name}</span>
                    <b>{formatMoney(item.value)}</b>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className={styles.emptyText}>Пока нет расходов для графика</p>
          )}
        </div>

        <div className={styles.chartCard}>
          <div className={styles.chartTop}>
            <span className={styles.blockBadge}>Прогресс</span>
            <h2>Цели накоплений</h2>
          </div>

          {loading ? (
            <p className={styles.emptyText}>Загрузка...</p>
          ) : goalsChartData.length > 0 ? (
            <div className={styles.barChartWrapper}>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={goalsChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" hide />
                  <YAxis domain={[0, 100]} />
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Bar dataKey="progress" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>

              <div className={styles.goalProgressList}>
                {goalsChartData.map((item) => (
                  <div key={item.name} className={styles.goalProgressItem}>
                    <span>{item.name}</span>
                    <b>{item.progress}%</b>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className={styles.emptyText}>Пока нет целей для графика</p>
          )}
        </div>
      </section>

      <section className={styles.contentGrid}>
        <div className={styles.leftColumn}>
          <div className={styles.block}>
            <div className={styles.blockTop}>
              <div>
                <span className={styles.blockBadge}>История</span>
                <h2>Последние транзакции</h2>
              </div>

              <Link to="/transactions" className={styles.blockLink}>
                Смотреть все
              </Link>
            </div>

            {loading ? (
              <p className={styles.emptyText}>Загрузка...</p>
            ) : recentTransactions.length > 0 ? (
              <div className={styles.transactionsList}>
                {recentTransactions.map((item) => (
                  <div
                    key={item.id}
                    className={styles.transactionItem}
                  >
                    <div className={styles.transactionInfo}>
                      <h3>{item.title}</h3>
                      <p>
                        {item.category || 'Без категории'} • {formatDate(item.date)}
                      </p>
                    </div>

                    <div
                      className={
                        item.type === 'income'
                          ? styles.amountIncome
                          : styles.amountExpense
                      }
                    >
                      {item.type === 'income' ? '+' : '-'}
                      {formatMoney(item.amount)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className={styles.emptyText}>
                Пока нет транзакций
              </p>
            )}
          </div>

          <div className={styles.block}>
            <div className={styles.blockTop}>
              <div>
                <span className={styles.blockBadge}>Планирование</span>
                <h2>Месячные бюджеты</h2>
              </div>

              <Link to="/budgets" className={styles.blockLink}>
                Открыть
              </Link>
            </div>

            {loading ? (
              <p className={styles.emptyText}>Загрузка...</p>
            ) : budgets.length > 0 ? (
              <div className={styles.progressList}>
                {budgets.slice(0, 4).map((item) => {
                  const progress =
                    item.limit > 0
                      ? Math.min(
                        100,
                        Math.round(
                          (Number(item.spent || 0) /
                            Number(item.limit || 1)) *
                          100
                        )
                      )
                      : 0

                  return (
                    <div
                      key={item.id}
                      className={styles.progressCard}
                    >
                      <div className={styles.progressHeader}>
                        <div>
                          <h3>{item.category}</h3>
                          <p>
                            {formatMoney(item.spent)} из {formatMoney(item.limit)}
                          </p>
                        </div>
                        <span>{progress}%</span>
                      </div>

                      <div className={styles.progressBar}>
                        <div
                          className={styles.progressFill}
                          style={{
                            width: `${progress}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <p className={styles.emptyText}>
                Пока нет бюджетов
              </p>
            )}
          </div>
        </div>

        <div className={styles.rightColumn}>
          <div className={styles.sideCard}>
            <span className={styles.blockBadge}>Цели</span>
            <h2>Накопления</h2>

            {loading ? (
              <p className={styles.emptyText}>Загрузка...</p>
            ) : goals.length > 0 ? (
              <div className={styles.goalList}>
                {goals.slice(0, 4).map((item) => {
                  const progress =
                    item.targetAmount > 0
                      ? Math.min(
                        100,
                        Math.round(
                          (Number(item.currentAmount || 0) /
                            Number(item.targetAmount || 1)) *
                          100
                        )
                      )
                      : 0

                  return (
                    <div key={item.id} className={styles.goalCard}>
                      <div className={styles.goalTop}>
                        <h3>{item.title}</h3>
                        <span>{progress}%</span>
                      </div>

                      <p>
                        {formatMoney(item.currentAmount)} из {formatMoney(item.targetAmount)}
                      </p>

                      <div className={styles.progressBar}>
                        <div
                          className={styles.progressFill}
                          style={{
                            width: `${progress}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <p className={styles.emptyText}>Пока нет целей</p>
            )}
          </div>

          <div className={styles.sideCard}>
            <span className={styles.blockBadge}>Аналитика</span>
            <h2>Краткий обзор</h2>

            <div className={styles.analyticsList}>
              <div className={styles.analyticsItem}>
                <p>Всего транзакций</p>
                <b>{transactions.length}</b>
              </div>

              <div className={styles.analyticsItem}>
                <p>Категорий бюджета</p>
                <b>{budgets.length}</b>
              </div>

              <div className={styles.analyticsItem}>
                <p>Активных целей</p>
                <b>{goals.length}</b>
              </div>

              <div className={styles.analyticsItem}>
                <p>Баланс пользователя</p>
                <b>{formatMoney(totalBalance)}</b>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default DashboardPage
