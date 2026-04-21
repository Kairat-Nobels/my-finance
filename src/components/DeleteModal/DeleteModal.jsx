import styles from './deleteModal.module.css'

function DeleteModal({ open, onClose, onConfirm, title }) {
  if (!open) return null

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{title || 'Удалить запись'}</h2>

        <p>Вы уверены, что хотите удалить это?</p>

        <div className={styles.actions}>
          <button
            className={styles.cancelBtn}
            onClick={onClose}
          >
            Отмена
          </button>

          <button
            className={styles.deleteBtn}
            onClick={onConfirm}
          >
            Удалить
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteModal
