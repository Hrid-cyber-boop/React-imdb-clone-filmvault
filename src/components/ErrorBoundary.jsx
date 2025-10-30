import * as React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render displays fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Custom error logging can go here
    // For example: send log to an external service
    if (typeof logErrorToMyService === "function") {
      logErrorToMyService(
        error,
        info.componentStack,
        React.captureOwnerStack && React.captureOwnerStack() // for development
      );
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <p>Something went wrong</p>;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
