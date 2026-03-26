import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('[ErrorBoundary] Caught error:', error, errorInfo);
    }

    handleRetry = () => {
        this.setState({ hasError: false, error: null });
    };

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) return this.props.fallback;

            return (
                <div className="min-h-screen bg-background-dark flex items-center justify-center p-6">
                    <div className="glass-panel rounded-2xl p-8 max-w-md w-full text-center space-y-6 border border-red-500/20">
                        {/* Error icon */}
                        <div className="mx-auto size-16 rounded-full bg-red-500/10 flex items-center justify-center">
                            <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                            </svg>
                        </div>

                        <div>
                            <h2 className="text-xl font-display font-bold text-white mb-2">Something went wrong</h2>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                An unexpected error occurred. Please try again or refresh the page.
                            </p>
                        </div>

                        {/* Error details (collapsed) */}
                        {this.state.error && (
                            <details className="text-left">
                                <summary className="text-xs text-slate-500 cursor-pointer hover:text-slate-300 transition-colors">
                                    Show error details
                                </summary>
                                <pre className="mt-2 p-3 bg-black/40 rounded-lg text-xs text-red-300 font-mono overflow-x-auto whitespace-pre-wrap break-words">
                                    {this.state.error.message}
                                </pre>
                            </details>
                        )}

                        {/* Actions */}
                        <div className="flex gap-3 justify-center">
                            <button
                                onClick={this.handleRetry}
                                className="px-6 py-2.5 bg-primary hover:bg-primary/80 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
                            >
                                Try Again
                            </button>
                            <button
                                onClick={() => window.location.reload()}
                                className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
                            >
                                Refresh Page
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
