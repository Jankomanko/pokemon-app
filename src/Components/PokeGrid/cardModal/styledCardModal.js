import styled from "styled-components";

export const StyledModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(2px);
  overflow-y: auto;

  .modal-background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }

  .modal-container {
    width: 450px;
    height: 750px;
    display: flex;
    flex-direction: column;
    align-items: center;
    background: #d12529;
    padding: 20px 40px 0 40px;
    border-radius: 12px;
    position: relative;

    @media (max-width: 468px) {
      width: 350px;
      height: 750px;
    }
    @media (max-width: 390px) {
      justify-content: center;
      background: transparent;
    }

    .modal-top-buttons {
      display: flex;
      gap: 4px;
      position: relative;
      align-self: flex-start;
      margin: 0 0 10px 0;
      @media (max-width: 390px) {
        display: none;
      }

      .blue-button {
        width: 40px;
        height: 40px;
        background: #3b82f6;
        position: relative;
        border-radius: 100%;
        border: 3px solid #fff;
      }
      .red-button {
        width: 12px;
        height: 12px;
        background: #f74a4a;
        position: relative;
        border-radius: 100%;
        border: 1px solid #090c11;
      }

      .yellow-button {
        width: 12px;
        height: 12px;
        background: #e7da24;
        position: relative;
        border-radius: 100%;
        border: 1px solid #090c11;
      }

      .green-button {
        width: 12px;
        height: 12px;
        background: #28b43b;
        position: relative;
        border-radius: 100%;
        border: 1px solid #090c11;
      }
    }

    .modal-content-container {
      width: 100%;
      padding: 15px 15px 50px;
      background: white;
      border-radius: 10px;
      border: 2px solid #090c11;
      position: relative;
      @media (max-width: 390px) {
        padding: 15px;
      }

      .red-button {
        width: 30px;
        height: 30px;
        background: #f74a4a;
        position: relative;
        border-radius: 100%;
        border: 1px solid #090c11;
        position: absolute;
        bottom: 8px;
        left: 28px;
        @media (max-width: 390px) {
          display: none;
        }
      }
      .black-bar-container {
        position: absolute;
        bottom: 2px;
        right: 15px;
        width: 60px;
        height: 45px;
        background: transparent;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 5px;
        @media (max-width: 390px) {
          display: none;
        }

        .black-bar {
          width: 100%;
          height: 4px;
          background: #000000;
          position: relative;
          border-radius: 2px;
        }
      }

      .modal-content {
        width: 100%;
        background: rgb(10, 15, 30);
        color: #fff;
        font-weight: 700;
        border-radius: none;
        border: 2px solid #090c11;
        box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.4);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        position: relative;

        .close-button {
          position: absolute;
          top: 10px;
          right: 10px;
          font-size: 20px;
          cursor: pointer;
          border: none;
          background: none;
          font-weight: 700;
          color: #fff;
        }

        .pokemon-image-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 100%;
          .pokemon-name {
            margin-top: 5px;
            color: #fff;
            font-weight: 700;
            font-size: 14px;
            text-transform: uppercase;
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

          .pokemon-image-wrapper img {
            width: 150px;
            height: 150px;
            object-fit: contain;
            filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.5));
            margin-bottom: -8px;
          }
        }
        .modal-stats-container {
          background: rgb(228, 233, 240);
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          color: black;
          font-weight: 700;
          font-size: 14px;

          .modal-basic-info-container {
            display: flex;
            flex-direction: row;
            align-items: center;
            padding: 6px 0 6px 0;
            width: 100%;
            gap: 5px;
            justify-content: center;

            p {
              width: 100px;
              height: 50px;
              background: #fff;
              border-radius: 8px;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              gap: 3px;
              font-size: 12px;
              color: #1e293b;

              @media (max-width: 468px) {
                font-size: 10px;
                flex-wrap: wrap;
                width: 70px;
                height: 40px;
                padding: 5px;
              }
            }
          }

          .details-container {
            display: flex;
            flex-direction: column;
            padding: 6px 14px 6px 10px;
            width: 100%;
            justify-content: center;
            width: 100%;
          }

          .abilities-container {
            display: flex;
            gap: 5px;
            margin: 0 0 5px 0;

            p {
              border-radius: 8px;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 6px;
              font-size: 12px;
              color: #fff;
              background: #818cf8;
            }
          }
        }
      }
    }
    .modal-bottom-cross {
      position: absolute;
      right: 40px;
      bottom: 90px;

      .modal-bottom-button-cross {
        width: 100px;
        height: 25px;
        background: #1e293b;
        position: relative;
        border-radius: 4px;
        filter: drop-shadow(-4px 3px 0 rgba(0, 0, 0, 0.9));
        @media (max-width: 468px) {
          width: 70px;
          height: 20px;
        }
        @media (max-width: 390px) {
          display: none;
        }
      }
      .modal-bottom-button-cross::before {
        content: "";
        position: absolute;
        width: 25px;
        height: 100px;
        background: #1e293b;
        border-radius: 4px;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        @media (max-width: 468px) {
          width: 20px;
          height: 70px;
        }
        @media (max-width: 390px) {
          display: none;
        }
      }
    }
    .modal-bottom-buttons {
      position: absolute;
      left: 55px;
      bottom: 112.5px;
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 15px;

      .modal-bottom-button-black {
        width: 40px;
        height: 40px;
        background: #1e293b;
        border-radius: 100%;
        border: 1px solid #090c11;
        filter: drop-shadow(-2px 2px 0 rgba(0, 0, 0, 0.9));
        @media (max-width: 468px) {
          width: 30px;
          height: 30px;
        }
        @media (max-width: 390px) {
          display: none;
        }
      }
      .modal-bottom-button-red {
        width: 70px;
        height: 10px;
        background: #f74a4a;
        border: 2px solid #090c11;
        border-radius: 4px;
        @media (max-width: 468px) {
          width: 50px;
        }
        @media (max-width: 390px) {
          display: none;
        }
      }
      .modal-bottom-button-blue {
        width: 70px;
        height: 10px;
        background: #3b82f6;
        border: 2px solid #090c11;
        border-radius: 4px;
        @media (max-width: 468px) {
          width: 50px;
        }
        @media (max-width: 390px) {
          display: none;
        }
      }
    }
    .modal-bottom-square {
      position: absolute;
      height: 80px;
      width: 155px;
      right: 50%;
      transform: translateX(25%);
      bottom: 20px;
      background: #28b43b;
      border-radius: 4px;
      border: 2px solid #090c11;
      @media (max-width: 390px) {
        display: none;
      }
    }
  }
`;
