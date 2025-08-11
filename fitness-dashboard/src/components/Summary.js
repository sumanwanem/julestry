import React from 'react';
import { SummaryWrapper } from '../styles/Summary.styled';

const Summary = ({ data }) => {
  return (
    <SummaryWrapper>
      <h2>Summary</h2>
      <p>Calories Burned: {data.caloriesBurned}</p>
      <p>Workouts: {data.workouts}</p>
      <p>Weight: {data.weight} lbs</p>
    </SummaryWrapper>
  );
};

export default Summary;
