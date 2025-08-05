import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectUser, selectIsAuthenticated, logout } from './store/slices/userSlice';
import Button from './components/Button';
import Modal from './components/Modal';
import Counter from './components/Counter';
import LoginForm from './components/forms/LoginForm';
import ContactForm from './components/forms/ContactForm';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const dispatch = useDispatch();

  const handleLogin = () => {
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    setCurrentView('home');
  };

  const renderNavigation = () => (
    <nav className="navigation">
      <div className="nav-brand">
        <h1>React Learning POC</h1>
      </div>
      
      <div className="nav-links">
        <Button
          variant={currentView === 'home' ? 'primary' : 'outline'}
          onClick={() => setCurrentView('home')}
        >
          Home
        </Button>
        
        <Button
          variant={currentView === 'counter' ? 'primary' : 'outline'}
          onClick={() => setCurrentView('counter')}
        >
          Redux Counter
        </Button>
        
        <Button
          variant="outline"
          onClick={() => setShowContactModal(true)}
        >
          Contact Form
        </Button>
      </div>

      <div className="nav-auth">
        {isAuthenticated ? (
          <div className="user-info">
            <img src={user.avatar} alt={user.name} className="user-avatar" />
            <span>Welcome, {user.name}!</span>
            <Button variant="secondary" size="small" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        ) : (
          <Button variant="primary" onClick={() => setShowLoginModal(true)}>
            Login
          </Button>
        )}
      </div>
    </nav>
  );

  const renderHomeView = () => (
    <div className="home-view">
      <div className="hero">
        <h2>Welcome to React Learning POC</h2>
        <p>
          This is a simple React application to help you learn React concepts including:
        </p>
        <ul className="features-list">
          <li>📦 <strong>Component Architecture</strong> - Reusable components like Button, Input, Modal</li>
          <li>🔄 <strong>Redux State Management</strong> - Global state with Redux Toolkit</li>
          <li>📝 <strong>Form Handling</strong> - Forms with Formik and Yup validation</li>
          <li>🎨 <strong>CSS Styling</strong> - Modern CSS with responsive design</li>
          <li>🔥 <strong>Hot Reload</strong> - Development server with live reloading</li>
        </ul>
      </div>

      <div className="demo-sections">
        <div className="demo-card">
          <h3>🔢 Redux Counter</h3>
          <p>Learn Redux state management with a simple counter example.</p>
          <Button onClick={() => setCurrentView('counter')}>
            Try Counter
          </Button>
        </div>

        <div className="demo-card">
          <h3>📝 Forms with Formik</h3>
          <p>Explore form handling with validation using Formik and Yup.</p>
          <Button onClick={() => setShowContactModal(true)}>
            Try Contact Form
          </Button>
        </div>

        <div className="demo-card">
          <h3>🔐 Authentication</h3>
          <p>See how user authentication works with Redux state.</p>
          <Button onClick={() => setShowLoginModal(true)}>
            Try Login
          </Button>
        </div>

        <div className="demo-card">
          <h3>🎨 UI Components</h3>
          <p>Explore reusable components like buttons, inputs, and modals.</p>
          <div className="component-demo">
            <Button variant="primary" size="small">Primary</Button>
            <Button variant="secondary" size="small">Secondary</Button>
            <Button variant="success" size="small">Success</Button>
            <Button variant="danger" size="small">Danger</Button>
          </div>
        </div>
      </div>

      {isAuthenticated && (
        <div className="user-welcome">
          <h3>🎉 You're logged in!</h3>
          <p>Now you can explore all features of this React learning app.</p>
        </div>
      )}
    </div>
  );

  const renderContent = () => {
    switch (currentView) {
      case 'counter':
        return <Counter />;
      case 'home':
      default:
        return renderHomeView();
    }
  };

  return (
    <div className="app">
      {renderNavigation()}
      
      <main className="main-content">
        {renderContent()}
      </main>

      <Modal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        title="Login"
        size="medium"
      >
        <LoginForm onSuccess={handleLogin} />
      </Modal>

      <Modal
        isOpen={showContactModal}
        onClose={() => setShowContactModal(false)}
        title="Contact Us"
        size="large"
      >
        <ContactForm />
      </Modal>

      <footer className="footer">
        <p>Built with React, Redux, Formik • Learning POC</p>
      </footer>
    </div>
  );
}

export default App; 