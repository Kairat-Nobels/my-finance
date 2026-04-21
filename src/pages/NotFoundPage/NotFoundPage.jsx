import { Link } from 'react-router-dom'
import styles from './notFoundPage.module.css'

function NotFoundPage() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.code}>404</h1>

        <h2>Страница не найдена</h2>

        <p>
          Такой страницы не существует или ссылка устарела.
          Проверьте адрес или вернитесь на главную.
        </p>

        <Link to="/" className={styles.btn}>
          Вернуться на главную
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage
