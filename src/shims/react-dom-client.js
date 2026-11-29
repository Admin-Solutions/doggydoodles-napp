const ReactDOMClient = window.ReactDOMClient
if (!ReactDOMClient) {
  throw new Error('[react-dom-client-shim] window.ReactDOMClient missing — auth bundle must load first')
}
export const { createRoot, hydrateRoot } = ReactDOMClient
export default ReactDOMClient
