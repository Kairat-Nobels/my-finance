export const formatMoney = (value) => {
  return new Intl.NumberFormat('ru-RU').format(Number(value || 0)) + ' сом'
}