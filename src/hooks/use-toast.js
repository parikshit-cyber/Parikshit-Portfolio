"use client";

/**
 * use-toast.js — Toast Notification System
 *
 * A lightweight, framework-agnostic toast notification system inspired
 * by react-hot-toast. Uses an external store pattern (memoryState + listeners)
 * so that toasts can be triggered from anywhere — not just inside React components.
 *
 * Exports:
 *   • toast()    — Imperatively show a toast notification
 *   • useToast() — React hook to subscribe to the current toast state
 *
 * Architecture:
 *   1. `toast()` dispatches an ADD_TOAST action to the in-memory store.
 *   2. The `useToast()` hook subscribes to state changes via a listeners array.
 *   3. When a toast is dismissed, it's queued for removal after TOAST_REMOVE_DELAY.
 */

import * as React from "react";

// ─── Configuration ────────────────────────────────────────

/** Maximum number of toasts visible at the same time */
const TOAST_LIMIT = 1;

/** Delay (ms) before a dismissed toast is fully removed from the DOM */
const TOAST_REMOVE_DELAY = 1_000_000;

// ─── Action Types ─────────────────────────────────────────

const actionTypes = {
  ADD_TOAST:     "ADD_TOAST",
  UPDATE_TOAST:  "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST:  "REMOVE_TOAST",
};

// ─── ID Generator ─────────────────────────────────────────

let count = 0;

/** Generate a unique, incrementing ID for each toast */
function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}

// ─── Removal Queue ────────────────────────────────────────
// Ensures each dismissed toast is only queued for removal once.

const toastTimeouts = new Map();

const addToRemoveQueue = (toastId) => {
  if (toastTimeouts.has(toastId)) {
    return;
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId);
    dispatch({
      type: "REMOVE_TOAST",
      toastId: toastId,
    });
  }, TOAST_REMOVE_DELAY);

  toastTimeouts.set(toastId, timeout);
};

// ─── Reducer ──────────────────────────────────────────────

export const reducer = (state, action) => {
  switch (action.type) {

    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      };

    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t
        ),
      };

    case "DISMISS_TOAST": {
      const { toastId } = action;

      // Side effect: schedule removal. Kept here for simplicity,
      // but could be extracted into a separate dismissToast() action.
      if (toastId) {
        addToRemoveQueue(toastId);
      } else {
        state.toasts.forEach((toast) => {
          addToRemoveQueue(toast.id);
        });
      }

      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === undefined
            ? { ...t, open: false }
            : t
        ),
      };
    }

    case "REMOVE_TOAST":
      if (action.toastId === undefined) {
        return { ...state, toasts: [] };
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      };

    default:
      return state;
  }
};

// ─── External Store ───────────────────────────────────────
// Allows toast() to be called from anywhere, even outside React.

const listeners = [];
let memoryState = { toasts: [] };

function dispatch(action) {
  memoryState = reducer(memoryState, action);
  listeners.forEach((listener) => {
    listener(memoryState);
  });
}

// ─── Public API ───────────────────────────────────────────

/**
 * Imperatively display a toast notification.
 *
 * @param {object} props — Toast properties (title, description, variant, etc.)
 * @returns {{ id: string, dismiss: () => void, update: (props) => void }}
 */
function toast({ ...props }) {
  const id = genId();

  const update = (props) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props, id },
    });

  const dismiss = () =>
    dispatch({ type: "DISMISS_TOAST", toastId: id });

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss();
      },
    },
  });

  return { id, dismiss, update };
}

/**
 * React hook — subscribe to the current toast state.
 *
 * @returns {{ toasts: Array, toast: Function, dismiss: Function }}
 */
function useToast() {
  const [state, setState] = React.useState(memoryState);

  React.useEffect(() => {
    listeners.push(setState);
    return () => {
      const index = listeners.indexOf(setState);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, [state]);

  return {
    ...state,
    toast,
    dismiss: (toastId) => dispatch({ type: "DISMISS_TOAST", toastId }),
  };
}

export { useToast, toast };
