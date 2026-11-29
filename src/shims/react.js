/**
 * react shim — resolved by vite alias in production builds (see
 * vite.config.js). Re-exports React from window.React (set by the auth bundle
 * before this script evaluates, per scripts/wrap-bundle.js).
 *
 * Same pattern as nexus-ui's shims. See mtthg-database:_memory/plans/
 * drawer-cdn-abi.md Section K for the architectural rationale.
 */

const React = window.React
if (!React) {
  throw new Error('[react-shim] window.React missing — auth bundle must load before main bundle')
}

export default React

export const {
  Children, Component, Fragment, Profiler, PureComponent, StrictMode, Suspense,
  cloneElement, createContext, createElement, createFactory, createRef,
  forwardRef, isValidElement, lazy, memo, startTransition,
  useCallback, useContext, useDebugValue, useDeferredValue, useEffect,
  useId, useImperativeHandle, useInsertionEffect, useLayoutEffect,
  useMemo, useReducer, useRef, useState, useSyncExternalStore, useTransition,
  version,
} = React
