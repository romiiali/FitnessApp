// Omar's water entries. Each entry is one tap on +250 or +500 (amountMl).
// Past days reach roughly 2.5-3 L, today is only partly done.

module.exports = (daysAgo) => {
  const logs = [];
  for (let day = 6; day >= 1; day -= 1) {
    const amounts = day % 2 === 0 ? [500, 500, 500, 500, 500, 250] : [500, 500, 500, 250, 250, 500, 250];
    amounts.forEach((amountMl) => logs.push({ userId: 1, date: daysAgo(day), amountMl }));
  }
  [500, 250, 500].forEach((amountMl) => logs.push({ userId: 1, date: daysAgo(0), amountMl }));

  return logs.map((item, index) => ({ id: index + 1, ...item }));
};