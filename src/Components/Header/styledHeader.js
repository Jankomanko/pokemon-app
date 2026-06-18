import styled from "styled-components";

export const StyledHeader = styled.header`
  background: #0a0f1e;
  color: #e2e8f0;
  padding: 20px;
  height: 60px;
  width: 100%;
  position: sticky;
  top: 0;
  z-index: 1000;
  display: flex;
  align-items: center;

  h1 {
    margin: 0 auto;
    font-size: 20px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #e2e8f0;
    @media (max-width: 468px) {
      font-size: 16px;
    }
  }

  .hamburger-button {
    background: none;
    border: none;
    color: #e2e8f0;
    font-size: 20px;
    cursor: pointer;
    display: none;
  }
  @media (max-width: 768px) {
    .hamburger-button {
      display: block;
    }
  }
`;
