# Study plan — Flutter mastery → Android native
**Pace:** 4 hours/day · ~6 days/week · ~24 hours/week  
**Total track:** ~12 weeks

Daily rhythm (recommended):
1. 25 min review / notes  
2. 2h focused learning (docs + course)  
3. 1h 20 min build / code  
4. 15 min write 3 bullet learnings (LinkedIn or private journal)

---

## Phase A — Flutter mastery (Weeks 1–4)
Goal: deepen senior-level Flutter, produce one public portfolio sample.

### Week 1 — Dart 3 + app structure
- Dart 3 records, patterns, sealed classes, isolates
- Project structure: feature-first Clean Architecture
- Daily build: refactor a tiny notes app into features + DI
- Checkbox: [ ] Dart kata done  [ ] feature folders  [ ] get_it or Riverpod DI

### Week 2 — State, navigation, flavors
- BLoC vs Riverpod deep dive (pick one primary; know both)
- go_router, deep links, env flavors (dev/staging/prod)
- Daily build: multi-flavor counter + auth gate mock
- Checkbox: [ ] BLoC sample  [ ] Riverpod sample  [ ] 3 flavors build

### Week 3 — Offline-first + maps
- Hive or Drift local DB, sync queue, conflict strategy notes
- Google Maps or ArcGIS layer demo (GeoJSON overlay)
- Capstone start: “Field Kit” offline list + map pins
- Checkbox: [ ] local DB CRUD  [ ] sync design note  [ ] map overlay

### Week 4 — Quality, native bridges, CI
- Platform channels / MethodChannel basics
- Widget + integration tests, DevTools performance pass
- GitHub Actions CI for Flutter analyze/test
- Ship Field Kit README + screenshots for portfolio
- Checkbox: [ ] tests green  [ ] CI pipeline  [ ] README published

**Phase A output:** public GitHub repo + LinkedIn post + portfolio case study card

---

## Phase B — Android native Kotlin (Weeks 5–12)
Goal: become credible in native Android (Compose), rebuild one Flutter strength natively.

### Week 5 — Kotlin fundamentals
- Kotlin syntax, null safety, collections, data classes
- Coroutines basics
- Daily: Kotlin koans / small CLI exercises
- Checkbox: [ ] null safety solid  [ ] first coroutine app

### Week 6 — Coroutines + Flow
- Structured concurrency, Flow, StateFlow
- Daily: search + list screen with fake API + Flow
- Checkbox: [ ] Flow list  [ ] error/loading states

### Week 7 — Jetpack Compose UI
- Compose layout, state, lists, navigation
- Material 3 theming
- Daily: clone one Engz or Wenak screen in Compose
- Checkbox: [ ] 3 screens Compose  [ ] navigation graph

### Week 8 — Architecture
- ViewModel, UI state, Hilt DI, Clean-ish layers
- Mirror your Flutter feature-first habits on Android
- Checkbox: [ ] Hilt wired  [ ] domain/data/ui split

### Week 9 — Networking + Room offline
- Retrofit, OkHttp, Room cache
- Offline-first read path
- Checkbox: [ ] Retrofit API  [ ] Room cache  [ ] offline read works

### Week 10 — Maps + location
- Google Maps SDK, location permissions, tracking basics
- Port a simplified road-pin / coverage idea
- Checkbox: [ ] map screen  [ ] user location  [ ] custom markers

### Week 11 — Firebase + background work
- FCM, Auth optional, Crashlytics
- WorkManager sync job
- Checkbox: [ ] push notification demo  [ ] WorkManager job

### Week 12 — Release + portfolio
- App Bundle, Play Console internal testing
- Baseline profile awareness (read docs)
- Write “Flutter vs Android” comparison post
- Publish Field Ops Lite (Compose) on GitHub + portfolio
- Checkbox: [ ] AAB built  [ ] portfolio updated  [ ] LinkedIn post

**Phase B output:** Kotlin Compose app proving offline + maps narrative

---

## Weekly capacity check (4h × 6 days = 24h)
| Activity | Hours/week |
|---|---|
| Learning (docs/video) | 10 |
| Building | 10 |
| Notes / LinkedIn / portfolio updates | 4 |

If a day is busy: do minimum 1 hour (review + 1 exercise). Do not break the streak.

---

## Resources (high signal only)
Flutter
- https://docs.flutter.dev
- Flutter DevTools
- Official samples / Flutter YouTube

Android
- https://developer.android.com/courses/android-basics-compose
- Now in Android (GitHub sample)
- Kotlinlang docs + coroutines guide

Practice rule
- Prefer rebuilding a slice of Wenak / MMS / Engz over random tutorials
