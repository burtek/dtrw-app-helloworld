import { render, waitFor, screen } from '@testing-library/react';

import App from './App';


test('App renders', async () => {
    vitest.stubGlobal(
        'fetch',
        vitest.fn()
            .mockResolvedValueOnce({
                ok: true,
                text: () => Promise.resolve('Hello, world!')
            })
            .mockResolvedValueOnce({
                ok: true,
                text: () => Promise.resolve('Hello, world!')
            })
    );

    const { container } = render(<App />);

    expect(container).not.toBeEmptyDOMElement();

    expect(screen.getAllByText(/Loading/)).toHaveLength(2);

    await waitFor(() => {
        expect(screen.getAllByText(/Hello, world!/)).toHaveLength(2);
    });
});

test('App handles failed requests', async () => {
    // eslint-disable-next-line @stylistic/curly-newline
    const consoleErrorSpy = vitest.spyOn(console, 'error').mockImplementation(() => { /* empty */ });

    vitest.stubGlobal(
        'fetch',
        vitest.fn()
            .mockResolvedValueOnce({
                ok: false,
                text: () => Promise.resolve('bad')
            })
            .mockResolvedValueOnce({
                ok: false,
                text: () => Promise.resolve('bad')
            })
    );

    render(<App />);

    await waitFor(() => {
        expect(screen.getAllByText(/Response\d: Error/)).toHaveLength(2);
    });

    consoleErrorSpy.mockRestore();
});
