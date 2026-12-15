# Unlabeled button in front of `MenuView` on iOS

On iOS, `MenuView` from `@expo/ui/community/menu` puts a button with no accessibility label in front of its trigger. VoiceOver reads it as a plain button before it reaches the trigger's own label.

## Run it

```sh
npm install
npx expo run:ios
```

Then open the Accessibility Inspector (Xcode > Open Developer Tool), or turn on VoiceOver, and move over the two triggers.

## The two triggers

1. `MenuView` wrapping a `View` with the label `Options A`. The tree has two buttons at the same place: one with no label, then `Options A`.
2. The SwiftUI `Menu` primitive with the same trigger in an `RNHostView` and `modifiers={[accessibilityLabel('Options B')]}`. The tree has one button, `Options B`, and the menu still opens on tap.
