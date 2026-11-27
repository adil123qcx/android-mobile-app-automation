# Android Mobile App Automation Testing

**Portfolio Project 3** — Native Android UI automation testing framework built with **Appium 3, WebdriverIO 9, TypeScript, and Mocha**.

This project demonstrates mobile application automation, Page Object Model (POM), reliable element interactions, automated test execution, and professional test reporting using ReportingLabs.

## What This Project Demonstrates

- Creating Appium sessions against Android emulators using UiAutomator2.
- Automating native Android application screens and navigation.
- Implementing the Page Object Model (POM).
- Using explicit waits and resilient element selectors.
- Capturing screenshots when tests fail.
- Generating HTML, JSON, and PDF reports using ReportingLabs.
- Running TypeScript validation through GitHub Actions.

## Automated Test Scenarios

The current smoke suite contains three test cases:

1. **Launch Android Settings:** Verify that the Settings application launches and its home screen is displayed.
2. **Open Network & Internet:** Navigate to the Network & internet section and verify that the screen is displayed.
3. **Android Back Navigation:** Return to the Settings home screen using Android Back and verify the result.

These tests run against the Android Settings application already available in the emulator. They are emulator smoke tests, not tests of a third-party production application.

Android Settings labels and accessibility elements can vary between emulator images and Android versions. Selectors may need adjustment for different devices.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Appium 3 | Mobile automation server |
| UiAutomator2 | Android automation driver |
| WebdriverIO 9 | Automation test framework |
| TypeScript | Programming language |
| Mocha | Test runner |
| ReportingLabs | HTML, JSON and PDF test reporting |
| Android Studio Emulator | Android test environment |
| GitHub Actions | Automated TypeScript validation |

## Project Structure

```text
android-mobile-app-automation/
├── .github/
│   └── workflows/
│       └── typecheck.yml
├── reporting-labs/
│   ├── index.html
│   ├── report.json
│   └── report.pdf
├── reports/
│   └── screenshots/
├── test/
│   ├── pages/
│   │   ├── BasePage.ts
│   │   └── SettingsPage.ts
│   └── specs/
│       └── settings.e2e.ts
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.json
└── wdio.conf.ts
```

## Setup and Installation — Windows

### Prerequisites

Install and configure:

- Node.js and npm
- Android Studio
- Android SDK Platform Tools
- An Android emulator
- Java Development Kit (JDK)
- Appium 3

### 1. Clone the Repository

```cmd
git clone https://github.com/adil123qcx/android-mobile-app-automation.git
cd android-mobile-app-automation
```

### 2. Configure Android SDK

In CMD, configure your Android SDK environment variables:

```cmd
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "ANDROID_SDK_ROOT=%ANDROID_HOME%"
```

Verify that your emulator is running:

```cmd
"%ANDROID_HOME%\platform-tools\adb.exe" devices
```

The emulator should appear with the status `device`.

### 3. Install Project Dependencies

```cmd
npm install
```

### 4. Configure Appium and UiAutomator2

From the project root, configure the project-local Appium home:

```cmd
set "APPIUM_HOME=%CD%\.appium"
```

Install the UiAutomator2 driver:

```cmd
npx appium driver install uiautomator2
```

### 5. Start the Appium Server

Open a dedicated CMD terminal in the project root and configure:

```cmd
set "APPIUM_HOME=%CD%\.appium"
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "ANDROID_SDK_ROOT=%ANDROID_HOME%"
```

Start Appium:

```cmd
npx appium --address 127.0.0.1 --port 4723
```

Keep the Appium terminal running while executing tests.

### 6. Validate and Execute Tests

Open a second CMD terminal in the project root.

Run TypeScript validation:

```cmd
npm run typecheck
```

Run the complete test suite:

```cmd
npm test
```

Run the Android smoke suite:

```cmd
npm run test:smoke
```

## Test Reports — ReportingLabs

After test execution, ReportingLabs generates detailed test reports in the `reporting-labs/` directory.

| Report | Description |
|---|---|
| `reporting-labs/index.html` | Interactive HTML dashboard with test results, execution details, graphs, and timeline |
| `reporting-labs/report.json` | Machine-readable test execution results |
| `reporting-labs/report.pdf` | Exportable PDF test report |

Failed-test screenshots are captured locally when a test fails and a valid Appium session is available:

```text
reports/screenshots/
```

### Generate Reports

Run:

```cmd
npm run test:smoke
```

### Open the HTML Report

```cmd
start reporting-labs\index.html
```

The HTML dashboard provides an overview of passed, failed, flaky, and skipped tests, along with execution details.

## GitHub Actions — Continuous Integration

This repository includes a GitHub Actions workflow for automated TypeScript validation.

Workflow:

```text
.github/workflows/typecheck.yml
```

The workflow validates TypeScript when changes are pushed to GitHub.

**Important:** Hosted GitHub Actions currently runs TypeScript validation only. Android UI automation requires a configured Android emulator and Appium/UiAutomator2 environment. The successful local Android test execution is documented separately from hosted CI validation.

## Configuration Notes

The WebdriverIO configuration supports environment overrides for:

- Appium host
- Appium port
- Appium server path
- Android device name and UDID
- Android platform version

ADB and UiAutomator2 startup timeouts are configured to accommodate slower emulator startup.

Increasing timeouts does not resolve a broken or unresponsive Android helper service; it only allows additional startup time.

## Current Test Execution Results

The verified local smoke test run recorded:

| Metric | Result |
|---|---:|
| Total tests | 3 |
| Passed | 3 |
| Failed | 0 |
| Skipped | 0 |
| Flaky | 0 |
| Pass rate | 100% |

GitHub Actions TypeScript validation also completed successfully.

These results represent the verified execution at the time of this report, not a guarantee that future runs will produce identical results.

## Important Limitations

- The project automates the Android Settings application already installed in the emulator.
- No separate third-party APK is included.
- Android UI tests require a running emulator and Appium/UiAutomator2 environment.
- Hosted GitHub Actions currently validates TypeScript only.
- Selectors may require updates for different Android versions and emulator configurations.

## Author

**Adil Shahzad**

[LinkedIn Profile](https://www.linkedin.com/in/adil-shahzad-11691444/)  
[GitHub Profile](https://github.com/adil123qcx)
