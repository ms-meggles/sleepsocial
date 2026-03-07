export const sleepScoreHistory = [
  { date: "Feb 21", score: 72 },
  { date: "Feb 22", score: 78 },
  { date: "Feb 23", score: 65 },
  { date: "Feb 24", score: 82 },
  { date: "Feb 25", score: 88 },
  { date: "Feb 26", score: 75 },
  { date: "Feb 27", score: 80 },
  { date: "Feb 28", score: 85 },
  { date: "Mar 1", score: 90 },
  { date: "Mar 2", score: 77 },
  { date: "Mar 3", score: 83 },
  { date: "Mar 4", score: 70 },
  { date: "Mar 5", score: 92 },
  { date: "Mar 6", score: 85 },
  { date: "Mar 7", score: 82 },
];

export const sleepDurationHistory = [
  { date: "Feb 21", hours: 6.5 },
  { date: "Feb 22", hours: 7.2 },
  { date: "Feb 23", hours: 5.8 },
  { date: "Feb 24", hours: 7.8 },
  { date: "Feb 25", hours: 8.1 },
  { date: "Feb 26", hours: 6.9 },
  { date: "Feb 27", hours: 7.5 },
  { date: "Feb 28", hours: 7.9 },
  { date: "Mar 1", hours: 8.3 },
  { date: "Mar 2", hours: 7.0 },
  { date: "Mar 3", hours: 7.6 },
  { date: "Mar 4", hours: 6.2 },
  { date: "Mar 5", hours: 8.2 },
  { date: "Mar 6", hours: 7.5 },
  { date: "Mar 7", hours: 7.3 },
];

export const bedtimeHistory = [
  { date: "Feb 21", bedtime: 23.5, wakeTime: 6.0 },
  { date: "Feb 22", bedtime: 22.75, wakeTime: 6.0 },
  { date: "Feb 23", bedtime: 0.5, wakeTime: 6.3 },
  { date: "Feb 24", bedtime: 22.5, wakeTime: 6.3 },
  { date: "Feb 25", bedtime: 22.25, wakeTime: 6.3 },
  { date: "Feb 26", bedtime: 23.0, wakeTime: 6.0 },
  { date: "Feb 27", bedtime: 22.75, wakeTime: 6.25 },
  { date: "Feb 28", bedtime: 22.5, wakeTime: 6.4 },
  { date: "Mar 1", bedtime: 22.0, wakeTime: 6.3 },
  { date: "Mar 2", bedtime: 23.25, wakeTime: 6.25 },
  { date: "Mar 3", bedtime: 22.5, wakeTime: 6.1 },
  { date: "Mar 4", bedtime: 0.25, wakeTime: 6.5 },
  { date: "Mar 5", bedtime: 22.25, wakeTime: 6.5 },
  { date: "Mar 6", bedtime: 23.0, wakeTime: 6.5 },
  { date: "Mar 7", bedtime: 22.75, wakeTime: 6.0 },
];

export const sleepStages = [
  { date: "Feb 21", deep: 1.2, rem: 1.5, light: 2.8, awake: 0.5 },
  { date: "Feb 22", deep: 1.5, rem: 1.8, light: 3.0, awake: 0.4 },
  { date: "Feb 23", deep: 0.8, rem: 1.2, light: 2.5, awake: 0.8 },
  { date: "Feb 24", deep: 1.7, rem: 2.0, light: 3.2, awake: 0.3 },
  { date: "Feb 25", deep: 1.9, rem: 2.1, light: 3.3, awake: 0.3 },
  { date: "Feb 26", deep: 1.3, rem: 1.6, light: 2.9, awake: 0.6 },
  { date: "Feb 27", deep: 1.5, rem: 1.7, light: 3.1, awake: 0.4 },
  { date: "Feb 28", deep: 1.6, rem: 1.9, light: 3.2, awake: 0.3 },
  { date: "Mar 1", deep: 1.8, rem: 2.0, light: 3.4, awake: 0.2 },
  { date: "Mar 2", deep: 1.4, rem: 1.6, light: 2.9, awake: 0.5 },
  { date: "Mar 3", deep: 1.6, rem: 1.8, light: 3.1, awake: 0.4 },
  { date: "Mar 4", deep: 0.9, rem: 1.3, light: 2.6, awake: 0.7 },
  { date: "Mar 5", deep: 1.8, rem: 2.1, light: 3.3, awake: 0.2 },
  { date: "Mar 6", deep: 1.5, rem: 1.9, light: 3.0, awake: 0.4 },
  { date: "Mar 7", deep: 1.4, rem: 1.7, light: 3.0, awake: 0.5 },
];

export const formatTime = (decimal: number): string => {
  const hours = Math.floor(decimal);
  const minutes = Math.round((decimal - hours) * 60);
  const period = hours >= 12 && hours < 24 ? "PM" : "AM";
  const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
  return `${displayHours}:${minutes.toString().padStart(2, "0")} ${period}`;
};
