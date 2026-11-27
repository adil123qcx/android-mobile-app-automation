
import BasePage from './BasePage.js';

class SettingsPage extends BasePage {
  async open(): Promise<void> {
    await browser.activateApp('com.android.settings');

    // Return to Settings home if another Settings page is open.
    const networkHeading = await $('~Network & internet');

    if (await networkHeading.isDisplayed().catch(() => false)) {
      await browser.back();
    }
  }

  async expectVisible(): Promise<void> {
    const searchBar = await $('id=com.android.settings:id/search_bar_title');
    await searchBar.waitForDisplayed({ timeout: 20000 });
  }

  async openNetworkAndInternet(): Promise<void> {
    const networkItem = await $('android=new UiSelector().text("Network & internet")');
    await networkItem.waitForDisplayed({ timeout: 20000 });
    await networkItem.click();
  }

  async expectNetworkPageVisible(): Promise<void> {
    const heading = await $('~Network & internet');
    await heading.waitForDisplayed({ timeout: 20000 });
  }

  async goBack(): Promise<void> {
    await browser.back();
  }
}

export default new SettingsPage();
