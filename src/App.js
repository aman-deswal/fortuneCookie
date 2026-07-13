import { useState } from 'react';
import './App.css';
import welcomeLogo from './Components/fortune_logo.png';
import Sunsign from './Components/sunsign';

function App() {
  const [showSigns, setShowSigns] = useState(false);

  if (showSigns) {
    return <Sunsign />;
  }

  return (
    <main className="welcome-page">
      <section className="welcome-card">
        <img
          src={welcomeLogo}
          className="welcome-logo"
          alt="Fortune Cookie welcome graphic"
        />
        <h1 className="welcome-title">Welcome to Fortune Cookie</h1>
        <p className="welcome-copy">Start your fortune journey by choosing your sign.</p>
        <button
          type="button"
          className="welcome-button"
          onClick={() => setShowSigns(true)}
        >
          Enter
        </button>
      </section>
    </main>
  );
}

export default App;
