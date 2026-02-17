import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { StartupErrorBoundary } from './components/feedback/StartupErrorBoundary';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <StartupErrorBoundary>
    <App />
  </StartupErrorBoundary>
);
