import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

export default function PublicLayout() {
  return (
    <div className="page-shell">
      <Navbar />
      <main className="main-flex">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
