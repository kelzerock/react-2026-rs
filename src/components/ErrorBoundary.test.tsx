import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ErrorBoundary from './ErrorBoundary';
import SimulateErrorTrigger from './SimulateErrorTrigger';

describe('ErrorBoundary', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should render the error boundary', () => {
    render(
      <ErrorBoundary>
        <p>Test</p>
      </ErrorBoundary>
    );
    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  it('after click, throws and ErrorBoundary renders fallback', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const fallback = <div data-testid="error-fallback">Fallback UI</div>;

    render(
      <ErrorBoundary fallback={fallback}>
        <SimulateErrorTrigger />
      </ErrorBoundary>
    );
    fireEvent.click(
      screen.getByRole('button', { name: /simulate error \(errorboundary\)/i })
    );

    expect(screen.getByTestId('error-fallback')).toBeInTheDocument();
    expect(
      screen.queryByRole('button', {
        name: /simulate error \(errorboundary\)/i,
      })
    ).not.toBeInTheDocument();
  });
});
