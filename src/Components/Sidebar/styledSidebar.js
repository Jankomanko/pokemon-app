import styled from "styled-components";

export const StyledSidebar = styled.div`
  height: min-content;
  min-height: 740px;
  background: #0a0f1e;
  color: #e2e8f0;
  position: sticky;
  top: 0;
  padding: 25px 20px;
  margin-top: 20px;
  border-radius: 18px;
  border: 1px solid #1e293b;
  display: flex;
  flex-direction: column;
  gap: 20px;

  .sidebar-close-button {
    display: none;
    background: none;
    border: none;
    color: #e2e8f0;
    font-size: 20px;
    cursor: pointer;
    position: absolute;
    top: 15px;
    left: 25px;
  }

  @media (max-width: 768px) {
    &.sidebar {
      position: fixed;
      top: 0;
      left: -720px;
      width: 300px;
      height: 100vh;
      margin-top: 0;
      border-radius: 0;
      z-index: 1000;
      overflow-y: auto;
      transition: left 0.25s ease;
    }

    &.sidebar.mobile-open {
      left: 0;
    }

    .sidebar-close-button {
      display: block;
    }
  }
  @media (max-width: 480px) {
    &.sidebar {
      width: 100%;
    }
  }

  .clear-button-wrapper {
    position: relative;
    .clear-button {
      background: transparent;
      color: #6366f1;
      border: none;
      font-size: 8px;
      font-weight: 700;
      text-transform: uppercase;
      cursor: pointer;
      text-decoration: none;
      position: absolute;
      right: 0;

      &:hover {
        color: #818cf8;
        transition: all 0.15s;
      }
    }
  }

  .sort-buttons-wrapper {
    position: relative;

    h3 {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 10px;
      color: #475569;
    }
    .sort-buttons-container {
      display: flex;
      gap: 5px;
      flex-wrap: wrap;
      button {
        padding: 5px 8px;
        border-radius: 5px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        cursor: pointer;
        transition: all 0.15s;
        background: #1e293b;
        color: #64748b;
        border: 1px solid transparent;

        &:hover,
        &.active {
          background: #6366f1;
          color: #fff;
          border: 1px solid #6366f1;
        }
      }
    }
  }

  .search-wrapper {
    display: flex;
    align-items: center;
    position: relative;

    .search-icon {
      position: absolute;
      left: 10px;
      color: #64748b;
      font-size: 20px;
    }

    .searchbar-input {
      width: 100%;
      padding: 10px 10px 10px 25px;
      border-radius: 10px;
      border: 1px solid #64748baf;
      background: #0f172a;
      color: #e2e8f0;
      font-size: 12px;

      &::placeholder {
        color: #64748b;
        font-weight: 700;
        font-size: 10px;
      }

      &:focus {
        outline: none;
        border-color: #6366f1;
      }

      &:hover {
        border-color: #6366f1;
        transition: all 0.15s;
      }
    }
  }

  .generation-wrapper {
    h3 {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 10px;
      color: #475569;
    }
    .generation-filters {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      .generation-button {
        padding: 5px 10px;
        background: transparent;
        color: #64748b;
        border: 2px solid #64748b;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.15s;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;

        &:hover {
          color: #7a879b;
          border-color: #7a879b;
          transition: all 0.15s;
        }
        &.active {
          background: #6366f1;
          color: #fff;
          border-color: #6366f1;
        }
      }
    }
  }

  .type-filters-top {
    display: flex;
    justify-content: space-between;
    width: 100%;

    h3 {
      font-size: 11px;
      color: #475569;
      font-weight: 700;
      text-transform: uppercase;
    }
  }

  .type-filters-wrapper {
    gap: 10px;
    display: flex;
    flex-direction: column;

    .type-buttons {
      display: flex;
      gap: 4px;
      flex-wrap: wrap;

      .type-button {
        padding: 3px 8px;
        border-radius: 5px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        cursor: pointer;
        transition: all 0.15s;
        background: #1e293b;
        color: #64748b;
        border: 1px solid transparent;
        height: 22px;
        width: auto;

        &.active {
          background: color-mix(in srgb, var(--bg) 15%, transparent);
          color: var(--bg);
          border-color: var(--bg);
        }

        &.inactive {
          padding: 3px 8px;
          border-radius: 5px;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: all 0.15s;
          background: #1e293b;
          color: #64748b;
          border: 1px solid transparent;
        }
      }
    }
  }
  .stat-filter-wrapper {
    display: flex;
    flex-direction: column;
    width: 100%;
    justify-content: center;
    gap: 10px;

    h3 {
      font-size: 11px;
      color: #475569;
      font-weight: 700;
      text-transform: uppercase;
    }

    label {
      font-size: 12px;
      color: #475569;
      font-weight: 700;
      text-transform: uppercase;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    input {
      height: 6px;
    }
  }

  .ability-filter-wrapper {
    display: flex;
    flex-direction: column;
    width: 100%;
    justify-content: center;
    gap: 5px;
    h3 {
      font-size: 11px;
      color: #475569;
      font-weight: 700;
      text-transform: uppercase;
      margin-bottom: 5px;
    }

    .ability-input-wrapper {
      display: flex;
      align-items: center;
      position: relative;
      span {
        position: absolute;
        left: 10px;
        color: #64748b;
        font-size: 20px;
      }

      input {
        width: 100%;
        padding: 10px 10px 10px 25px;
        border-radius: 10px;
        border: 1px solid #64748baf;
        background: #0f172a;
        color: #e2e8f0;
        font-size: 12px;

        &::placeholder {
          color: #64748b;
          font-weight: 700;
          font-size: 10px;
        }

        &:focus {
          outline: none;
          border-color: #6366f1;
        }

        &:hover {
          border-color: #6366f1;
          transition: all 0.15s;
        }
      }
    }

    .ability-list {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      button.active {
        padding: 3px 8px;
        border-radius: 5px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        cursor: pointer;
        transition: all 0.15s;
        background: #6366f1;
        color: var(--bg);
        border: 1px solid transparent;
      }
      button.inactive {
        padding: 3px 8px;
        border-radius: 5px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        cursor: pointer;
        transition: all 0.15s;
        background: #1e293b;
        color: #64748b;
        border: 1px solid transparent;
      }
    }
  }
`;
