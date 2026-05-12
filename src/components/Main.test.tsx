import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { API_KEY } from '../costant/api';
import { mockCard } from '../__tests__/mockCard';
import { fetchData } from '../fetch/fetchData';
import Main from './Main';

const handlerLocalStorageMock = vi.hoisted(() => ({
  getItem: vi.fn(() => null as string | null),
  setItem: vi.fn(),
  removeItem: vi.fn(),
}));

vi.mock('../fetch/fetchData');

vi.mock('../fetch/handlerLocalStorage', () => ({
  handlerLocalStorage: handlerLocalStorageMock,
}));

const mockSuccessPayload = {
  info: {
    totalrecordsperquery: 10,
    totalrecords: 99,
    pages: 10,
    page: 1,
    next: 'https://example.com/next',
    prev: null,
    responsetime: '0.1',
  },
  records: [mockCard],
};

describe('Main', () => {
  beforeEach(() => {
    vi.mocked(fetchData).mockReset();
    vi.mocked(fetchData).mockResolvedValue(mockSuccessPayload);
    handlerLocalStorageMock.getItem.mockReset();
    handlerLocalStorageMock.getItem.mockReturnValue(null);
    handlerLocalStorageMock.setItem.mockClear();
    handlerLocalStorageMock.removeItem.mockClear();
    vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  it('loads data on mount and shows results', async () => {
    render(<Main />);

    await waitFor(() => {
      expect(screen.getByTestId('card-list')).toBeInTheDocument();
    });

    expect(screen.getByText(/what are you looking for/i)).toBeInTheDocument();
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText(/total records: 99/i)).toBeInTheDocument();
  });

  it('uses saved search from localStorage on mount', async () => {
    handlerLocalStorageMock.getItem.mockReturnValue('van gogh');

    render(<Main />);

    await waitFor(() => expect(fetchData).toHaveBeenCalled());

    const params = vi.mocked(fetchData).mock.calls[0][0] as URLSearchParams;
    expect(params.get('title')).toBe('van gogh');
  });

  it('shows error message when fetch fails', async () => {
    vi.mocked(fetchData).mockRejectedValueOnce(new Error('Network error'));

    render(<Main />);

    await waitFor(() => {
      expect(screen.getByText(/error: network error/i)).toBeInTheDocument();
    });
  });

  it('submits a new search and persists it', async () => {
    render(<Main />);

    await waitFor(() => expect(fetchData).toHaveBeenCalled());

    const input = screen.getByTestId('search-input');
    fireEvent.change(input, { target: { value: 'mona lisa' } });
    fireEvent.submit(input.closest('form')!);

    await waitFor(() => {
      expect(handlerLocalStorageMock.setItem).toHaveBeenCalledWith(
        'search',
        'mona lisa'
      );
    });

    await waitFor(() =>
      expect(vi.mocked(fetchData).mock.calls.length).toBeGreaterThan(1)
    );

    const lastParams = vi
      .mocked(fetchData)
      .mock.calls.at(-1)![0] as URLSearchParams;
    expect(lastParams.get('title')).toBe('mona lisa');
  });

  it('requests next page when Next is clicked', async () => {
    render(<Main />);

    await waitFor(() =>
      expect(screen.getByRole('button', { name: /next/i })).toBeInTheDocument()
    );

    vi.mocked(fetchData).mockResolvedValueOnce({
      ...mockSuccessPayload,
      info: {
        ...mockSuccessPayload.info,
        page: 2,
        next: null,
        prev: 'https://example.com/prev',
      },
    });

    fireEvent.click(screen.getByRole('button', { name: /next/i }));

    await waitFor(() => expect(fetchData).toHaveBeenCalledTimes(2));

    const second = vi.mocked(fetchData).mock.calls[1][0] as URLSearchParams;
    expect(second.get('page')).toBe('2');
  });

  it('refetches with invalid api key when simulate-error is checked', async () => {
    render(<Main />);

    await waitFor(() => expect(fetchData).toHaveBeenCalledTimes(1));

    fireEvent.click(
      screen.getByRole('checkbox', { name: /simulate error request/i })
    );

    await waitFor(() => expect(fetchData).toHaveBeenCalledTimes(2));

    const params = vi
      .mocked(fetchData)
      .mock.calls.at(-1)![0] as URLSearchParams;
    expect(params.get('apikey')).toBe(`${API_KEY}1`);
  });
});
