export const formatPriceInr = (amount) => {
  if (amount === 0) {
    return 'Free'
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
