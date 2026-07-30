/**
 * Formats a number to Indian Rupees format.
 * E.g., 5999 -> ₹5,999
 */
export const formatCurrency = (amount: number): string => {
  return '₹' + amount.toLocaleString('en-IN');
};

/**
 * Returns formatted date string.
 * E.g., '20 Jul 2026'
 */
export const formatDate = (date: Date = new Date()): string => {
  const options: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  };
  return date.toLocaleDateString('en-IN', options);
};

/**
 * Returns formatted time string.
 * E.g., '11:30 AM'
 */
export const formatTime = (date: Date = new Date()): string => {
  const options: Intl.DateTimeFormatOptions = {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  };
  return date.toLocaleTimeString('en-IN', options);
};
