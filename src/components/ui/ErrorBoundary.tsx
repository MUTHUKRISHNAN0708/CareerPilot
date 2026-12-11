import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';
import { SurfaceCard } from './SurfaceCard';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('CareerPilot ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      let friendlyMessage = this.state.errorMessage;
      try {
        const parsed = JSON.parse(this.state.errorMessage);
        if (parsed && typeof parsed.error === 'string') {
          friendlyMessage = `${parsed.error} (${parsed.operationType ?? 'operation'} on ${
            parsed.path ?? 'database'
          })`;
        }
      } catch {
        // Non-JSON error message
      }

      return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6">
          <SurfaceCard padding="lg" className="max-w-lg w-full text-center space-y-4">
            <div className="w-11 h-11 rounded-lg bg-red-100 text-red-700 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            </div>
            <h1 className="font-display text-xl font-bold text-[#172554]">
              Something interrupted this workspace
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed break-words">
              {friendlyMessage}
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  this.setState({ hasError: false, errorMessage: '' });
                  window.location.href = '/';
                }}
              >
                Return to Home
              </Button>
            </div>
          </SurfaceCard>
        </div>
      );
    }

    return this.props.children;
  }
}
