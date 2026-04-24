import { useTheme } from '../context/theme';
import './ThemeBtn.css';

const ThemeBtn = () => {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <label className="theme-switch">
      <input type="checkbox" checked={darkMode} onChange={toggleTheme} />
      <span className="slider"></span>
      <span className="label-text">Toggle Theme</span>
    </label>
  );
};

export default ThemeBtn;
