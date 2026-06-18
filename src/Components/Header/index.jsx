import { StyledHeader } from "./styledHeader.js";

function Header({ onMenuClick }) {
  return (
    <StyledHeader className="app-header">
      <button className="hamburger-button" onClick={onMenuClick}>
        ☰
      </button>
      <h1>Pokemon Explorer App</h1>
    </StyledHeader>
  );
}

export default Header;
