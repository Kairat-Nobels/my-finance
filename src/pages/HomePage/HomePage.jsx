import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import styles from './homePage.module.css'

function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const features = [
    {
      id: 1,
      title: 'Учет доходов и расходов',
      text: 'Добавляйте все финансовые операции и контролируйте, куда уходят ваши деньги.',
      icon: '💸',
    },
    {
      id: 2,
      title: 'Категории и порядок',
      text: 'Разделяйте траты по категориям: еда, транспорт, аренда, развлечения и другое.',
      icon: '📂',
    },
    {
      id: 3,
      title: 'Бюджеты на месяц',
      text: 'Устанавливайте лимиты и отслеживайте, не выходите ли вы за рамки плана.',
      icon: '📊',
    },
    {
      id: 4,
      title: 'Финансовые цели',
      text: 'Копите на важные покупки и следите за прогрессом по каждой цели.',
      icon: '🎯',
    },
  ]

  const stats = [
    { id: 1, value: '24/7', label: 'Доступ к данным в любое время' },
    { id: 2, value: '100%', label: 'Личный контроль над финансами' },
    { id: 3, value: '5+', label: 'Основных разделов для управления' },
    { id: 4, value: '1', label: 'Простое приложение вместо хаоса в заметках' },
  ]

  const sections = [
    {
      id: 1,
      title: 'Дашборд',
      text: 'Смотрите общий баланс, доходы, расходы и краткую аналитику в одном месте.',
    },
    {
      id: 2,
      title: 'Транзакции',
      text: 'Добавляйте новые операции, редактируйте старые записи и используйте фильтрацию.',
    },
    {
      id: 3,
      title: 'Категории',
      text: 'Создавайте удобную структуру для учета, чтобы анализ расходов был понятнее.',
    },
    {
      id: 4,
      title: 'Бюджеты',
      text: 'Планируйте траты на месяц и контролируйте превышение лимитов.',
    },
    {
      id: 5,
      title: 'Цели',
      text: 'Формируйте накопления и отслеживайте движение к нужной сумме.',
    },
    {
      id: 6,
      title: 'Профиль',
      text: 'Управляйте своими данными и настройками учетной записи.',
    },
  ]

  const benefits = [
    'Понятный интерфейс без лишней перегрузки',
    'Удобное разделение доходов и расходов',
    'Быстрый доступ к основной аналитике',
    'Подходит для ежедневного личного учета',
  ]

  return (
    <div className={styles.homePage}>
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <div className={styles.heroLeft}>
            <span className={styles.badge}>MyFinance</span>

            <h1>
              Контролируйте
              <br />
              личные финансы
              <br />
              в одном месте
            </h1>

            <p>
              MyFinance — это удобное веб-приложение для учета доходов, расходов,
              бюджета и финансовых целей. Вместо заметок, таблиц и хаоса — один
              понятный инструмент.
            </p>

            <div className={styles.heroButtons}>
              <Link to="/dashboard" className={styles.primaryBtn}>
                Перейти в дашборд
              </Link>

              <Link to="/transactions" className={styles.secondaryBtn}>
                Смотреть транзакции
              </Link>
            </div>
          </div>

          <div className={styles.heroRight}>
            <div className={styles.previewCard}>
              <div className={styles.previewTop}>
                <span>Общий баланс</span>
                <strong>34,280 сом</strong>
              </div>

              <div className={styles.previewGrid}>
                <div className={styles.previewItem}>
                  <p>Доходы</p>
                  <b className={styles.income}>12,650 сом</b>
                </div>

                <div className={styles.previewItem}>
                  <p>Расходы</p>
                  <b className={styles.expense}>-$1,180 сом</b>
                </div>

                <div className={styles.previewItem}>
                  <p>Бюджет на месяц</p>
                  <b>25,500 сом</b>
                </div>

                <div className={styles.previewItem}>
                  <p>Накопления</p>
                  <b>45,000 сом</b>
                </div>
              </div>

              <div className={styles.progressBox}>
                <div className={styles.progressTop}>
                  <span>Цель: новый ноутбук</span>
                  <span>45%</span>
                </div>

                <div className={styles.progressBar}>
                  <div className={styles.progressFill}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.statsSection}>
        <div className={styles.statsGrid}>
          {stats.map((item) => (
            <div key={item.id} className={styles.statCard}>
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.featuresSection}>
        <div className={styles.sectionTop}>
          <span className={styles.badge}>Возможности</span>
          <h2>Что умеет MyFinance</h2>
          <p>
            Приложение помогает не просто записывать траты, а видеть полную картину
            ваших личных финансов.
          </p>
        </div>

        <div className={styles.featuresGrid}>
          {features.map((item) => (
            <div key={item.id} className={styles.featureCard}>
              <div className={styles.featureIcon}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.workflowSection}>
        <div className={styles.workflowLeft}>
          <span className={styles.badge}>Структура</span>
          <h2>Основные разделы приложения</h2>
          <p>
            Вся работа с финансами разделена по понятным страницам, чтобы пользователь
            быстро находил нужную информацию и управлял своими данными без лишних шагов.
          </p>

          <ul className={styles.benefitsList}>
            {benefits.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className={styles.workflowRight}>
          {sections.map((item) => (
            <div key={item.id} className={styles.sectionCard}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.ctaBox}>
          <div>
            <span className={styles.badge}>MyFinance</span>
            <h2>Начните вести учет финансов удобнее</h2>
            <p>
              Добавляйте операции, контролируйте бюджет, отслеживайте цели и
              формируйте более понятное отношение к своим деньгам.
            </p>
          </div>

          <div className={styles.ctaButtons}>
            <Link to="/register" className={styles.primaryBtn}>
              Создать аккаунт
            </Link>

            <Link to="/login" className={styles.secondaryBtn}>
              Войти
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
