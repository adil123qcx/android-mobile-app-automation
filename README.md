# Android Mobile App Automation Testing

**Portfolio Project 3** — native Android UI automation built with Appium 3, WebdriverIO 9, TypeScript and Mocha.

## What this project demonstrates

- Creating an Appium session against an Android emulator using UiAutomator2
- Automating native Android screens and navigation
- Page Object Model (POM) design
- Explicit waits and resilient text-based selectors
- Failure screenshots and JSON/HTML execution reports
- TypeScript validation and GitHub Actions CI

## Test scenarios

1. Launch Android Settings and verify its heading.
2. Open **Network & internet** and verify the screen.
3. Navigate back and verify the Settings home screen.

These are emulator smoke tests, not tests of a third-party production app. Android Settings labels can differ between emulator images and OS versions; adjust selectors if your image uses different wording.

## Technology

- Node.js 22 recommended
- Appium Server 3 + UiAutomator2 driver
- WebdriverIO 9
- TypeScript + Mocha
- Android Studio Emulator + Android SDK Platform Tools

## Setup on Windows

### 1. Configure Android SDK

Set `ANDROID_HOME` and `ANDROID_SDK_ROOT` to your Android SDK directory. Example in CMD:

```cmd
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "ANDROID_SDK_ROOT=%ANDROID_HOME%"
```

Confirm the emulator is running:

```cmd
"%ANDROID_HOME%\platform-tools\adb.exe" devices
```

The device should show status `device`.

### 2. Install project dependencies

```cmd
npm install
```

### 3. Install the UiAutomator2 driver

Use a stable Appium home outside the project (recommended) or your existing Appium home. For a project-local Appium home, from the project root:

```cmd
set "APPIUM_HOME=%CD%\.appium"
npx appium driver install uiautomator2
```

### 4. Start Appium

In a dedicated CMD window, from the project root, set the environment variables in that same window and start Appium:

```cmd
set "APPIUM_HOME=%CD%\.appium"
set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
set "ANDROID_SDK_ROOT=%ANDROID_HOME%"
npx appium --address 127.0.0.1 --port 4723
```

Keep this terminal open. If port 4723 is already occupied, check whether an Appium server is already running before starting another instance.

### 5. Validate and run

In a second CMD window, from the project root:

```cmd
npm run typecheck
npm test
```

Run only the smoke spec:

```cmd
npm run test:smoke
```

## Reports

After a test run, inspect:

- `reports/index.html` — readable HTML report
- `reports/results.json` — machine-readable results
- `reports/screenshots/` — screenshots captured for failed tests when a session is available

If session creation fails before tests begin, the report may contain no individual test results. In that case, use the Appium server log as the primary diagnostic source.

## Configuration notes

The WebdriverIO configuration allows environment overrides for the Appium host, port, path, device ID and Android platform version. It also raises ADB and UiAutomator2 startup timeouts to better tolerate slower emulator startup. These longer timeouts do not fix a broken or unresponsive Android helper service; they only allow more time for legitimate startup work.

## Project structure

```text
android-mobile-app-automation/
├── .github/workflows/typecheck.yml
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
├── README.md
├── tsconfig.json
└── wdio.conf.ts
```

## Important limitations

- This repository uses the Android Settings app already present in the emulator; it does not include a separate APK.
- GitHub Actions currently runs TypeScript validation only. Android UI tests require a configured emulator and Appium/UiAutomator2 environment, so they are not claimed as passing in hosted CI.
- A successful TypeScript check does not prove that the emulator session or UI selectors work. Run the tests locally and retain the generated report as execution evidence.

## Author

Adil Shahzad
