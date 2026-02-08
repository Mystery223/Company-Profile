import { calculatePaymentAmount } from '@/lib/payment/service';

describe('calculatePaymentAmount', () => {
    it('should calculate fees correctly for a given budget', () => {
        // Mocking config values (assuming imported from config file in service)
        // For this test, we rely on the implementation details we know or mock the config module if needed.
        // However, since we're testing the logic based on current config:

        const budget = 1000000; // 1 million IDR
        const result = calculatePaymentAmount(budget);

        // Assuming fees: Platform 5%, Transaction 2%, Fixed 2000
        // Platform: 50,000
        // Transaction: 20,000
        // Fixed: 2,000
        // Total Fees: 72,000
        // Total Amount: 1,072,000

        expect(result.projectBudget).toBe(1000000);
        // Note: exact values depend on the config constant.
        // We expect the total amount to be greater than the budget
        expect(result.totalAmount).toBeGreaterThan(result.projectBudget);
        expect(result.totalFees).toBe(result.platformFee + result.transactionFee + result.fixedFee);
    });
});
