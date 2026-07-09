describe('Hyderabad Metro App E2E Tests', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should show home screen on launch', async () => {
    await expect(element(by.text('Hyderabad Metro'))).toBeVisible();
  });

  it('should navigate to route planner', async () => {
    await element(by.text('Plan Route')).tap();
    await expect(element(by.text('Select Source'))).toBeVisible();
    await expect(element(by.text('Select Destination'))).toBeVisible();
  });
});