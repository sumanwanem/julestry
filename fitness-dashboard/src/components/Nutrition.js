import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { ChartWrapper } from '../styles/Charts.styled';

ChartJS.register(ArcElement, Tooltip, Legend);

const Nutrition = ({ data }) => {
  return (
    <ChartWrapper>
      <h2>Nutrition</h2>
      <Pie data={data} />
    </ChartWrapper>
  );
};

export default Nutrition;
