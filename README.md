# react-native-keyboard-controller: a Modal that closes tells the page "no keyboard" while it is still up (Android < 11)

Expo 58, React Native 0.88.1, react-native-keyboard-controller 1.25.1, new architecture.

1. `npm install`, then `npx expo run:android` on a device or emulator with Android 10 or older.
2. Focus the yellow field: it stands above the keyboard.
3. Press "0 ms": a `Modal` opens and is closed again at once, as a loading window does whose work was already done.
4. If the field is still above the keyboard, start the app again and press once more: it is a race with the system.

**Expected:** the keyboard is still up, so the field stays above it.

**Actual:** the keyboard stays up and React Native's `Keyboard` still says so, but the library reports height 0 and progress 0. The field drops behind the keyboard and stays there until the keyboard is closed and opened again.

Seen on a Redmi 5 Plus (Android 8.1), release build: 10 of 13 presses of "0 ms" ([picture](screenshots/fault-android-8.1.png); [the page as it should be](screenshots/right-android-8.1.png)). With 16, 30, 60 and 300 ms the system closed the keyboard for the Modal each time (32 presses), and then everything is right. On a Redmi Note 7 (Android 10) 25 presses in this app did not show it.

`proposed/modal-dismiss.patch` (for `patch-package`) makes the dismiss listener speak only for a callback that was attached: with it, 8 of 8 presses of "0 ms" left the field above the keyboard on the same phone.
