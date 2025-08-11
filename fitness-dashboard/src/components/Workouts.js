import React from 'react';
import { WorkoutsWrapper } from '../styles/Workouts.styled';

const Workouts = ({ data }) => {
  return (
    <WorkoutsWrapper>
      <h2>Recent Workouts</h2>
      <ul>
        {data.map((workout) => (
          <li key={workout.id}>
            {workout.date} - {workout.type} - {workout.duration} mins - {workout.calories} calories
          </li>
        ))}
      </ul>
    </WorkoutsWrapper>
  );
};

export default Workouts;
