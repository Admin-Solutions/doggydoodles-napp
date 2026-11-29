const JSXRuntime = window.ReactJSXRuntime
if (!JSXRuntime) {
  throw new Error('[jsx-runtime-shim] window.ReactJSXRuntime missing — auth bundle must load first')
}
export const { jsx, jsxs, Fragment } = JSXRuntime
export default JSXRuntime
