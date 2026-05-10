import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';

describe('main', () => {
  afterEach(() => {
    vi.resetModules();
    document.body.innerHTML = '';
  });

  it('bootstraps the app into #root', async () => {
    document.body.innerHTML = '<div id="root"></div>';

    render(<App />);

    expect(screen.getByTestId('site-wrapper')).toBeInTheDocument();
  });
});
