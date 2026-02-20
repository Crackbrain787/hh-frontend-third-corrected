import { Outlet } from 'react-router-dom';
import Header from './Header';

const Layout = () => {
  return (
    <>
      <Header />
      <main style={{ marginTop: '60px', backgroundColor: '#F6F6F7', minHeight: 'calc(100vh - 60px)' }}>
        <Outlet />
      </main>
    </>
  );
};

export default Layout;