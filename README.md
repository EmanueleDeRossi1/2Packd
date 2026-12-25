# 2Packd

You wanted to get a 6 pack. But the gym is, unfortunately, 2 packed.

**2Packd** is an Android home-screen widget that displays how busy your gym is in real-time, so you now have yet another reason to skip it.

<p align="center">
  <img src="docs/widget-large.jpeg" width="350">
</p>

It currently supports ![Supported gyms](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fgym-occupancy-proxy.ederossi.workers.dev%2Fgyms&query=%24.totalCount&label=&cacheSeconds=3600) total gyms from the following gym chains:

* All Inclusive Fitness
* FitX
* Gold's Gym
* John Reed
* McFit
* Clever Fit

If you have any suggestions, feedback, or additional gyms you would like to add, reach out at [emanuelederossi313@gmail.com](mailto:emanuelederossi313@gmail.com)! Feel also free to open a PR for any suggestions/bugs.


## Download

**Note:** This is an unofficial APK. You'll need to enable "Install unknown apps" in Android settings.

[Download latest APK](https://github.com/EmanueleDeRossi1/gym-occupancy-android-widget/releases/latest)

> **Note:** Widget refresh may fail on mobile data. If this happens,  disable the Data Saver in Settings > Network & Internet > Data Saver for this app.

## Architecture

The project consists of two components.

### Android Widget (written in Kotlin)

Which can be installed in the 'Download' section above.

### Serverless API Proxy (written in JavaScript)

A serverless worker that aggregates and normalizes gym APIs. It keeps the widget gym-agnostic: each chain has its own API and response format, so the proxy hides those differences behind one unified API.

Endpoints:

```
GET /gyms
```

Returns the list of available gyms.

```
GET /{operatorId}/{gymId}/occupancy
```

Returns occupancy time slots for a gym.

```
POST /trigger
X-Trigger-Secret: <secret>
```

Manually triggers the scheduled job that re-fetches and caches all gym lists in KV storage. Protected by a secret token.

## Feature steps

The proxy currently serves only current and past occupancy. A feature that I will be working on will forecast how busy a gym will be later in the day.
