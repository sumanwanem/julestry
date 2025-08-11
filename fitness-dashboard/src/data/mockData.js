export const mockData = {
  user: {
    name: 'John Doe',
    goal: 'Lose 10 pounds',
  },
  summary: {
    caloriesBurned: 1200,
    workouts: 3,
    weight: 180,
  },
  workouts: [
    { id: 1, date: '2023-10-26', type: 'Running', duration: 30, calories: 300 },
    { id: 2, date: '2023-10-24', type: 'Weightlifting', duration: 60, calories: 400 },
    { id: 3, date: '2023-10-22', type: 'Yoga', duration: 45, calories: 150 },
  ],
  nutrition: {
    labels: ['Protein', 'Carbs', 'Fat'],
    datasets: [
      {
        data: [40, 35, 25],
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
      },
    ],
  },
  progress: {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Weight (lbs)',
        data: [185, 183, 182, 180],
        borderColor: '#36A2EB',
        fill: false,
      },
    ],
  },
};
