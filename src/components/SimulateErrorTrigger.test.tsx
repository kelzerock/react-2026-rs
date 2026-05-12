import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ErrorBoundary from './ErrorBoundary';
import SimulateErrorTrigger from './SimulateErrorTrigger';

describe('SimulateErrorTrigger', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the simulate button', () => {
    render(<SimulateErrorTrigger />);

    expect(
      screen.getByRole('button', { name: /simulate error \(errorboundary\)/i })
    ).toBeInTheDocument();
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
