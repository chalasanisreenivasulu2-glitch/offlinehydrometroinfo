import { calculateFare, calculateDistance } from '../../utils/fareCalculator';

describe('Route Calculator Screen', () => {
  test('calculates fare correctly', () => {
    const fare = calculateFare(5);
    expect(fare).toBe(20);
  });
});