import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {NotFoundPage} from './components/NotFoundPage.tsx';
import './index.css';

const pathname = typeof window !== 'undefined' ? window.location.pathname || '/' : '/';
const isValidRootRoute = pathname === '/' || pathname === '/index.html';

createRoot(document.getElementById('root')!).render(
  isValidRootRoute ? <App /> : <NotFoundPage requestedPath={pathname} />,
);

