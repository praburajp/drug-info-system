import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import App from './App';
import '@testing-library/jest-dom';

jest.setTimeout(10000);

describe('DrugTable component', () => {
    test('renders table with all drugs initially', async () => {
        render(<App />);
        await waitFor(() => {
            const rows = screen.getAllByRole('row');
            expect(rows.length).toBeGreaterThan(1);
        });
        const select = screen.getByTestId('company-select');
        expect(select).toBeInTheDocument();
        expect(select.options.length).toBeGreaterThan(1);
    });

    test('filters by company using select', async () => {
        render(<App />);
        await waitFor(() => {
            expect(screen.getAllByRole('row').length).toBeGreaterThan(1);
        });

        const select = screen.getByTestId('company-select');
        const firstCompany = select.options[1].value;
        fireEvent.change(select, { target: { value: firstCompany } });
        await waitFor(() => {
            const rows = screen.getAllByRole('row');
            rows.slice(1).forEach((row) => {
                expect(row).toHaveTextContent(firstCompany);
            });
        });
    });

    test('filters by clicking company button in table', async () => {
        render(<App />);
        await waitFor(() => {
            expect(screen.getAllByRole('row').length).toBeGreaterThan(1);
        });
        const companyButton = screen.getByTestId('company-cell-0');
        const companyName = companyButton.textContent;
        fireEvent.click(companyButton);
        await waitFor(() => {
            const rows = screen.getAllByRole('row');
            rows.slice(1).forEach((row) => {
                expect(row).toHaveTextContent(companyName);
            });
        });
    });

});
