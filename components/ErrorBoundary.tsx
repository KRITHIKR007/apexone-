'use client';

import { Component, type ErrorInfo, type ReactNode } from 'react';
import Link from 'next/link';

interface ErrorBoundaryProps {
    children: ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
    error?: Error;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Error caught by boundary:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-canvas px-4">
                    <div className="max-w-md w-full text-center">
                        <div className="w-16 h-16 bg-apex/15 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-aurora" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-semibold text-ink mb-2">Let&apos;s Take That Again</h2>
                        <p className="text-mist mb-6">
                            A quick refresh will have everything back on track.
                        </p>
                        {this.state.error && (
                            <details className="text-left mb-6">
                                <summary className="text-sm text-ink/50 cursor-pointer hover:text-ink">
                                    Technical details
                                </summary>
                                <pre className="mt-2 text-xs bg-ink/5 text-ink/70 p-3 rounded overflow-auto max-h-32">
                                    {this.state.error.message}
                                </pre>
                            </details>
                        )}
                        <div className="flex gap-3">
                            <button
                                onClick={() => window.location.reload()}
                                className="flex-1 btn-apex justify-center"
                            >
                                Refresh Page
                            </button>
                            <Link
                                href="/"
                                className="flex-1 btn-ghost justify-center"
                            >
                                Go Home
                            </Link>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
