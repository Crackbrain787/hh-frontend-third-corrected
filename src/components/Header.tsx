import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <header style={{ 
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '60px',
      backgroundColor: '#FFFFFF',
      borderBottom: '1px solid rgba(15, 15, 16, 0.1)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 20px',
      zIndex: 1000,
      gap: '40px',
    }}>
      
      <NavLink to="/vacancies" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '30px',
          height: '30px',
          borderRadius: '50%',
          backgroundColor: '#d32222',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '12px',
          fontWeight: 600,
        }}>
          hh
        </div>
        <span style={{
          fontFamily: '"Open Sans", sans-serif',
          fontWeight: 600,
          fontSize: '16px',
          color: '#0F0F10',
        }}>
          .FrontEnd
        </span>
      </NavLink>

      <div style={{ 
        display: 'flex', 
        alignItems: 'center',
        gap: '24px',
        margin: '0 auto',
      }}>
        <NavLink to="/vacancies" style={{ textDecoration: 'none' }}>
          {({ isActive }) => (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: isActive ? '#4263EB' : '#0F0F10',
              fontWeight: isActive ? 600 : 400,
              fontFamily: '"Open Sans", sans-serif',
              fontSize: '14px',
            }}>
              <span>Вакансии FE</span>
              {isActive && (
                <div style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: '#4263EB'
                }} />
              )}
            </div>
          )}
        </NavLink>

        <NavLink to="/about" style={{ textDecoration: 'none' }}>
          {({ isActive }) => (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              opacity: isActive ? 1 : 0.5,
              color: isActive ? '#4263EB' : 'rgba(15, 15, 16, 0.5)',
              fontFamily: '"Open Sans", sans-serif',
              fontSize: '14px',
            }}>
              <img 
                src="./user-circle.png" 
                alt="User" 
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '4px',
                  objectFit: 'cover',
                }}
              />
              <span>Обо мне</span>
            </div>
          )}
        </NavLink>
      </div>

      <div style={{ width: '140px' }} />
    </header>
  );
};

export default Header;