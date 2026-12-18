import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { Toaster } from 'react-hot-toast';
import App from './App';
import { GlobalStyles } from './styles/GlobalStyles';
import { theme } from './styles/theme';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <App />
        <Toaster
          toastOptions={{
            duration: 3000,
            style: {
              padding: '12px 10px',
              boxShadow: '0 1px 10px rgb(0 0 0 / 30%)',
            },
            success: { style: { border: '2px solid #61d345' } },
            error: { style: { border: '2px solid #ff4b4b' } },
          }}
        />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);
