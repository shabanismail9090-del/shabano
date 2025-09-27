import React, { useState } from 'react';
import { TestRecord } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import DataEntryForm from './components/DataEntryForm';

const initialRecords: TestRecord[] = [];

type View = 'dashboard' | 'form';

const App: React.FC = () => {
  const [records, setRecords] = useState<TestRecord[]>(initialRecords);
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const addRecord = (record: TestRecord) => {
    setRecords(prevRecords => [...prevRecords, record]);
    setCurrentView('dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="p-4 sm:p-6 lg:p-8">
        {currentView === 'dashboard' ? (
          <Dashboard records={records} />
        ) : (
          <DataEntryForm onSubmit={addRecord} onCancel={() => setCurrentView('dashboard')} />
        )}
      </main>
    </div>
  );
};

export default App;