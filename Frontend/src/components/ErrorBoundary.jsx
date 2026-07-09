import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    if (import.meta.env.DEV) {
      console.group('[ERROR BOUNDARY]');
      console.error(error);
      console.error(errorInfo.componentStack);
      console.groupEnd();
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
          <div className="max-w-md rounded-[24px] border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-red-500">Unexpected error</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">Something went wrong.</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">The app hit an unexpected error. Please refresh and try again.</p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
