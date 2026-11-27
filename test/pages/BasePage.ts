
export default class BasePage {
  async waitForText(text: string, timeout = 20000): Promise<void> {
    const element = $(
      `//*[@text=${JSON.stringify(text)} or @content-desc=${JSON.stringify(text)}]`
    );

    await element.waitForDisplayed({ timeout });
  }
}
