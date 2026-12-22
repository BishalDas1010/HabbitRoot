# Privacy Policy for Disipline (HabitRoot)

**Effective Date:** May 20, 2024  
**Last Updated:** March 30, 2025  
**Developer:** BishalDas (`bishal.apps.dev@gmail.com`)  
**Application Name:** Disipline (HabitRoot)  
**Package Name:** `com.example.disipline`  

---

## 1. Introduction

Welcome to **Disipline (HabitRoot)** ("we", "our", or "us"). We value your privacy and are committed to protecting your personal data. This Privacy Policy explains how our mobile application handles your information, what permissions are requested, how data is processed, and your privacy rights.

By downloading, installing, or using Disipline (HabitRoot), you agree to the collection and use of information in accordance with this Privacy Policy.

---

## 2. Core Privacy Philosophy: Offline-First & Local Storage

Disipline (HabitRoot) is built on an **offline-first architecture**. 

- **Local Storage:** All your personal habits, focus session logs, goal progress, tree/garden achievements, XP history, custom preferences, and profile settings are stored **100% locally on your device** using local SQLite/Room databases and device preferences.
- **No Developer Cloud Servers:** We do **NOT** operate external user account servers, database servers, or cloud analytics to collect, store, upload, or sell your personal information or habit data.

---

## 3. Information We Collect and Process

### A. Information Stored Locally on Your Device
- **Habit & Focus Data:** Habit names, completion logs, target frequencies, focus session durations, timer history, and streak stats.
- **Gamification Data:** Forest/garden growth, virtual tree levels, XP earned, unlocked themes, and virtual currency/wages balance.
- **Profile Data:** Local display name, selected avatar icon, sound preferences, and chosen app language.
- **Blocker Settings:** Selected list of blocked applications, Instagram Reels blocking toggle, and daily app usage limits.

### B. Information Processed by Third-Party Services
While we do not collect personal data on developer servers, our app integrates third-party services that may collect information automatically:

#### 1. Google AdMob (Advertising)
We use **Google AdMob** to display banner advertisements within the app. Google AdMob may collect and process information such as:
- Device Advertising ID (AAID)
- IP address (used for general location estimation)
- Device model, operating system version, and system language
- Ad interaction data, crash logs, and performance diagnostics

Google uses this information to deliver, personalize, and measure advertisements and prevent fraud. For more details, please review:
- [Google Privacy & Terms](https://policies.google.com/privacy)
- [How Google uses information from sites or apps that use our services](https://policies.google.com/technologies/partner-sites)

---

## 4. Android Permissions & Prominent Disclosures

Disipline (HabitRoot) requests specific Android system permissions to deliver core productivity and app-blocking functionalities. Below is a detailed explanation of why each permission is required:

### A. Accessibility Service (`android.permission.BIND_ACCESSIBILITY_SERVICE`)
- **Purpose:** Used strictly for detecting and blocking short video content (such as Instagram Reels and YouTube Shorts) in real-time when enabled by the user to prevent unwanted doomscrolling.
- **Prominent Disclosure:**
  - The Accessibility Service scans only on-screen window titles and active view structures of targeted social media applications to detect short video interfaces.
  - **Data Privacy Guarantee:** We **do NOT** read, collect, record, store, or transmit typed keystrokes, text inputs, messages, passwords, financial info, contacts, or personal content.
  - Using Accessibility Service is strictly opt-in and can be enabled or disabled at any time in Android Accessibility Settings.

### B. Package Usage Stats (`android.permission.PACKAGE_USAGE_STATS`)
- **Purpose:** Allows the app to detect which application is currently running in the foreground to enforce user-configured daily application limits and active focus session blocks.
- **Data Privacy:** Usage statistics are evaluated entirely on your device and are never sent to external servers.

### C. Display Over Other Apps (`android.permission.SYSTEM_ALERT_WINDOW`)
- **Purpose:** Displays full-screen or overlay block screens over restricted applications or Reels when a user-defined limit or focus session is active.

### D. Exact Alarms & Reminders (`SCHEDULE_EXACT_ALARM`, `USE_EXACT_ALARM`)
- **Purpose:** Schedules precise, timely alarms and notifications for habit reminders and focus timers.

### E. Post Notifications (`android.permission.POST_NOTIFICATIONS`)
- **Purpose:** Sends local push notifications for scheduled habit reminders, active focus session countdowns, and daily goals on Android 13+.

### F. Foreground Services (`FOREGROUND_SERVICE`)
- **Purpose:** Ensures continuous, reliable operation of active focus timers, habit alarms, ambient audio playback, and background app-blocking services without being terminated by system memory managers.

### G. Do Not Disturb Policy Access (`android.permission.ACCESS_NOTIFICATION_POLICY`)
- **Purpose:** Optionally toggles Do Not Disturb mode during active focus sessions to silence external distractions.

---

## 5. Data Security

Because all personal productivity data remains on your physical device, your data security primarily relies on your device's security controls (screen locks, encryption, and device access). We recommend maintaining a secure device passcode or biometric lock.

---

## 6. Children's Privacy

Disipline (HabitRoot) does not knowingly target, solicit, or collect data from children under the age of 13. If you believe a child has provided personal information through a third-party service integrated into our app, please contact us at `bishal.apps.dev@gmail.com` so we can assist.

---

## 7. Data Safety Summary (Google Play Store Compliance)

| Data Category | Collected by App? | Shared with 3rd Parties? | Purpose |
|---|---|---|---|
| Personal Info (Name, Email) | No (Stored locally only) | No | N/A |
| Habit & Focus Records | Local device only | No | Core App Functionality |
| App Usage / Accessibility | Processed locally only | No | App Blocking & Shorts Blocker |
| Device IDs & Ad Data | Yes (via Google AdMob) | Yes (Google AdMob) | Advertising & Analytics |
| Financial / Payment Data | No | No | Exempt from blocker |

---

## 8. Changes to This Privacy Policy

We may update our Privacy Policy from time to time. Any changes will be posted on this page with an updated **Effective Date**. We encourage you to review this Privacy Policy periodically.

---

## 9. Contact Us

If you have any questions, suggestions, or concerns regarding this Privacy Policy or your privacy while using Disipline (HabitRoot), please contact us:

- **Developer:** BishalDas
- **Email:** `bishal.apps.dev@gmail.com`
- **Website:** [https://bishaldas1010.github.io/HabbitRoot/](https://bishaldas1010.github.io/HabbitRoot/)
- **Privacy Policy URL:** [https://bishaldas1010.github.io/HabbitRoot/privacy-policy.html](https://bishaldas1010.github.io/HabbitRoot/privacy-policy.html)
