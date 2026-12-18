import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    let readable = 'An unexpected issue occurred while loading this view.';
    try {
      const parsed = JSON.parse(error.message);
      if (parsed && typeof parsed.error === 'string') {
        readable = parsed.error;
      }
    } catch {
      if (error?.message) readable = error.message;
    }
    return { hasError: true, message: readable };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F5F0] text-[#252522] flex items-center justify-center px-6 py-24">
          <div className="max-w-lg w-full border border-[#E8E3DA] bg-white p-10 text-center">
            <p className="text-xs tracking-[0.2em] text-[#A58B6B] mb-4">
              LIKAH Design Studio
            </p>
            <h1 className="font-serif text-3xl font-normal mb-4">
              Something interrupted this page
            </h1>
            <p className="text-sm text-[#252522]/70 leading-relaxed mb-8">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 text-xs tracking-[0.16em] uppercase bg-[#252522] text-[#F7F5F0] hover:bg-[#A58B6B] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
