import styled from "styled-components";

export const StyledCard = styled.div`
  background: #0a0f1e;
  border: 1px solid #1e293b;
  border-radius: 18px;
  overflow: hidden;
  cursor: pointer;

  display: flex;
  flex-direction: column;
  align-items: center;

  &:hover {
    border-color: var(--pokemon-color);
    box-shadow: 0 12px 32px
      color-mix(in srgb, var(--pokemon-color) 30%, transparent);

    transform: translateY(-2px);
  }

  .pokemon-image-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 6px 0 6px 0;

    .pokemon-id {
      margin-bottom: 5px;
      color: #64748b;
      font-size: 11px;
      font-weight: 700;
    }

    .pokemon-image-wrapper img {
      width: 100px;
      height: 100px;
      object-fit: contain;
      margin-bottom: -8px;
    }
  }

  .pokemon-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 6px 0 6px 0;
    width: 100%;

    .pokemon-name {
      margin-bottom: 5px;
      color: #64748b;
      font-size: 12px;
      font-weight: 700;
    }

    .pokemon-type-container {
      display: flex;
      gap: 4px;
      margin: 5px 0 5px 0;
      .pokemon-type {
        background: var(--bg);
        color: var(--text);
        border: 1px solid var(--border);
        border-radius: 5px;
        padding: 3px 8px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
      }
    }
  }
  .pokemon-stats {
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 6px 0 6px 0;
    width: 100%;
    gap: 5px;
    justify-content: center;

    .pokemon-stat-single {
      width: 50px;
      height: 50px;
      background: #1e293b;
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;

      .pokemon-stat-name {
        color: #64748b;
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
      }
      .pokemon-stat-value {
        color: #fff;
        font-size: 12px;
        font-weight: 700;
      }
    }
  }
`;
