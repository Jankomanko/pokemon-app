import styled from "styled-components";

export const StyledStatBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  width: 100%;

  .stat-label {
    width: 35px;
    font-size: 10px;
    font-weight: 700;
    color: #1e293b;
    text-transform: uppercase;
  }

  .stat-value {
    width: 28px;
    font-size: 10px;
    font-weight: 700;
    color: #1e293b;
    text-align: right;
  }

  .stat-bar {
    flex: 1;
    height: 6px;
    background: #1e293b;
    border-radius: 3px;
    overflow: hidden;
  }

  .stat-bar-fill {
    height: 100%;
    border-radius: 3px;
    background: #3b82f6;
  }
`;
