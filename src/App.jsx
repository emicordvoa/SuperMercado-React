import { BrowserRouter } from 'react-router-dom';
import AppProviders from './providers/AppProviders.jsx';
import AppRouter from './app/router.jsx';

function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </AppProviders>
  );
}

export default App;
