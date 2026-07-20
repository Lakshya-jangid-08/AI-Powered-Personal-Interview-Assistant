export const getRatingChange = (score: number) => {
  if (score >= 95) return 30;
  if (score >= 90) return 25;
  if (score >= 85) return 20;
  if (score >= 80) return 15;
  if (score >= 70) return 10;
  if (score >= 60) return 5;
  if (score >= 50) return 0;
  if (score >= 40) return -5;
  return -10;
};