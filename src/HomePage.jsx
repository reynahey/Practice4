import React, { useEffect } from 'react';
import './HomePage.css';

const HomePage = () => {
  useEffect(() => {
    document.title = 'Home';
  }, []);

  return (
    <div className="home-page">
      <header className="home-header">
        <h1> Brief explanation of the following concepts:</h1>
        <p className="subtitle"> - Conditional Rendering, <br />- UseEffects, <br />- Routing components (BrowserRouter, Routes, Route, Link)
</p>
      </header>

      <section className="concept-section">
        <h2>Conditional Rendering</h2>
        <p>
          Conditional rendering in React allows you to display different UI elements based on certain conditions.
          For example, you can render a component only if a user is logged in, or show different content based on user roles.
        </p>
    
      </section>

      <section className="concept-section">
        <h2> UseEffects</h2>
        <p>
          UseEffect is a React Hook that allows you to perform side effects in functional components.
          Side effects can include data fetching, subscriptions, manual DOM manipulations, and more.
          It runs after every render by default, but you can control when it runs by providing dependencies.
        </p>
    
      </section>

      <section className="concept-section">
        <h2>Routing Components</h2>
        <p>
          React Router provides routing capabilities for React applications. The main components are:
        </p>
        <ul className="concept-list">
          <li><strong>BrowserRouter:</strong> The router that uses the HTML5 history API to keep the UI in sync with the URL</li>
          <li><strong>Routes:</strong> A container for Route components that renders the first Route that matches the current location</li>
          <li><strong>Route:</strong> Defines a path and the component to render when that path is matched</li>
          <li><strong>Link:</strong> Provides navigation between different parts of the application without causing a full page reload</li>
        </ul>
        <p className="subtitle">
          These components work together to create a single-page application experience where users can navigate
          between different views without the page refreshing.
        </p>
      </section>
    </div>
  );
};

export default HomePage;