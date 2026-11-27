
import assert from 'node:assert/strict';
import settingsPage from '../pages/SettingsPage.js';

describe('Android Settings - smoke suite', () => {
  beforeEach(async () => {
    await settingsPage.open();
  });

  it('launches Settings and displays its heading', async () => {
    await settingsPage.expectVisible();

    const searchBar = await $('id=com.android.settings:id/search_bar_title');
    assert.equal(await searchBar.isDisplayed(), true);
  });

  it('opens the Network & internet section', async () => {
    await settingsPage.openNetworkAndInternet();
    await settingsPage.expectNetworkPageVisible();

    assert.equal(await browser.getCurrentPackage(), 'com.android.settings');

    // Return to the home screen so the next test starts cleanly.
    await settingsPage.goBack();
    await settingsPage.expectVisible();
  });

  it('returns to the Settings home screen with Android Back', async () => {
    await settingsPage.openNetworkAndInternet();
    await settingsPage.goBack();
    await settingsPage.expectVisible();

    assert.equal(await browser.getCurrentPackage(), 'com.android.settings');
  });
});
