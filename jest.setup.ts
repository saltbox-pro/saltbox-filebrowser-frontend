import "@testing-library/jest-dom";

import { TextDecoder, TextEncoder } from "node:util";

// react-router 7 requires TextEncoder, which jsdom does not provide.
Object.assign(globalThis, { TextEncoder, TextDecoder });

// React checks this flag in act(). Testing Library sets it itself, tests that call createRoot rely on it.
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

// antd reads matchMedia for responsive components, jsdom does not implement it.
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  }),
});
