import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { store } from './state/redux/store.js';
import { Provider } from 'react-redux';  // Changed from default to named import

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <Provider store={store}>
      <App />
    </Provider>

  </StrictMode>
);