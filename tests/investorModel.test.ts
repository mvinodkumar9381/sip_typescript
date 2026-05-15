import { describe, test, expect, vi } from "vitest";

vi.mock('../src/utility/dbManager', () => ({
    default: {
        query: vi.fn()
    }
}));

import mysql from '../src/utility/dbManager';

import {
    fetchInvestor,
    fetchHoldings,
    logoutUser
} from '../src/models/investorModel';
import { platform } from "node:os";

describe('Investor Model Tests', () => {

    test('Should fetch investor by investor id', async () => {

        const mockInvestor = {
            investor_id: 'INV001',
            first_name: 'Vinod',
            last_name: 'Kumar',
            email: 'vinod@gmail.com'
        };

        (mysql.query as any).mockImplementation(
            (query: string, values: any[], callback: Function) => {
                callback(null, [mockInvestor]);
            }
        );

        const result = await fetchInvestor('INV001');

        expect(result).toEqual(mockInvestor);

    });

    test('Should fetch investor holdings', async () => {

        const mockHoldings = [
            {
                fund_name: 'SBI Bluechip Fund',
                total_units: 100,
                nav_value: 25,
                current_value: 2500
            }
        ];

        (mysql.query as any).mockImplementation(
            (query: string, values: any[], callback: Function) => {
                callback(null, mockHoldings);
            }
        );

        const result = await fetchHoldings('INV001');

        expect(result).toEqual(mockHoldings);

    });

    test('Should return logout successful message', () => {

        const result = logoutUser('token123');

        expect(result).toEqual({
            message: 'Logout Successful'
        });

    });

}); 
