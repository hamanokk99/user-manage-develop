import { css } from "@emotion/react";

export const styles = {
  container: css`
    display: flex;
    min-height: 100vh;
  `,
  nav: css`
    flex: 0 0 200px;
  `,
  main: css`
    display: flex;
    flex: auto;
    flex-direction: column;
    min-width: 100vw;
  `,
  contents: css`
    padding-top: 70px;
  `,
};