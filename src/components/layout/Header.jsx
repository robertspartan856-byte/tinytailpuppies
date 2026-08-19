function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="/" className="brand">
          <span className="brand-mark">TT</span>

          <span className="brand-text">
            <strong>TinyTail</strong>
            <small>PUPPIES</small>
          </span>
        </a>

        <nav className="main-nav">
          <a href="/">Home</a>
          <a href="/puppies">Available Puppies</a>
          <a href="/about">About Us</a>
          <a href="/program">Our Program</a>
          <a href="/adoption">Adoption Process</a>
          <a href="/faq">FAQ</a>

          <a href="/application" className="nav-cta">
            Apply for a Puppy
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
