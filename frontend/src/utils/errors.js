export function getErrorMessage(err) {
  if (err.response?.data?.message) return err.response.data.message;
  if (err.message === 'Network Error') return 'Unable to reach the server. Please check your connection.';
  return 'Something went wrong. Please try again.';
}

export function getFieldErrors(err) {
  const details = err.response?.data?.details;
  if (!Array.isArray(details)) return {};
  const map = {};
  details.forEach((d) => {
    map[d.field] = d.message;
  });
  return map;
}

export function formatPrice(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}
