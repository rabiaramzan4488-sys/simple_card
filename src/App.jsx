import './App.css';
import Card from './components/Card';
import ThemeBtn from './components/ThemeBtn';

function App() {
  return (
    <div className="app-container">
      <div className="theme-toggle">
        <ThemeBtn />
      </div>
      <Card />
    </div>
  );
}

export default App;
