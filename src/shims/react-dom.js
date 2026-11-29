const ReactDOM = window.ReactDOM
if (!ReactDOM) {
  throw new Error('[react-dom-shim] window.ReactDOM missing — auth bundle must load first')
}
export default ReactDOM
export const { createPortal, flushSync, unstable_batchedUpdates, version } = ReactDOM
