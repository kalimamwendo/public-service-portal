import { Outlet } from 'react-router-dom';
import OrgShell from '../components/org/OrgShell.jsx';

export default function OrgLayout() {
  return (
    <OrgShell>
      <Outlet />
    </OrgShell>
  );
}
