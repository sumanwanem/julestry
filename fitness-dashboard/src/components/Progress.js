import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { ChartWrapper } from '../styles/Charts.styled';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const Progress = ({ data }) => {
  return (
    <ChartWrapper>
      <h2>Progress</h2>
      <Line data={data} />
    </ChartWrapper>
  );
};

export default Progress;
