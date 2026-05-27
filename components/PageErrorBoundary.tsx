"use client";

import { Component, type ReactNode } from "react";

export default class PageErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[50vh] flex items-center justify-center bg-white px-6">
          <div className="text-center">
            <p className="text-slate-700 font-medium">Something went wrong</p>
            <p className="mt-1.5 text-sm text-slate-400">
              This page encountered an error. Please try refreshing.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
