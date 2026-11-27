
import ReportingLabsReporter, {
  reportingLabsComplete
} from 'reporting-labs/wdio';

export const config = {
  runner: 'local',
  specs: ['./test/specs/**/*.e2e.ts'],
  maxInstances: 1,

  hostname: process.env.APPIUM_HOST || '127.0.0.1',
  port: Number(process.env.APPIUM_PORT || 4723),
  path: process.env.APPIUM_PATH || '/',

  logLevel: 'info',
  bail: 0,
  waitforTimeout: 15000,
  connectionRetryTimeout: 180000,
  connectionRetryCount: 1,

  framework: 'mocha',

  reporters: [
    'spec',
    [ReportingLabsReporter, {
      outputFolder: 'reporting-labs'
    }]
  ],

  services: [],

  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'emulator-5554',
    'appium:udid': process.env.ANDROID_UDID || 'emulator-5554',
    ...(process.env.ANDROID_PLATFORM_VERSION
      ? { 'appium:platformVersion': process.env.ANDROID_PLATFORM_VERSION }
      : {}),
    'appium:appPackage': 'com.android.settings',
    'appium:appActivity': 'com.android.settings.Settings',
    'appium:noReset': true,
    'appium:newCommandTimeout': 180,
    'appium:adbExecTimeout': 60000,
    'appium:uiautomator2ServerLaunchTimeout': 90000,
    'appium:uiautomator2ServerInstallTimeout': 120000,
    'appium:androidInstallTimeout': 120000,
    'appium:skipUnlock': true
  }],

  mochaOpts: {
    ui: 'bdd',
    timeout: 90000,
    retries: 1
  },

  async onComplete() {
    await reportingLabsComplete({
      outputFolder: 'reporting-labs',
      title: 'Android Mobile App Automation Testing',
      metadata: {
        platform: 'Android',
        framework: 'Appium + WebdriverIO',
        language: 'TypeScript',
        device: process.env.ANDROID_DEVICE_NAME || 'emulator-5554'
      }
    });
  }
};
