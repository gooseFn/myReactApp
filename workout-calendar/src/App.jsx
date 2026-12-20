import { useState } from 'react';
import WelcomeScreen from './components/Welcome/WelcomeScreen';
import Calendar from './components/Calendar/Calendar';

function App() {
  const [screen, setScreen] = useState('welcome');

  if (screen === 'welcome') {
    return <WelcomeScreen onStart={() => setScreen('calendar')} />;
  }

  return <Calendar />;
}

export default App;