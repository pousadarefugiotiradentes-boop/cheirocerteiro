
import React, { Component, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    const { hasError } = this.state;
    const { children } = this.props;

    if (hasError) {
      return (
        <div className="fixed inset-0 bg-black text-white flex flex-col items-center justify-center p-8 text-center space-y-6">
          <h1 className="text-4xl font-black uppercase">Ops! A vibe oscilou.</h1>
          <p className="opacity-60 max-w-xs">Tivemos um pequeno imprevisto técnico na queima do incenso.</p>
          <button onClick={() => window.location.reload()} className="px-8 py-4 bg-white text-black font-black uppercase tracking-widest rounded-full">Recarregar</button>
        </div>
      );
    }
    return children;
  }
}
