import React from 'react';
import Summary from '../components/Summary';
import Workouts from '../components/Workouts';
import Nutrition from '../components/Nutrition';
import Progress from '../components/Progress';
import { mockData } from '../data/mockData';
import GlobalStyle from '../styles/GlobalStyle';
import { DashboardWrapper, DashboardGrid, Widget } from '../styles/Dashboard.styled';

const DashboardPage = () => {
  return (
    <>
      <GlobalStyle />
      <DashboardWrapper>
        <h1>Fitness Dashboard</h1>
        <DashboardGrid>
          <Widget>
            <Summary data={mockData.summary} />
          </Widget>
          <Widget>
            <Workouts data={mockData.workouts} />
          </Widget>
          <Widget>
            <Nutrition data={mockData.nutrition} />
          </Widget>
          <Widget>
            <Progress data={mockData.progress} />
          </Widget>
        </DashboardGrid>
      </DashboardWrapper>
    </>
  );
};

export default DashboardPage;
