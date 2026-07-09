describe('Station Search', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  it('should search and filter stations', async () => {
    await element(by.id('route-planner-tab')).tap();
    await element(by.id('source-input')).tap();
    
    // Type search query
    await element(by.id('station-search-input')).typeText('Miya');
    
    // Verify filtered results
    await expect(element(by.text('Miyapur'))).toBeVisible();
    await expect(element(by.text('JNTU'))).not.toBeVisible();
  });

  it('should show no results for invalid search', async () => {
    await element(by.id('route-planner-tab')).tap();
    await element(by.id('source-input')).tap();
    
    await element(by.id('station-search-input')).typeText('XYZ123');
    
    await expect(element(by.text(/no stations found/i))).toBeVisible();
  });
});