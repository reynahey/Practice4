import './Layout.css';

const Layout = ({ Link, Outlet }) => {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/price-checker">Price Checker</Link>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;