import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  :root {
    --Takeat-Colors-Primary-Red: #c8131b;
    --Takeat-Colors-Red-Variations-00: #fae8e9;
    --Takeat-Colors-Red-Variations-01: #e5a1a4;
    --Takeat-Colors-Green-Variations-00: #ebfaf8;
    --Takeat-Colors-Green-Variations-01: #bce3de;
    --Takeat-Colors-Green-Variations-05: #0f635a;
    --Takeat-Colors-Yellow-Variations-00: #fff8eb;
    --Takeat-Colors-Yellow-Variations-01: #ffebc8;
    --Takeat-Colors-Neutrals-White: #ffffff;
    --Takeat-Colors-Neutrals-White-02: #f6f6f6;
    --Takeat-Colors-Neutrals-Grey-05: #f6f6f6;
    --Takeat-Colors-Neutrals-Grey-04: #ededed;
    --Takeat-Colors-Neutrals-Grey-03: #c6c6c6;
    --Takeat-Colors-Neutrals-Grey-02: #7a7a7a;
    --Takeat-Colors-Neutrals-Grey-01: #545454;
    --Takeat-Colors-Neutrals-Black-01: #222222;
    --Takeat-Colors-Neutrals-Black: #000000;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body {
    margin: 0;
    padding: 0;
    font-family: "Poppins", sans-serif;
    font-size: 14px;
    color: #222222;
    background-color: #f6f6f6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button, input, textarea, select {
    font-family: "Poppins", sans-serif;
  }

  a {
    color: inherit;
  }

  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  ::-webkit-scrollbar-thumb {
    background: #c6c6c6;
    border-radius: 999px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #9a9a9a;
  }
`;
