import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ProjectBuilder from './components/ProjectBuilder';
import SmartAnalyzer from './components/SmartAnalyzer';
import Settings from './components/Settings';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.NEW_PROJECT:
        return <ProjectBuilder />;
      case AppView.SMART_ANALYZER:
        return <SmartAnalyzer />;
      case AppView.SETTINGS:
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentView={currentView} setView={setCurrentView}>
      {renderView()}
    </Layout>
  );
};

export default App;
