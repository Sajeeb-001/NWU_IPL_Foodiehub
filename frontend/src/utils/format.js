export const money = (value) => {
  const num = Number(value);
  if (Number.isNaN(num)) return "৳0";
  return `৳${num.toFixed(0)}`;
};


