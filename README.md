# Stylish

A four-screen shopping app UI, built in React Native and Expo with TypeScript.

I built this to practise React Native. The screens come from a shop app design and are implemented and styled to match it. The product data is mock data. There is no cart, no checkout, no API and no real login yet.

## Screenshots

| Splash | Login |
| --- | --- |
| <img src="screenshots/splash.jpg" width="240" /> | <img src="screenshots/login.jpg" width="240" /> |

| Onboarding | Shop |
| --- | --- |
| <img src="screenshots/onboarding.jpg" width="240" /> | <img src="screenshots/shop.jpg" width="240" /> |

## Screens

| Screen | What it does |
| --- | --- |
| Splash | The Stylish logo. Tap it to continue |
| Login | Email and password fields, social buttons, sign-up link. UI only, no authentication |
| Onboarding | Full screen photo with the intro copy, then Get Started |
| Shop | Greeting, promo carousel, category filter, two column product grid with favourites |

## What works

- Navigation between the four screens
- Category filter: watches, clothes, bags, shoes
- Favourite toggle on each product card
- Promo carousel that snaps one card at a time
- Product grid that resizes to the screen width
- Accessibility labels and roles on the buttons

## Not built yet

- Login is UI only: no auth, no validation
- Products are mock data in `src/data/shop.tsx`, no API
- No product detail screen, no cart, no checkout
- Menu, search and "See All" are placeholders
- Favourites live in component state, so they reset when you leave the screen
- No tests

## Stack

React Native 0.88, Expo SDK 58, TypeScript, React Navigation stack, react-native-svg, @expo/vector-icons, @react-native-vector-icons.

## Run it

```bash
npm install
npx expo start
```

Then scan the QR code with Expo Go on your phone. Press `a` for an Android emulator or `i` for the iOS simulator.

Product photos load from Wikimedia Commons, so the app needs an internet connection.
