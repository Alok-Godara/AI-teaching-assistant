import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import GenerateNotes from '@/components/GenerateNotes';
import GenerateQuiz from '@/components/GenerateQuiz';
import Profile from '@/components/Profile';

const App = () => {
  const [activeTab, setActiveTab] = useState('notes');

  const renderContent = () => {
    switch (activeTab) {
      case 'notes':
        return <GenerateNotes />;
      case 'quiz':
        return <GenerateQuiz />;
      case 'profile':
        return <Profile />;
      default:
        return <GenerateNotes />;
    }
  };

  return (
    <div className="flex h-screen bg-background-secondary">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;