import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { AppProvider } from './context/AppContext.jsx';
import { OrgProvider } from './context/OrgContext.jsx';
import AppRoutes from './routes/AppRoutes.jsx';
import Toast from './components/common/Toast.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <OrgProvider>
            <AppRoutes />
            <Toast />
          </OrgProvider>
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
