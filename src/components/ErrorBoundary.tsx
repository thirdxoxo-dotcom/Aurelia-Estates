import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected application error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6] dark:bg-[#0E0E0D] text-[#141413] dark:text-[#F4F2ED] p-6">
          <div className="max-w-lg w-full border border-[#141413]/15 dark:border-[#F4F2ED]/15 bg-white dark:bg-[#171715] p-8 rounded-xl">
            <p className="text-xs uppercase tracking-widest text-[#9A7243] dark:text-[#C9A46C] mb-2">
              System Notice
            </p>
            <h2 className="font-display text-3xl font-medium mb-3">
              Unable to complete that operation
            </h2>
            <p className="text-sm text-[#141413]/70 dark:text-[#F4F2ED]/70 mb-6 break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              className="px-5 py-2.5 text-sm font-medium bg-[#141413] text-white dark:bg-[#F4F2ED] dark:text-[#141413] rounded-lg hover:opacity-90 transition-opacity"
            >
              Return to Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
