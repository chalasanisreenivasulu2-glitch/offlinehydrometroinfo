describe('Route Calculation', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  it('should calculate route between two stations', async () => {
    // Navigate to route planner
    await element(by.id('route-planner-tab')).tap();
    
    // Select source station
    await element(by.id('source-input')).tap();
    await element(by.text('Miyapur')).tap();
    
    // Select destination station
    await element(by.id('destination-input')).tap();
    await element(by.text('Ameerpet')).tap();
    
    // Calculate route
    await element(by.id('calculate-route-button')).tap();
    
    // Verify results
    await expect(element(by.id('route-result'))).toBeVisible();
    await expect(element(by.text(/fare/i))).toBeVisible();
    await expect(element(by.text(/stations/i))).toBeVisible();
  });

  it('should show error for same source and destination', async () => {
    await element(by.id('route-planner-tab')).tap();
    
    await element(by.id('source-input')).tap();
    await element(by.text('Ameerpet')).tap();
    
    await element(by.id('destination-input')).tap();
    await element(by.text('Ameerpet')).tap();
    
    await element(by.id('calculate-route-button')).tap();
    
    await expect(element(by.text(/cannot be same/i))).toBeVisible();
  });

  it('should swap source and destination', async () => {
    await element(by.id('route-planner-tab')).tap();
    
    await element(by.id('source-input')).tap();
    await element(by.text('Miyapur')).tap();
    
    await element(by.id('destination-input')).tap();
    await element(by.text('LB Nagar')).tap();
    
    await element(by.id('swap-button')).tap();
    
    // Verify stations are swapped
    await expect(element(by.id('source-input')).and(by.text('LB Nagar'))).toBeVisible();
    await expect(element(by.id('destination-input')).and(by.text('Miyapur'))).toBeVisible();
  });
});