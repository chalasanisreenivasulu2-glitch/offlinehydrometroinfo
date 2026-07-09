import { calculateFare, calculateDistance, calculateTravelTime } from '../fareCalculator';

describe('Fare Calculator', () => {
  test('calculates minimum fare for adjacent stations', () => {
    const fare = calculateFare(1);
    expect(fare).toBe(10);
  });

  test('calculates fare for 2 stations', () => {
    const fare = calculateFare(2);
    expect(fare).toBe(10);
  });

  test('calculates fare for 5 stations', () => {
    const fare = calculateFare(5);
    expect(fare).toBe(20);
  });

  test('calculates maximum fare for longest distance', () => {
    const fare = calculateFare(30);
    expect(fare).toBe(60);
  });

  test('applies smart card discount', () => {
    const tokenFare = calculateFare(10, 'token');
    const cardFare = calculateFare(10, 'smartcard');
    expect(cardFare).toBeLessThan(tokenFare);
    expect(cardFare).toBe(27); // 30 with 10% discount = 27
  });

  test('returns 0 for invalid station count', () => {
    const fare = calculateFare(0);
    expect(fare).toBe(0);
  });
});

describe('Distance Calculator', () => {
  test('calculates distance between stations', () => {
    const source = { id: 1, name: 'Miyapur' };
    const dest = { id: 5, name: 'Ameerpet' };
    const distance = calculateDistance(source, dest);
    expect(distance).toBe(4);
  });

  test('returns 0 for missing stations', () => {
    const distance = calculateDistance(null, null);
    expect(distance).toBe(0);
  });
});

describe('Travel Time Calculator', () => {
  test('calculates travel time for short distance', () => {
    const time = calculateTravelTime(3);
    expect(time).toBe(11); // 5 base + (3 * 2)
  });

  test('calculates travel time for long distance', () => {
    const time = calculateTravelTime(15);
    expect(time).toBe(35); // 5 base + (15 * 2)
  });
});