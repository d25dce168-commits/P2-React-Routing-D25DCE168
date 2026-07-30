function Header({ name, themeColor }) {
  return (
    <header style={{ backgroundColor: themeColor }}>
      <h1>{name}'s Portfolio</h1>
      <p>Computer Engineering Student</p>
    </header>
  );
}

export default Header;