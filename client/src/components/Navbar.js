import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { Navbar, Container, Button } from 'react-bootstrap';

const AppNavbar = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <Navbar
      expand="lg"
      variant={darkMode ? 'dark' : 'light'}
      className={`shadow-sm py-3 ${darkMode ? 'bg-dark' : ''}`}
      style={{
        background: darkMode
          ? '#1c1c1c'
          : 'linear-gradient(90deg, #00c6ff 0%, #0072ff 100%)',
      }}
    >
      <Container className="d-flex justify-content-between align-items-center">
        <Navbar.Brand
          href="/"
          className="fw-bold fs-4"
          style={{
            color: darkMode ? '#17a2b8' : '#fff',
          }}
        >
          🔐 GCDA Dashboard
        </Navbar.Brand>

        <Button
          onClick={toggleTheme}
          variant={darkMode ? 'outline-info' : 'light'}
          className="rounded-pill px-3 fw-semibold"
        >
          {darkMode ? '☀ Light Mode' : '🌙 Dark Mode'}
        </Button>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
