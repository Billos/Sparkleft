## [3.5.2](https://github.com/Billos/Sparkleft/compare/3.5.1...3.5.2) (2026-12-18)


### Bug Fixes

* Update node version ([01d6fa9](https://github.com/Billos/Sparkleft/commit/01d6fa9602665e109b8ac405b1116f168942a37a))

## [3.5.1](https://github.com/Billos/Sparkleft/compare/3.5.0...3.5.1) (2026-12-16)


### Bug Fixes

* Config retrievment uses the api_token given by the url ([8525e64](https://github.com/Billos/Sparkleft/commit/8525e647f306290aff222caf51f2e23decfc0914))

# [3.5.0](https://github.com/Billos/Sparkleft/compare/3.4.0...3.5.0) (2026-12-06)


### Bug Fixes

* Configure API clients to explicitly accept JSON ([08917c0](https://github.com/Billos/Sparkleft/commit/08917c07b015c3a7237b19f38d1b977a0c3c1edc))


### Features

* add interactive action buttons to notifications ([a069880](https://github.com/Billos/Sparkleft/commit/a069880b196fc2f740e1981958e549d8abfe2df3))
* add POST endpoints for setting transaction budget and category ([6b4ab57](https://github.com/Billos/Sparkleft/commit/6b4ab572284bdae56ec6fe64eac745114a3b5460))
* add refresh sum up action to notification templates ([7bc9104](https://github.com/Billos/Sparkleft/commit/7bc91040e7a7c94b2f6232cfdcf54f063ffec7bf))
* new CORS env var ([9348c9a](https://github.com/Billos/Sparkleft/commit/9348c9a628397da67a1dab569edde8d64eff0531))

# [3.4.0](https://github.com/Billos/Sparkleft/compare/3.3.0...3.4.0) (2026-08-28)


### Features

* Add endpoints for current and next month budget updates ([d33707d](https://github.com/Billos/Sparkleft/commit/d33707dcd534a411ea5258aadc9cfb81ebf9c0fe))
* Add UI controls for current and next month actions ([aa742a6](https://github.com/Billos/Sparkleft/commit/aa742a6ba32562616a67e8f7747cc3f778ac4c4b))
* Limit job retries to 10 attempts ([7345057](https://github.com/Billos/Sparkleft/commit/7345057c47e03b3d1243fc3480aa64d1c351ffad))

# [3.3.0](https://github.com/Billos/Sparkleft/compare/3.2.2...3.3.0) (2026-07-15)


### Features

* Display remaining days and period in notification ([6582faa](https://github.com/Billos/Sparkleft/commit/6582faa4f8c18f04b8e679a8c8a82296c9e1d68d))

## [3.2.2](https://github.com/Billos/Sparkleft/compare/3.2.1...3.2.2) (2026-07-14)

## [3.2.1](https://github.com/Billos/Sparkleft/compare/3.2.0...3.2.1) (2026-07-11)


### Bug Fixes

* Copying the locales to the docker ([3e490a1](https://github.com/Billos/Sparkleft/commit/3e490a1dffff8723cd1abd1ea0e12ffdebd9a481))
* move locales to common folder ([1a0a90d](https://github.com/Billos/Sparkleft/commit/1a0a90da2ae963c3813d4186e3a2a8c0ab4772ad))

# [3.2.0](https://github.com/Billos/Sparkleft/compare/3.1.0...3.2.0) (2026-07-11)


### Bug Fixes

* fixed bullmq version ([3060712](https://github.com/Billos/Sparkleft/commit/30607121c9141daabbef702b57a6105816b0000f))
* localize the pre colon space ([94a6aa4](https://github.com/Billos/Sparkleft/commit/94a6aa4a998a3e3f1fd5436a59851e75a3f22adf))
* repair build ([04a1c5c](https://github.com/Billos/Sparkleft/commit/04a1c5c393c7d60c30639c61895630507d22fb15))


### Features

* Add UI block for locale selection ([d9b6740](https://github.com/Billos/Sparkleft/commit/d9b674098d506e705067258705d59524071d6966))
* Allow dynamic configuration of application locale ([b497521](https://github.com/Billos/Sparkleft/commit/b4975210b1acc4d98386ec6414f00b822b023b41))
* Introduce internationalization (i18n) for templates ([206accb](https://github.com/Billos/Sparkleft/commit/206accbfd9f65e0f5114acb077c34a018ed936bd))

# [3.1.0](https://github.com/Billos/Sparkleft/compare/3.0.0...3.1.0) (2026-07-08)


### Bug Fixes

* update tests to mock getNotifier instead of removed notifier export ([ff07bb1](https://github.com/Billos/Sparkleft/commit/ff07bb1cc152298684e4e971461cc516bb5e9a16))
* update yarn lock ([6883f12](https://github.com/Billos/Sparkleft/commit/6883f124734f705e42544d11b78bc56763eeb8f9))


### Features

* dynamically configure and instantiate notifiers ([3568a81](https://github.com/Billos/Sparkleft/commit/3568a817d78dc4dabfed2e8d23e0f1b7bcb7d447))
* make layout responsive for mobile ([964ec33](https://github.com/Billos/Sparkleft/commit/964ec33714e054a1b217406f0570448bb304e54f))
* UI to define Notifier and its configuration ([b6f2b3a](https://github.com/Billos/Sparkleft/commit/b6f2b3aafa4fd911b67de5150d2296e5b4f62fb1))
* vue i18n ([7eef860](https://github.com/Billos/Sparkleft/commit/7eef860cf85b791d032082abf9520f0c51912777))

# [3.0.0](https://github.com/Billos/Sparkleft/compare/2.42.0...3.0.0) (2026-07-05)


* feat!: Declare v3 ([5fcc5d1](https://github.com/Billos/Sparkleft/commit/5fcc5d1590fc528380a8ec46b0ca4b14b76a7673))


### BREAKING CHANGES

* Introduce Vue Web UI

# [2.42.0](https://github.com/Billos/Sparkleft/compare/2.41.0...2.42.0) (2026-07-05)


### Bug Fixes

* Quick test repair ([597e8c7](https://github.com/Billos/Sparkleft/commit/597e8c7576b8ef00c3851bf643c3a22c33a3c96d))


### Features

* Current Account selection through new UI ([08d8803](https://github.com/Billos/Sparkleft/commit/08d8803717bad024f265715a5883df0b8b406603))
* Use dynamic configuration for asset account ID ([49d7c3f](https://github.com/Billos/Sparkleft/commit/49d7c3f92107b1a505e86b44904b75d5e312a158))

# [2.41.0](https://github.com/Billos/Sparkleft/compare/2.40.2...2.41.0) (2026-07-05)


### Bug Fixes

* tests ([726ce84](https://github.com/Billos/Sparkleft/commit/726ce84073c8c948a16c03a358e04e93c9baa3f7))


### Features

* Add endpoint for application configuration ([e390527](https://github.com/Billos/Sparkleft/commit/e3905275e3a1bc608131d4ce5d9931e6e9a42306))
* Implement control panel UI with Vue.js ([ea7378f](https://github.com/Billos/Sparkleft/commit/ea7378f11b76e6e3a204d629acc707620522409a))
* Initialize Vue.js application structure ([2311b27](https://github.com/Billos/Sparkleft/commit/2311b270e3d9c8d587e2b4e092be2a4ab958f94f))
* remove old APIs and update doc ([acdde21](https://github.com/Billos/Sparkleft/commit/acdde21507ea5dcef2a8271e7cec801a06797b81))
* Remove pug ([a1bd969](https://github.com/Billos/Sparkleft/commit/a1bd96938bbe842f579400e432336355c6c624d6))
* Remove templated UI pages ([e8e3eb4](https://github.com/Billos/Sparkleft/commit/e8e3eb4db14a180cffe63424ab4ef5f6b0d5073a))


### BREAKING CHANGES

* Removed API
* Vue frontend rather than

## [2.40.2](https://github.com/Billos/Sparkleft/compare/2.40.1...2.40.2) (2026-06-30)

## [2.40.1](https://github.com/Billos/Sparkleft/compare/2.40.0...2.40.1) (2026-06-30)


### Bug Fixes

* use Temporal polyfill ([f9b0481](https://github.com/Billos/Sparkleft/commit/f9b04819e644df953631c29d2aceb19b0cc68223))
* Use Temporal rather than native Date ([fa3a108](https://github.com/Billos/Sparkleft/commit/fa3a1083b1edcba03e86d00247c7dbfb8f248610))

# [2.40.0](https://github.com/Billos/Sparkleft/compare/2.39.8...2.40.0) (2026-06-30)


### Features

*  AUTO_IMPORT_CRON and BUDGET_SUM_UP_CRON in DynamicConfig ([#98](https://github.com/Billos/Sparkleft/issues/98)) ([c79cc22](https://github.com/Billos/Sparkleft/commit/c79cc22f50ce51c5337b7def0762bde046b581b5))

## [2.39.8](https://github.com/Billos/Sparkleft/compare/2.39.7...2.39.8) (2026-06-29)

## [2.39.7](https://github.com/Billos/Sparkleft/compare/2.39.6...2.39.7) (2026-06-28)

## [2.39.6](https://github.com/Billos/Sparkleft/compare/2.39.5...2.39.6) (2026-06-28)

## [2.39.5](https://github.com/Billos/Sparkleft/compare/2.39.4...2.39.5) (2026-06-28)

## [2.39.4](https://github.com/Billos/Sparkleft/compare/2.39.3...2.39.4) (2026-06-27)

## [2.39.3](https://github.com/Billos/Sparkleft/compare/2.39.2...2.39.3) (2026-06-27)

## [2.39.2](https://github.com/Billos/Sparkleft/compare/2.39.1...2.39.2) (2026-06-27)


### Bug Fixes

* Move budget role labels above button rows in control UI ([3be18f5](https://github.com/Billos/Sparkleft/commit/3be18f542115b369a32c4afc32d2228ef10650b2))

## [2.39.1](https://github.com/Billos/Sparkleft/compare/2.39.0...2.39.1) (2026-06-27)


### Bug Fixes

* Review Budget Role UI ([#92](https://github.com/Billos/Sparkleft/issues/92)) ([2718676](https://github.com/Billos/Sparkleft/commit/2718676d92a8068fb759ea88bc91a3af4fee4113))

# [2.39.0](https://github.com/Billos/Sparkleft/compare/2.38.1...2.39.0) (2026-06-27)


### Features

* Configure Budget ids through  Control Panel ([#91](https://github.com/Billos/Sparkleft/issues/91)) ([3835ed0](https://github.com/Billos/Sparkleft/commit/3835ed0cc1b20cdb682e27fc05275cce5c3edc6f))

## [2.38.1](https://github.com/Billos/Sparkleft/compare/2.38.0...2.38.1) (2026-06-27)


### Bug Fixes

* Configure semantic-release for chore and build types ([eb45073](https://github.com/Billos/Sparkleft/commit/eb4507324bc7712c4ffd6d3d5b2e8f328f311dc2))

# [2.38.0](https://github.com/Billos/Sparkleft/compare/2.37.2...2.38.0) (2026-06-26)


### Features

* Add transfers to auto-import sum up notification ([#88](https://github.com/Billos/Sparkleft/issues/88)) ([9b6901c](https://github.com/Billos/Sparkleft/commit/9b6901cbd4c7696a715dec1071d74d782bab935f))

## [2.37.2](https://github.com/Billos/Sparkleft/compare/2.37.1...2.37.2) (2026-06-16)


### Bug Fixes

* Quick error message review ([470b926](https://github.com/Billos/Sparkleft/commit/470b9269774b12461f4eee1c5d06d2fad00b7803))

## [2.37.1](https://github.com/Billos/Sparkleft/compare/2.37.0...2.37.1) (2026-06-16)


### Bug Fixes

* Validate transaction ID existence in jobs ([d7543a0](https://github.com/Billos/Sparkleft/commit/d7543a0b65f4b2694ea4f7ec41653b64723a2920))

# [2.37.0](https://github.com/Billos/Sparkleft/compare/2.36.1...2.37.0) (2026-06-13)


### Features

* display app version in Control UI ([65c9576](https://github.com/Billos/Sparkleft/commit/65c9576972d0e57220790f5a6b0882933334c54a))

## [2.36.1](https://github.com/Billos/Sparkleft/compare/2.36.0...2.36.1) (2026-06-13)

# [2.36.0](https://github.com/Billos/Sparkleft/compare/2.35.0...2.36.0) (2026-06-13)


### Bug Fixes

* Reload page to reflect budget/category visibility changes ([42b033d](https://github.com/Billos/Sparkleft/commit/42b033d4103baeceadf12fa493638743990c74a8))


### Features

* Add API endpoints to toggle hidden budgets and categories ([94df300](https://github.com/Billos/Sparkleft/commit/94df3007d1f773e7850c7eb35dfa2d60b25814bd))
* Add UI to toggle budget and category visibility ([4de67ae](https://github.com/Billos/Sparkleft/commit/4de67ae125281a530733d2828b6b885cc4a8d41f))
* Store hidden budgets and categories in Redis ([fd16c1a](https://github.com/Billos/Sparkleft/commit/fd16c1abe7fd9caf03e512ff2100c3a1e1dea137))

# [2.35.0](https://github.com/Billos/Sparkleft/compare/2.34.8...2.35.0) (2026-06-12)


### Features

* display account balance in Budget Sum Up and Auto Import notifications ([bc16bcd](https://github.com/Billos/Sparkleft/commit/bc16bcda23df6f53c364b39273c8b93b60f00322))

## [2.34.8](https://github.com/Billos/Sparkleft/compare/2.34.7...2.34.8) (2026-05-30)


### Bug Fixes

* Group categories ([f30bb41](https://github.com/Billos/Sparkleft/commit/f30bb4136b793587a8c3ce27f1032e11143b1b91))
* Improve import listing ([b6d6c5d](https://github.com/Billos/Sparkleft/commit/b6d6c5d1f09b20948b4459f4ee6638a10db331b0))
* More links in the unbudgeted and uncategorized notifications ([25b41ef](https://github.com/Billos/Sparkleft/commit/25b41efa11c4e48c5de7815263d94241cfcc4e83))
* update bullmq ([52970e7](https://github.com/Billos/Sparkleft/commit/52970e7634f98decf6118e11957ba3354e04ae85))
* use same version for ioredis ([d863bde](https://github.com/Billos/Sparkleft/commit/d863bde850cc9fa8c86d2c917d1fbc81cd05d849))

## [2.34.7](https://github.com/Billos/Sparkleft/compare/2.34.6...2.34.7) (2026-05-25)


### Bug Fixes

* repair tests ([4042d35](https://github.com/Billos/Sparkleft/commit/4042d35d7c1cfd1ccd08deb14e9c05da98911c7a))
* repair watch ([1946d33](https://github.com/Billos/Sparkleft/commit/1946d3365419ccf8f2dcc0218bc52bb8c56a47fd))
* repeat jobs are also declared in the jobMap ([2bc68d7](https://github.com/Billos/Sparkleft/commit/2bc68d78b418f85d406717b0c4f355582b09786b))

## [2.34.6](https://github.com/Billos/Sparkleft/compare/2.34.5...2.34.6) (2026-05-24)

## [2.34.5](https://github.com/Billos/Sparkleft/compare/2.34.4...2.34.5) (2026-05-24)


### Bug Fixes

* Deduplicate BudgetSumUpJob before enqueuing from UpdateLeftoverBudgetLimit ([#80](https://github.com/Billos/Sparkleft/issues/80)) ([e4e8a41](https://github.com/Billos/Sparkleft/commit/e4e8a41aae1cddd8b6ae35ed921f727107202ae3))

## [2.34.4](https://github.com/Billos/Sparkleft/compare/2.34.3...2.34.4) (2026-05-23)


### Bug Fixes

* Update Firefly SDK and use fields rather than data ([ce7577a](https://github.com/Billos/Sparkleft/commit/ce7577a1e77e03160cbc53e3b020737872291af3))

## [2.34.3](https://github.com/Billos/Sparkleft/compare/2.34.2...2.34.3) (2026-05-12)


### Bug Fixes

* repair dockerfile ([7f6e8f7](https://github.com/Billos/Sparkleft/commit/7f6e8f7dd788f1475f962618dd9b78d7600ae27b))

## [2.34.2](https://github.com/Billos/Sparkleft/compare/2.34.1...2.34.2) (2026-05-12)


### Bug Fixes

* Yarn 4 ([33cfe8b](https://github.com/Billos/Sparkleft/commit/33cfe8b877b771033d7f0a885b37d444413a09bf))

## [2.34.1](https://github.com/Billos/Sparkleft/compare/2.34.0...2.34.1) (2026-05-06)


### Bug Fixes

* Format transaction amount to two decimal places ([c43149c](https://github.com/Billos/Sparkleft/commit/c43149cc476b54d962f67af2d0275df345967426))

# [2.34.0](https://github.com/Billos/Sparkleft/compare/2.33.0...2.34.0) (2026-05-06)


### Features

* List the expenses and deposits in the import notification ([30859f1](https://github.com/Billos/Sparkleft/commit/30859f15cb23a061b0b7f86e759b72b3f87fa093))

# [2.33.0](https://github.com/Billos/Sparkleft/compare/2.32.1...2.33.0) (2026-05-02)


### Features

* Report new transaction counts in notification ([5225b9c](https://github.com/Billos/Sparkleft/commit/5225b9c8e5524e2f6ea1f29ab31f266af9fbbe17))

## [2.32.1](https://github.com/Billos/Sparkleft/compare/2.32.0...2.32.1) (2026-05-01)


### Bug Fixes

* Repair issues when no expenses yet ([3699658](https://github.com/Billos/Sparkleft/commit/36996580da1212ebe59f1407f70abce08496561a))
* Types for config ([5c1d07c](https://github.com/Billos/Sparkleft/commit/5c1d07c2ce8977c13c97afbf4413429462731805))

# [2.32.0](https://github.com/Billos/Sparkleft/compare/2.31.3...2.32.0) (2026-04-27)


### Features

* Add favicon SVG to public directory and link in all templates ([#78](https://github.com/Billos/Sparkleft/issues/78)) ([7fac9c1](https://github.com/Billos/Sparkleft/commit/7fac9c147b4c0993b525c97554b3aede14073892))

## [2.31.3](https://github.com/Billos/Sparkleft/compare/2.31.2...2.31.3) (2026-04-19)


### Bug Fixes

* Do not crash on RemoveTransactionMessagesJob ([9a41c8f](https://github.com/Billos/Sparkleft/commit/9a41c8ff9729130703975ebf095d229224e045ba))

## [2.31.2](https://github.com/Billos/Sparkleft/compare/2.31.1...2.31.2) (2026-04-19)


### Bug Fixes

* pass current month range when fetching budget ([e747fcd](https://github.com/Billos/Sparkleft/commit/e747fcd3dbb90556e06b652e62075232aa1261f8))
* remove BudgetSumUpJob trigger from bill budget update ([44709b4](https://github.com/Billos/Sparkleft/commit/44709b4745b4845152ab9dfc52726148ea5af3d9))

## [2.31.1](https://github.com/Billos/Sparkleft/compare/2.31.0...2.31.1) (2026-04-19)

# [2.31.0](https://github.com/Billos/Sparkleft/compare/2.30.0...2.31.0) (2026-04-19)


### Features

* add configurable cron for budget sum-up job ([#76](https://github.com/Billos/Sparkleft/issues/76)) ([07ee46b](https://github.com/Billos/Sparkleft/commit/07ee46b348b8da46bf99198eb71472d192c9917d))

# [2.30.0](https://github.com/Billos/Sparkleft/compare/2.29.1...2.30.0) (2026-04-18)


### Features

* Control UI that merges Auto Import and Budget SumUp ([cc78d01](https://github.com/Billos/Sparkleft/commit/cc78d01f61cc58e7dad2963be367477e1cae92db))
* link to unified control page in templates ([c089959](https://github.com/Billos/Sparkleft/commit/c0899599e82dcbd757091e4239b7485077edb033))

## [2.29.1](https://github.com/Billos/Sparkleft/compare/2.29.0...2.29.1) (2026-04-18)


### Bug Fixes

* left over per day should count today ([fb644e8](https://github.com/Billos/Sparkleft/commit/fb644e8796a1a617f0eef87e6c71b8f1eeb0c0bb))

# [2.29.0](https://github.com/Billos/Sparkleft/compare/2.28.0...2.29.0) (2026-04-18)


### Features

* include daily remaining budget in summary ([f5e2c96](https://github.com/Billos/Sparkleft/commit/f5e2c96c78af7774e80c113b626c43c3a8f4634f))

# [2.28.0](https://github.com/Billos/Sparkleft/compare/2.27.1...2.28.0) (2026-04-18)


### Bug Fixes

* auto import unique notification key ([94a873c](https://github.com/Billos/Sparkleft/commit/94a873c4691905a18dc24b7abaf1db22be5559b2))
* remove useless line in the auto import notification ([ed2a291](https://github.com/Billos/Sparkleft/commit/ed2a29137d4715ee41df11fd508d72936db66dbc))
* review types ([bbe968c](https://github.com/Billos/Sparkleft/commit/bbe968c01cf512741a3b14403b29204dced146bf))
* types issue ([4eea49e](https://github.com/Billos/Sparkleft/commit/4eea49e192e0e8ea8d24eabf8d6e9cb7b2998414))
* update sdk to have default throwOnError ([b70d7e2](https://github.com/Billos/Sparkleft/commit/b70d7e2556a6600e48cdb5790e8985934669a4b4))


### Features

* add budget sumup link to notification template ([a4a9e57](https://github.com/Billos/Sparkleft/commit/a4a9e57f09d74b84ced8395f1d74ea69b2c2b1f8))
* add manual trigger page and endpoint ([e4b60ad](https://github.com/Billos/Sparkleft/commit/e4b60ad297e4bd86c96257ae47ade5e0e90d9822))
* BudgetSumUp Job ([c8d5560](https://github.com/Billos/Sparkleft/commit/c8d5560bf24f00431cbc0edeb6c7f1f2eed00d61))
* Hide some budgets in the sumup ([75d9f52](https://github.com/Billos/Sparkleft/commit/75d9f52361a26f183fad7e24f286866cd22fd953))
* trigger budget sum-up automatically after limit updates ([6f78b9b](https://github.com/Billos/Sparkleft/commit/6f78b9bdbe2ee21e62513cf131d0fcf13168a79e))

## [2.27.1](https://github.com/Billos/Sparkleft/compare/2.27.0...2.27.1) (2026-04-07)

# [2.27.0](https://github.com/Billos/Sparkleft/compare/2.26.1...2.27.0) (2026-04-07)


### Features

* Redis-backed notification lifecycle for auto-import ([#73](https://github.com/Billos/Sparkleft/issues/73)) ([9b4fea9](https://github.com/Billos/Sparkleft/commit/9b4fea9cc65fd9bc263e1aaebb5e5e4eefed01c4))

## [2.26.1](https://github.com/Billos/Sparkleft/compare/2.26.0...2.26.1) (2026-04-07)

# [2.26.0](https://github.com/Billos/Sparkleft/compare/2.25.1...2.26.0) (2026-04-07)


### Features

* add auto import UI URL link to auto import notification ([e9fb2ca](https://github.com/Billos/Sparkleft/commit/e9fb2ca85f5e01d6a7cc35060d8e56a8aac30158))

## [2.25.1](https://github.com/Billos/Sparkleft/compare/2.25.0...2.25.1) (2026-04-01)


### Bug Fixes

* repair gotify notifier ([801110c](https://github.com/Billos/Sparkleft/commit/801110c20a5e0e082ff2a69b35c489892f19ca6d))

# [2.25.0](https://github.com/Billos/Sparkleft/compare/2.24.0...2.25.0) (2026-04-01)


### Bug Fixes

* Validates budget existence before processing ([5f78fcc](https://github.com/Billos/Sparkleft/commit/5f78fcc10d6a2ac3bfe4c85376369df6c1d767aa))


### Features

* Adds robust error handling for API requests ([8074645](https://github.com/Billos/Sparkleft/commit/8074645148fe400ba3be945c5ab2d0535869d0f8))

# [2.24.0](https://github.com/Billos/Sparkleft/compare/2.23.0...2.24.0) (2026-03-30)


### Bug Fixes

* update dependencies ([#67](https://github.com/Billos/Sparkleft/issues/67)) ([6353b42](https://github.com/Billos/Sparkleft/commit/6353b424c1b3ce7e69e59ac16aa34eb8bdc49f55))


### Features

* use the dependency instead of the generated sdk ([efd4657](https://github.com/Billos/Sparkleft/commit/efd4657bb54a90f5e5f35abcb1e0667773303fe4))

# [2.23.0](https://github.com/Billos/Sparkleft/compare/2.22.4...2.23.0) (2026-03-30)


### Features

* Use the Heyapi instead of the legacy OpenAPI double folders ([#63](https://github.com/Billos/Sparkleft/issues/63)) ([d4bbf0a](https://github.com/Billos/Sparkleft/commit/d4bbf0ac2fbce49078c20824b62645a9a69a6b47)), closes [#64](https://github.com/Billos/Sparkleft/issues/64)

## [2.22.4](https://github.com/Billos/Sparkleft/compare/2.22.3...2.22.4) (2026-03-23)


### Bug Fixes

* trigger patch release on `style` commits ([#62](https://github.com/Billos/Sparkleft/issues/62)) ([e05456a](https://github.com/Billos/Sparkleft/commit/e05456a7ff7487f5f63ac357830c12e92f78775d))

## [2.22.3](https://github.com/Billos/Sparkleft/compare/2.22.2...2.22.3) (2026-03-23)


### Bug Fixes

* call Firefly III cron endpoint before triggering importer ([#60](https://github.com/Billos/Sparkleft/issues/60)) ([f99b92f](https://github.com/Billos/Sparkleft/commit/f99b92f4615fdcfa58d94f5eec56d41c6c09335e))

## [2.22.2](https://github.com/Billos/Sparkleft/compare/2.22.1...2.22.2) (2026-03-22)


### Bug Fixes

* Move auto-import scheduler setup into AutoImportJob.init() ([#59](https://github.com/Billos/Sparkleft/issues/59)) ([6417a0b](https://github.com/Billos/Sparkleft/commit/6417a0bc7d4eb76a517b5a866c6e0feb027bc0af))

## [2.22.1](https://github.com/Billos/Sparkleft/compare/2.22.0...2.22.1) (2026-03-22)


### Bug Fixes

*  Webhook calls manually the jobs and does not ask the AutoImport ([#58](https://github.com/Billos/Sparkleft/issues/58)) ([dbe4c6b](https://github.com/Billos/Sparkleft/commit/dbe4c6bff8c6fdfc9d6fffaa5d3689103df14d1c))

# [2.22.0](https://github.com/Billos/Sparkleft/compare/2.21.1...2.22.0) (2026-03-22)


### Features

* implement jobs as classes ([#56](https://github.com/Billos/Sparkleft/issues/56)) ([b0ee027](https://github.com/Billos/Sparkleft/commit/b0ee027145db049ca5ffe5b6519cc45e7731f571))

## [2.21.1](https://github.com/Billos/Sparkleft/compare/2.21.0...2.21.1) (2026-03-19)


### Bug Fixes

* Disable retries for auto-import jobs ([#55](https://github.com/Billos/Sparkleft/issues/55)) ([938e68d](https://github.com/Billos/Sparkleft/commit/938e68dc4aa899b413f2814e19325aea5a477923))

# [2.21.0](https://github.com/Billos/Sparkleft/compare/2.20.1...2.21.0) (2026-03-17)


### Features

* Add USE_API_TOKEN env var to optionally disable token protection ([#54](https://github.com/Billos/Sparkleft/issues/54)) ([0b3e236](https://github.com/Billos/Sparkleft/commit/0b3e2363a198c50ce1fafb1054959dca754157df))

## [2.20.1](https://github.com/Billos/Sparkleft/compare/2.20.0...2.20.1) (2026-03-15)


### Bug Fixes

* Make auto-import scheduling optional and configurable via env var ([#53](https://github.com/Billos/Sparkleft/issues/53)) ([58fb40e](https://github.com/Billos/Sparkleft/commit/58fb40eecc9d63912a402222f433bdca1b212fd1))

# [2.20.0](https://github.com/Billos/Sparkleft/compare/2.19.0...2.20.0) (2026-03-15)


### Features

* Repeatable job AutoImport  ([#52](https://github.com/Billos/Sparkleft/issues/52)) ([f28c431](https://github.com/Billos/Sparkleft/commit/f28c431a42e856cf841c6cad0a0b272817c90c07))

# [2.19.0](https://github.com/Billos/Sparkleft/compare/2.18.0...2.19.0) (2026-03-14)


### Features

* Send a notification on AutoImport complete ([#51](https://github.com/Billos/Sparkleft/issues/51)) ([fcfa1c4](https://github.com/Billos/Sparkleft/commit/fcfa1c4d228912f817ca702b486370eb47e83525))

# [2.18.0](https://github.com/Billos/Sparkleft/compare/2.17.0...2.18.0) (2026-03-14)


### Features

* Auto Import with UI ([#50](https://github.com/Billos/Sparkleft/issues/50)) ([957fb6f](https://github.com/Billos/Sparkleft/commit/957fb6f0051b6c2f0ee1c947ce72918f99b2767c))

# [2.17.0](https://github.com/Billos/Sparkleft/compare/2.16.0...2.17.0) (2026-03-12)


### Features

* deploy HTML coverage report to GitHub Pages on release ([#46](https://github.com/Billos/Sparkleft/issues/46)) ([3d64068](https://github.com/Billos/Sparkleft/commit/3d64068e73e895be804903dde8989a6a614a2ec1))

# [2.16.0](https://github.com/Billos/Sparkleft/compare/2.15.2...2.16.0) (2026-03-12)


### Features

* Add tests framework and coverage summary to release commit ([#45](https://github.com/Billos/Sparkleft/issues/45)) ([486d8fd](https://github.com/Billos/Sparkleft/commit/486d8fd5e0b10e53e8011fdad9d131b21885b609))

## [2.15.2](https://github.com/Billos/Sparkleft/compare/2.15.1...2.15.2) (2026-03-10)


### Bug Fixes

* Refactor and type the template parameters ([#43](https://github.com/Billos/Sparkleft/issues/43)) ([54d9359](https://github.com/Billos/Sparkleft/commit/54d9359a90121ee4d763bef0f9c504b75e40a30b))

## [2.15.1](https://github.com/Billos/Sparkleft/compare/2.15.0...2.15.1) (2026-03-10)


### Bug Fixes

* budget overspend notification missing line breaks ([#42](https://github.com/Billos/Sparkleft/issues/42)) ([003c84d](https://github.com/Billos/Sparkleft/commit/003c84d357ad350033d0c678e99bc0d91f7e2c00))

# [2.15.0](https://github.com/Billos/Sparkleft/compare/2.14.0...2.15.0) (2026-03-10)


### Features

* Nunjucks to render the notifications([#39](https://github.com/Billos/Sparkleft/issues/39)) ([84b2924](https://github.com/Billos/Sparkleft/commit/84b2924119818997b4bf8ce82ce4e1acabf963db)), closes [#40](https://github.com/Billos/Sparkleft/issues/40)

# [2.14.0](https://github.com/Billos/Sparkleft/compare/2.13.2...2.14.0) (2026-03-10)


### Features

* Add budgets link to overspend notification ([74d59df](https://github.com/Billos/Sparkleft/commit/74d59dfbfb9baf5c1eca71dbf338dd9777a144ad))

## [2.13.2](https://github.com/Billos/Sparkleft/compare/2.13.1...2.13.2) (2026-03-08)


### Bug Fixes

* Add error info to "Delaying job" log message ([#37](https://github.com/Billos/Sparkleft/issues/37)) ([dc64e21](https://github.com/Billos/Sparkleft/commit/dc64e21711d0dbf333d9a71e5bbd762f321a1f49))

## [2.13.1](https://github.com/Billos/Sparkleft/compare/2.13.0...2.13.1) (2026-03-06)


### Bug Fixes

* update package.json version during semantic-release ([#36](https://github.com/Billos/Sparkleft/issues/36)) ([5d01378](https://github.com/Billos/Sparkleft/commit/5d01378e3e3120622ae57acecacf31c34e0cfd17))

# [2.13.0](https://github.com/Billos/Sparkleft/compare/2.12.3...2.13.0) (2026-03-06)


### Features

* add /about page ([#35](https://github.com/Billos/Sparkleft/issues/35)) ([a21d7f7](https://github.com/Billos/Sparkleft/commit/a21d7f7a76894cf17497a56dd83107af8e79173d))

## [2.12.3](https://github.com/Billos/Sparkleft/compare/2.12.2...2.12.3) (2026-03-06)


### Bug Fixes

* missing await on hasMessageIdImpl and add debug logging for absent messages in GotifyNotifier ([#34](https://github.com/Billos/Sparkleft/issues/34)) ([3dfc560](https://github.com/Billos/Sparkleft/commit/3dfc5601268cdf358a992a93b39525b6e5a1fddc))

## [2.12.2](https://github.com/Billos/Sparkleft/compare/2.12.1...2.12.2) (2026-03-06)


### Bug Fixes

* Ensure transaction.notes is not null in notifier.unsetMessageId ([ac57bc2](https://github.com/Billos/Sparkleft/commit/ac57bc2692acea060825b0b194abb4de3f1f9e84))
* null check for transaction.notes in unsetMessageId ([4a8155c](https://github.com/Billos/Sparkleft/commit/4a8155c6904f853d2ba9171f411d0cdacd18d862))

## [2.12.1](https://github.com/Billos/Sparkleft/compare/2.12.0...2.12.1) (2026-03-03)


### Bug Fixes

* Repair new category pattern ([0525b99](https://github.com/Billos/Sparkleft/commit/0525b99f231fb9b0af0695c9fcc43c72b2792209))

# [2.12.0](https://github.com/Billos/Sparkleft/compare/2.11.3...2.12.0) (2026-03-03)


### Features

* Add job to clean up notification messages when a transaction is updated ([0651657](https://github.com/Billos/Sparkleft/commit/0651657999066de8e33280e8ebfe7ac349d31dc8))
* add job to remove transaction messages when updated ([2336714](https://github.com/Billos/Sparkleft/commit/23367148b9bafdee36c4bdaf1cef430555af7786))

## [2.11.3](https://github.com/Billos/Sparkleft/compare/2.11.2...2.11.3) (2026-03-01)


### Bug Fixes

* improve description in set category template ([a673494](https://github.com/Billos/Sparkleft/commit/a673494dc11977509e47c83c460c81605514c600))

## [2.11.2](https://github.com/Billos/Sparkleft/compare/2.11.1...2.11.2) (2026-03-01)


### Bug Fixes

* repair and simplify the transaction link ([265a844](https://github.com/Billos/Sparkleft/commit/265a8443bf405dfd0b9697c23288db2f2ba245c6))

## [2.11.1](https://github.com/Billos/Sparkleft/compare/2.11.0...2.11.1) (2026-03-01)


### Bug Fixes

* move public and templates folder to root ([300f10c](https://github.com/Billos/Sparkleft/commit/300f10c73e17f1ec83f21a9d7a9807ac85f17d30))

# [2.11.0](https://github.com/Billos/Sparkleft/compare/2.10.2...2.11.0) (2026-03-01)


### Features

* add a link to the selection of categories in the uncategorized transaction message ([26fa67b](https://github.com/Billos/Sparkleft/commit/26fa67bb81fa7dbc47df5b0416532bd046c03adb))
* Add Pug templating and static asset serving ([b1e59d0](https://github.com/Billos/Sparkleft/commit/b1e59d07c21be8de3fd7475315c4052ee79f0b3f))
* Create new category in the set category UI ([c06bbc8](https://github.com/Billos/Sparkleft/commit/c06bbc84a5478539d0515e33e4e2a2037994363a))
* Generic css style ([77bae8e](https://github.com/Billos/Sparkleft/commit/77bae8ec110107d2da149c8d5aed77651792b37f))
* Web UI to reach manually set the Category, not hiding the categories ([27d1bd5](https://github.com/Billos/Sparkleft/commit/27d1bd58e691358d84695e86b2d0fc4a6b106faf))

## [2.10.2](https://github.com/Billos/Sparkleft/compare/2.10.1...2.10.2) (2026-02-28)


### Bug Fixes

* Reorder link placement in transaction notification messages ([d5b17b8](https://github.com/Billos/Sparkleft/commit/d5b17b8ce8744254c881fe02b1e0bfa516710e91))

## [2.10.1](https://github.com/Billos/Sparkleft/compare/2.10.0...2.10.1) (2026-02-28)


### Bug Fixes

* Format API call links as bulleted list instead of pipe-delimited inline ([00c6771](https://github.com/Billos/Sparkleft/commit/00c6771f6d4fc9dd1b07ddc4b7e7d847eb8d8f45))

# [2.10.0](https://github.com/Billos/Sparkleft/compare/2.9.4...2.10.0) (2026-02-28)


### Features

* Add HIDDEN_CATEGORIES environment variable to filter available categories ([2fe03de](https://github.com/Billos/Sparkleft/commit/2fe03de1b64242f0e68ed1a930cc507ce021a3d2))

## [2.9.4](https://github.com/Billos/Sparkleft/compare/2.9.3...2.9.4) (2026-02-16)


### Bug Fixes

* Prevents deleting non-existent messages ([7af32dc](https://github.com/Billos/Sparkleft/commit/7af32dc4cf8745a0b87414ff12eedeffc7fc8aa9))

## [2.9.3](https://github.com/Billos/Sparkleft/compare/2.9.2...2.9.3) (2026-02-16)


### Bug Fixes

* Adapts budget ID handling in webhook ([1e008fb](https://github.com/Billos/Sparkleft/commit/1e008fbe8c3aa92b1bb1187c14e5998e8d70132b))
* Handles missing budgetId in job ([6471358](https://github.com/Billos/Sparkleft/commit/6471358752a578d0865ca637f0447ee2929fce8a))
* Updates Firefly III API definition ([8e01ef5](https://github.com/Billos/Sparkleft/commit/8e01ef5685768a6ecb35e1cb4767f8191d023564))

## [2.9.3](https://github.com/Billos/Sparkleft/compare/2.9.2...2.9.3) (2026-02-16)


### Bug Fixes

* Adapts budget ID handling in webhook ([1e008fb](https://github.com/Billos/Sparkleft/commit/1e008fbe8c3aa92b1bb1187c14e5998e8d70132b))
* Updates Firefly III API definition ([8e01ef5](https://github.com/Billos/Sparkleft/commit/8e01ef5685768a6ecb35e1cb4767f8191d023564))

## [2.9.2](https://github.com/Billos/Sparkleft/compare/2.9.1...2.9.2) (2026-02-16)


### Bug Fixes

* Corrects budget trigger log format ([85909f2](https://github.com/Billos/Sparkleft/commit/85909f2d1a2076038cc9c9a96aa9772d87632608))

## [2.9.1](https://github.com/Billos/Sparkleft/compare/2.9.0...2.9.1) (2026-02-16)


### Bug Fixes

* Adds logging for webhook triggers ([60737f1](https://github.com/Billos/Sparkleft/commit/60737f1b1bd26cde26a1ec3a5e34078f11729566))

# [2.9.0](https://github.com/Billos/Sparkleft/compare/2.8.1...2.9.0) (2026-02-14)


### Bug Fixes

* Increasing delay between 2 fails ([cd62e35](https://github.com/Billos/Sparkleft/commit/cd62e35d08dfd6783b98b42e98bd2b0cc699e436))


### Features

* Adds logging to init function in queue jobs ([d28bc2b](https://github.com/Billos/Sparkleft/commit/d28bc2b7759c2e852e25af6bc52c5af63793adbc))

## [2.8.1](https://github.com/Billos/Sparkleft/compare/2.8.0...2.8.1) (2026-02-08)


### Bug Fixes

* Prevents running Paypal job without token ([8ca6673](https://github.com/Billos/Sparkleft/commit/8ca6673ff309dccaf1f5f2d2a6966b61b0677a82))

# [2.8.0](https://github.com/Billos/Sparkleft/compare/2.7.0...2.8.0) (2026-02-04)


### Features

* Adds endpoint job queue ([d907a56](https://github.com/Billos/Sparkleft/commit/d907a562cae053fba8b017cca86a3a7d0a197ec8))
* Adds transaction update jobs ([5338e3d](https://github.com/Billos/Sparkleft/commit/5338e3d3ba7157a431df548be860c16b6b9e3c5b))
* Moves transaction update logic to background jobs. ([ce8b685](https://github.com/Billos/Sparkleft/commit/ce8b6858b526cfa5d24632a172c539be76f3e373))

# [2.7.0](https://github.com/Billos/Sparkleft/compare/2.6.0...2.7.0) (2026-02-01)


### Features

* Cleans up delayed job messages when completed ([b6a33b6](https://github.com/Billos/Sparkleft/commit/b6a33b60422413c6f501bb36babcabf4f67f2db8))

# [2.6.0](https://github.com/Billos/Sparkleft/compare/2.5.2...2.6.0) (2026-01-29)


### Bug Fixes

* Improves job failure messages ([a25626c](https://github.com/Billos/Sparkleft/commit/a25626cd5903e7f9a892effb76d9694338fc1aa9))


### Features

* Delay failed jobs ([f208c1f](https://github.com/Billos/Sparkleft/commit/f208c1f0e52113c78a83d5f12035463d3af1f490))
* Initializes job definitions on worker start ([ee9a4b0](https://github.com/Billos/Sparkleft/commit/ee9a4b024eac5426b93509055ef46205d707af7c))

## [2.5.2](https://github.com/Billos/Sparkleft/compare/2.5.1...2.5.2) (2026-01-29)


### Bug Fixes

* Adds budget limit check job ([ceffb21](https://github.com/Billos/Sparkleft/commit/ceffb2152b6ee91b6c4a6e0cb88168e83a0fbb52))

## [2.5.1](https://github.com/Billos/Sparkleft/compare/2.5.0...2.5.1) (2026-01-23)


### Bug Fixes

* Quick improvment for logs ([82a2a58](https://github.com/Billos/Sparkleft/commit/82a2a580745cc3f9051a704036657e8fd9d0d9cc))

# [2.5.0](https://github.com/Billos/Sparkleft/compare/2.4.0...2.5.0) (2026-01-23)


### Features

* Check Budget Limit is a Job & not done by Update Automatic Budgets ([e9aef3b](https://github.com/Billos/Sparkleft/commit/e9aef3bfa190505b13b80afa3c7d5adfd5094816))
* Move update Bills budget limit to its own job ([88767a7](https://github.com/Billos/Sparkleft/commit/88767a7d270a2b61f4b99941d65b329c6f5e9582))
* Move Update Leftovers Budget limit to its own job ([9af508d](https://github.com/Billos/Sparkleft/commit/9af508d9f835076795b3773cfbe32b1f39022d9e))
* Prepare Budget Jobs ([2317e90](https://github.com/Billos/Sparkleft/commit/2317e9032c9fbca26dd4e1fb7cfdeb8adbfcb77f))
* use budget id rather than name to define Bills Budget ([ddfd20b](https://github.com/Billos/Sparkleft/commit/ddfd20b69a536f6a3b9a0161f38a12328a1fb3d5))
* use leftovers id rather than name to define Leftovers Budget ([9d72cd2](https://github.com/Billos/Sparkleft/commit/9d72cd29ba27fa9c3e9487c03481994fee33cd22))

# [2.4.0](https://github.com/Billos/Sparkleft/compare/2.3.1...2.4.0) (2026-01-22)


### Bug Fixes

* fast return when not needed in paypal linking ([35a489d](https://github.com/Billos/Sparkleft/commit/35a489dee4af5a8609091b9a92d6345d7bf71801))


### Features

* Do not clean the queue at process start and exit as we have deduplication ([11980b5](https://github.com/Billos/Sparkleft/commit/11980b50af18974ffe618ec627953e5d29f68886))

## [2.3.1](https://github.com/Billos/Sparkleft/compare/2.3.0...2.3.1) (2026-01-22)


### Bug Fixes

* Keeping the jobs in Redis, for analytics purpose ([eb1f5c7](https://github.com/Billos/Sparkleft/commit/eb1f5c7c0aa39ae8a8249d429abfb6cca73cbb7e))

# [2.3.0](https://github.com/Billos/Sparkleft/compare/2.2.2...2.3.0) (2026-01-22)


### Bug Fixes

* improve perfs of updateLeftoversBudget ([34e8f93](https://github.com/Billos/Sparkleft/commit/34e8f93c85d41cb9d0a143873c1fda75d2b9998f))
* transactionId is an optionnal parameter of the jobs ([4bcea41](https://github.com/Billos/Sparkleft/commit/4bcea416852f57862a02f8827a16dce25b2ee74f))


### Features

* Allow to check is a message exists in a transactionHandler ([84511c6](https://github.com/Billos/Sparkleft/commit/84511c66f222d45008d5792036fdc3e75a81f28e))
* Create a new message if the transactionHandler does not have the defined id ([a7b208c](https://github.com/Billos/Sparkleft/commit/a7b208c6be6550f92ec24214804b41110a8097d4))
* improve logging of start and end of jobs ([82fdbae](https://github.com/Billos/Sparkleft/commit/82fdbaec04e10e660b5baa8b495fb930b413064b))
* Review delays of jobs ([d2c1c72](https://github.com/Billos/Sparkleft/commit/d2c1c7201bf6e7cc638a647823efc751c0547457))
* Use a proper debounce when trying to start twice the same job ([862676c](https://github.com/Billos/Sparkleft/commit/862676c083d9226c1e8349ab032095553aa423fc))

## [2.2.2](https://github.com/Billos/Sparkleft/compare/2.2.1...2.2.2) (2026-01-20)


### Bug Fixes

* Update LINK_PAYPAL_TRANSACTIONS delay to 40 seconds ([7de0236](https://github.com/Billos/Sparkleft/commit/7de02364bf0cf131ef196d4524456a98e928fd3c))

## [2.2.1](https://github.com/Billos/Sparkleft/compare/2.2.0...2.2.1) (2026-01-19)


### Bug Fixes

* Awaits job execution in worker ([f4f9dee](https://github.com/Billos/Sparkleft/commit/f4f9deefc757f99fccadb7ef0a18c8330d8260f6))

# [2.2.0](https://github.com/Billos/Sparkleft/compare/2.1.0...2.2.0) (2026-01-19)


### Features

* Logs job duration ([8787a90](https://github.com/Billos/Sparkleft/commit/8787a90b412b5c470d3b537516ddc217fc936ac7))

# [2.1.0](https://github.com/Billos/Sparkleft/compare/2.0.0...2.1.0) (2026-01-19)


### Features

* Adds asap option to delay ([81f735c](https://github.com/Billos/Sparkleft/commit/81f735c014796deea782d72a3b2dbfdf15685076))

# [2.0.0](https://github.com/Billos/Sparkleft/compare/1.21.1...2.0.0) (2026-01-18)


### Features

* Renames project to Sparkleft ([0651df4](https://github.com/Billos/Sparkleft/commit/0651df4d7fce37f56462d28547e7c23a914a6917))


### BREAKING CHANGES

* Renames the project from Firefly iii Leftover Manager to Sparkleft.

## [1.21.1](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.21.0...1.21.1) (2026-01-18)


### Bug Fixes

* Removes debugging logs ([85a53cb](https://github.com/Billos/firefly-iii-leftover-manager/commit/85a53cb4c3ad6fe479039d755a71925818d198fe))

# [1.21.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.20.2...1.21.0) (2026-01-18)


### Bug Fixes

* Enforces no console statements ([9201e04](https://github.com/Billos/firefly-iii-leftover-manager/commit/9201e04aa41625583335bc7a3ad3c9d6006b9564))


### Features

* Adds API token authentication ([1109e3d](https://github.com/Billos/firefly-iii-leftover-manager/commit/1109e3d511e18f53dfabbacd79ab6ec4cb665a20))
* Adds pino logging for improved debugging ([f0c066c](https://github.com/Billos/firefly-iii-leftover-manager/commit/f0c066c0a53ccf39d9974e3b86d3c56e3c861f02))
* Adds webhook verification ([9d67b8f](https://github.com/Billos/firefly-iii-leftover-manager/commit/9d67b8f667dc2147c4fc7c64401225bb80debeff))
* Server Worker architecture ([361c0c0](https://github.com/Billos/firefly-iii-leftover-manager/commit/361c0c0c755c44749fcc2418beae8cc4e1d93714))
* Updates webhook route ([7859932](https://github.com/Billos/firefly-iii-leftover-manager/commit/78599322653dec2d093b4c8d1dbf4c41e040c099))

## [1.20.2](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.20.1...1.20.2) (2026-01-18)


### Bug Fixes

* Centralizes job delay logic ([d7a9518](https://github.com/Billos/firefly-iii-leftover-manager/commit/d7a9518f8e093b11983bcf0ed3fbc7e862984e35))

## [1.20.1](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.20.0...1.20.1) (2026-01-17)


### Bug Fixes

* Adjusts delays for queue processing ([7b383a0](https://github.com/Billos/firefly-iii-leftover-manager/commit/7b383a0f102768898714daa2273651aad693121c))
* Log delay before adding a job ([53c05cb](https://github.com/Billos/firefly-iii-leftover-manager/commit/53c05cbae78fbe9f082cd77b5bdfe863f361b37d))
* Logs job delay when adding to queue ([7917228](https://github.com/Billos/firefly-iii-leftover-manager/commit/79172282927db12939e373e86a37dd5c3b788d98))

# [1.20.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.19.0...1.20.0) (2026-01-16)


### Bug Fixes

* Avoid double Unbudgeted message for a transaction ([64083ba](https://github.com/Billos/firefly-iii-leftover-manager/commit/64083bad4825f9d3968bd4f62c31253f1e69496c))


### Features

* Delay job executions ([495d7a4](https://github.com/Billos/firefly-iii-leftover-manager/commit/495d7a4bff8bcfa5b44b1dfa4e903d967e1313e0))

# [1.19.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.18.0...1.19.0) (2026-01-15)


### Features

* Prevent duplicate transactionJob entries in queue ([d245e4c](https://github.com/Billos/firefly-iii-leftover-manager/commit/d245e4c27f9c478a3aa10b8380f1162a989230dd))

# [1.18.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.17.3...1.18.0) (2026-01-09)


### Bug Fixes

* **queue:** Forgot to handle the transaction jobs ([8fde8ab](https://github.com/Billos/firefly-iii-leftover-manager/commit/8fde8ab1569f18ba23e16b0b5dec859f3756eb0b))


### Features

* **webhook:** Adds ANY trigger as transaction jobs ([253e77b](https://github.com/Billos/firefly-iii-leftover-manager/commit/253e77b3c9fb2c2b63db9108078b004f7bf4cb5d))

## [1.17.3](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.17.2...1.17.3) (2026-01-08)


### Bug Fixes

* **webhook:** Corrects webhook job execution ([18c9c5d](https://github.com/Billos/firefly-iii-leftover-manager/commit/18c9c5d320bb39a5a0c03b542687a460dee6176b))

## [1.17.2](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.17.1...1.17.2) (2026-01-06)


### Bug Fixes

* disable webhooks when setting transaction category ([8b14244](https://github.com/Billos/firefly-iii-leftover-manager/commit/8b142441ee9ae186dae11e0d67702fe4d85d6013))
* prevent webhooks from firing when setting transaction category ([93dd994](https://github.com/Billos/firefly-iii-leftover-manager/commit/93dd994b93e8cb4193f5bebb3d4de1ee3e27cfb1))

## [1.17.1](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.17.0...1.17.1) (2026-01-03)


### Bug Fixes

* Smaller docker size ([0a6cba0](https://github.com/Billos/firefly-iii-leftover-manager/commit/0a6cba0eb3b56d10191fb995788060f48228800c))

# [1.17.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.16.3...1.17.0) (2026-01-03)


### Bug Fixes

* npm install ([435c34b](https://github.com/Billos/firefly-iii-leftover-manager/commit/435c34b091d050b15a6bddd54a4a5a5a553ea9d4))


### Features

* Github Actions ([afd45f4](https://github.com/Billos/firefly-iii-leftover-manager/commit/afd45f4041e9d0be343bc351fd3012405ddf898f))

## [1.16.3](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.16.2...1.16.3) (2025-12-18)


### Bug Fixes

* **queue:** add options to remove jobs on completion or failure ([5b1513d](https://github.com/Billos/firefly-iii-leftover-manager/commit/5b1513dbaf47c3ffe2a7f24428f1c000c96718cb))
* **queue:** ensure obliteration of jobs is forced during queue initialization ([59f3206](https://github.com/Billos/firefly-iii-leftover-manager/commit/59f320667159369183ba977ea7f0f2dae44e88d5))
* **transaction:** add alert message type and improve job failure handling ([0aed227](https://github.com/Billos/firefly-iii-leftover-manager/commit/0aed2277a2d3b7a9c92cd50bb8775cb45430d1cb))

## [1.16.2](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.16.1...1.16.2) (2025-12-18)


### Bug Fixes

* **budget:** disable webhook notifications when updating budget limits ([0de256a](https://github.com/Billos/firefly-iii-leftover-manager/commit/0de256a426e2210e230914a1847fd7dab82020da))
* **lint:** ignore types ([bcf1363](https://github.com/Billos/firefly-iii-leftover-manager/commit/bcf136392f50719075c92e43372bb78f23681947))

## [1.16.1](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.16.0...1.16.1) (2025-12-18)


### Bug Fixes

* **queue:** remove options to delete jobs on completion or failure,  just keeping the max 5K limit ([6a645ae](https://github.com/Billos/firefly-iii-leftover-manager/commit/6a645ae965e7d743292017287df10522629a5a03))

# [1.16.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.15.0...1.16.0) (2025-12-16)


### Bug Fixes

* **unbudgetedTransactions:** correct variable name for budgets retrieval ([fa91ce6](https://github.com/Billos/firefly-iii-leftover-manager/commit/fa91ce658cd80de8c0375b1c938cc492d423a099))


### Features

* **queue:** add options to remove jobs on completion or failure ([1c18e37](https://github.com/Billos/firefly-iii-leftover-manager/commit/1c18e377c52c68332ec07e191aee6a67cfdcad74))

# [1.15.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.14.5...1.15.0) (2025-09-27)


### Features

* **budget:** implement reviewBudgetLimit function ([065ef85](https://github.com/Billos/firefly-iii-leftover-manager/commit/065ef8510790e86432189bdd140c2c62b644c2c7))
* **transactionHandler:** add notify method and implementation in Discord and Gotify handlers ([ea1d3f1](https://github.com/Billos/firefly-iii-leftover-manager/commit/ea1d3f1ac3875ad8a7a2879db5b587540174c57f))
* **updateAutomaticBudgets:** add review for underbudgeted budgets ([18a1d1a](https://github.com/Billos/firefly-iii-leftover-manager/commit/18a1d1a519dffa642cc9e2a9f20526130a35114b))

## [1.14.5](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.14.4...1.14.5) (2025-09-13)


### Bug Fixes

* **updateBudgets:** prevent unnecessary updates if amount is unchanged ([58c2f3f](https://github.com/Billos/firefly-iii-leftover-manager/commit/58c2f3f17c360d81dea5676a35a1e902e0dab0b3))

## [1.14.4](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.14.3...1.14.4) (2025-09-06)


### Bug Fixes

* **updateLeftoversBudget:** remove unused import for InsightGroup ([6d677b1](https://github.com/Billos/firefly-iii-leftover-manager/commit/6d677b14783e009aefc55891d51777733600e9d7))
* **updateLeftoversBudget:** repair leftover budget compute ([3624038](https://github.com/Billos/firefly-iii-leftover-manager/commit/3624038160053201d79e0ba6b13b8755c92280d0))

## [1.14.4](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.14.3...1.14.4) (2025-09-06)


### Bug Fixes

* **updateLeftoversBudget:** repair leftover budget compute ([3624038](https://github.com/Billos/firefly-iii-leftover-manager/commit/3624038160053201d79e0ba6b13b8755c92280d0))

## [1.14.3](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.14.2...1.14.3) (2025-08-31)


### Bug Fixes

* **budget:** leftover budget is computed even if budgets have no expenses yet ([990201f](https://github.com/Billos/firefly-iii-leftover-manager/commit/990201f809b7660ec7db3dc4d7dc52e5994aaed2))

## [1.14.2](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.14.1...1.14.2) (2025-08-25)


### Bug Fixes

* **API:** update API clients ([99dfcd0](https://github.com/Billos/firefly-iii-leftover-manager/commit/99dfcd012abe5f8f3088bd19853de92d3d4a7e96))
* **budget:** integrate InsightService for accurate budget calculations in updateLeftoversBudget function ([62663a1](https://github.com/Billos/firefly-iii-leftover-manager/commit/62663a18fed63fdebd910b425ef3b26304b169fd))
* **budget:** safe call to update a budget limit ([c20f8c3](https://github.com/Billos/firefly-iii-leftover-manager/commit/c20f8c358f568fea755dbd7248bd52390090eadc))
* **lint:** repair lint ([3edbb26](https://github.com/Billos/firefly-iii-leftover-manager/commit/3edbb26a42005968fab66613ba06fe8ab60f6c4a))

## [1.14.2](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.14.1...1.14.2) (2025-08-25)


### Bug Fixes

* **API:** update API clients ([99dfcd0](https://github.com/Billos/firefly-iii-leftover-manager/commit/99dfcd012abe5f8f3088bd19853de92d3d4a7e96))
* **budget:** integrate InsightService for accurate budget calculations in updateLeftoversBudget function ([62663a1](https://github.com/Billos/firefly-iii-leftover-manager/commit/62663a18fed63fdebd910b425ef3b26304b169fd))
* **budget:** safe call to update a budget limit ([c20f8c3](https://github.com/Billos/firefly-iii-leftover-manager/commit/c20f8c358f568fea755dbd7248bd52390090eadc))

## [1.14.1](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.14.0...1.14.1) (2025-07-31)


### Bug Fixes

* **budget:** handle missing spent amount correctly in updateLeftoversBudget function ([8399b31](https://github.com/Billos/firefly-iii-leftover-manager/commit/8399b31c7ed45c9d1d03ab5ee0946f92fdd7811f))

# [1.14.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.13.0...1.14.0) (2025-07-31)


### Features

* **date:** replace DateTime with getDateNow utility for date handling ([813393d](https://github.com/Billos/firefly-iii-leftover-manager/commit/813393d3f2c476aa2035e32b285a6dadf6ec53e8))

# [1.13.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.12.0...1.13.0) (2025-07-31)


### Features

* **date:** new function to get a Date ([f95b28d](https://github.com/Billos/firefly-iii-leftover-manager/commit/f95b28d7e38edd7306f438a4a20da2da18fe4920))

# [1.12.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.11.1...1.12.0) (2025-07-23)


### Features

* **transactions:** stop updating messages in TransactionHandler ([9a16aa9](https://github.com/Billos/firefly-iii-leftover-manager/commit/9a16aa90bc4611c5eccd2e9ee7c3be10ecbbbe10))

## [1.11.1](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.11.0...1.11.1) (2025-06-24)


### Bug Fixes

* **linkPaypalTransactions:** filter unlinked transactions by type and improve logging ([de722f3](https://github.com/Billos/firefly-iii-leftover-manager/commit/de722f326843135e3c8bd157120afa074cf85555))

# [1.11.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.10.0...1.11.0) (2025-06-24)


### Bug Fixes

* **messages:** deleteAllMessages at service init ([d07878e](https://github.com/Billos/firefly-iii-leftover-manager/commit/d07878edbc1beb1e1fe28684e9d981659c663a39))


### Features

* **BullMQ:** integrate BullMQ for task management and add Redis configuration ([26f9f5d](https://github.com/Billos/firefly-iii-leftover-manager/commit/26f9f5de9a1599cfbf6ec142647903bfda0ee5a7))

# [1.10.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.9.3...1.10.0) (2025-06-23)


### Bug Fixes

* **getTransactionShowLink:** update service URL to use env.serviceUrl ([ccc609b](https://github.com/Billos/firefly-iii-leftover-manager/commit/ccc609b8a44291b0d7be1aa953c53c53eee3a1b8))
* **gotify:** dynamic title assignment in sendMessageImpl based on message type ([294db41](https://github.com/Billos/firefly-iii-leftover-manager/commit/294db412437afcf382c4acd2080d02a50f7a3300))
* **gotify:** handle potential errors when deleting messages in updateMessageImpl ([2739a45](https://github.com/Billos/firefly-iii-leftover-manager/commit/2739a45247566eafe17eb81c1431732775cf4e93))
* **link:** revert using the bad url ([818741d](https://github.com/Billos/firefly-iii-leftover-manager/commit/818741dc5955372f248c4d164f60e582a0e4ed68))
* **settingBudgetForTransaction:** ensure proper response handling when transaction is not found ([873abae](https://github.com/Billos/firefly-iii-leftover-manager/commit/873abaebd3e776c1e70b4bbe567ee144c11d469c))
* **settingBudgetForTransaction:** remove duplicate response handling when transaction is not found ([b3f986a](https://github.com/Billos/firefly-iii-leftover-manager/commit/b3f986a8b37a62fce27511856a542287aedeed26))


### Features

* **message:** multiple message types ([cb60dfc](https://github.com/Billos/firefly-iii-leftover-manager/commit/cb60dfc5c10d073a73830561a6f923c0d5827997))
* **transaction:** handle uncategorized transactions ([886a9b3](https://github.com/Billos/firefly-iii-leftover-manager/commit/886a9b37e818383da3fda45085436c206575941d))
* **transaction:** move getTransactionShowLink function to its own module ([2d7900b](https://github.com/Billos/firefly-iii-leftover-manager/commit/2d7900b54b47ab5704ea9f8f3c78263e496fce94))

## [1.9.3](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.9.2...1.9.3) (2025-06-18)


### Bug Fixes

* **linkPaypalTransactions:** improve logging for unlinked Paypal transactions ([ba30f7d](https://github.com/Billos/firefly-iii-leftover-manager/commit/ba30f7d7cc378c32bcd23f768fe74fe2279570c4))
* **linkPaypalTransactions:** refine filtering of Firefly III transactions to include only those with "PayPal" in the description ([72b1e88](https://github.com/Billos/firefly-iii-leftover-manager/commit/72b1e88c1e566b8eba4b1b808023af980cc79f05))
* **linkPaypalTransactions:** update start date to 20 days ago for transaction retrieval ([8ddad55](https://github.com/Billos/firefly-iii-leftover-manager/commit/8ddad55a97c1d1bd1e998416bcf7ad9b4b1ed6b8))

## [1.9.2](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.9.1...1.9.2) (2025-04-27)


### Bug Fixes

* **transaction:** handle message deletion error gracefully ([d9f718c](https://github.com/Billos/firefly-iii-leftover-manager/commit/d9f718c66d3ebfb065fe4d2b0f007839b8bba89a))

## [1.9.1](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.9.0...1.9.1) (2025-04-02)


### Bug Fixes

* **updateBillsBudgetLimit:** refactor budget limit handling and improve limit creation logic ([49cea4c](https://github.com/Billos/firefly-iii-leftover-manager/commit/49cea4c2ed264d4b79cea3ede65ce60baaac7daf))
* **updateLeftoversBudget:** enhance budget limit creation and update logic ([0e83741](https://github.com/Billos/firefly-iii-leftover-manager/commit/0e837417e666b1a61f563ba80ed868782e863c8f))

# [1.9.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.8.13...1.9.0) (2025-03-31)


### Bug Fixes

* **linkPaypalTransactions:** adjust date range and improve transaction filtering ([bfa7859](https://github.com/Billos/firefly-iii-leftover-manager/commit/bfa78596a35ed922afd7b69b594e648709fddf01))
* **updateLeftoversBudget:** handle negative budget leftover correctly ([2df445f](https://github.com/Billos/firefly-iii-leftover-manager/commit/2df445f571d3780cdd1cdc456935782e67e5b7df))


### Features

* **CodeQL:** Create codeql.yml ([bdde612](https://github.com/Billos/firefly-iii-leftover-manager/commit/bdde612d0ac12b6f4c3ea6f8b1c7edb6ba916a87))

## [1.8.13](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.8.12...1.8.13) (2025-02-22)


### Bug Fixes

* **deps:** remove tslog from dependencies ([30b22d3](https://github.com/Billos/firefly-iii-leftover-manager/commit/30b22d3e2138709dfeaa0e345eb6559cd57263ad))
* **docker:** expose port 3000 in Dockerfile ([28ba50f](https://github.com/Billos/firefly-iii-leftover-manager/commit/28ba50f4586e7d5c4cc1383da5bfd0554df91380))
* **docker:** update Dockerfile for production image and change entrypoint to npm ([6c4ab75](https://github.com/Billos/firefly-iii-leftover-manager/commit/6c4ab754962f759ea7d12867e57f01c82a7778c7))
* **scripts:** use --no-cache option in docker build command ([08c6b5a](https://github.com/Billos/firefly-iii-leftover-manager/commit/08c6b5a635f8fe19f732228dd53a44ad2d892a4f))
* **tsconfig:** update module and moduleResolution to NodeNext, exclude build directory ([34caca3](https://github.com/Billos/firefly-iii-leftover-manager/commit/34caca373129fcbc229facd7aade5c2fa27e6bd0))

## [1.8.12](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.8.11...1.8.12) (2025-02-22)


### Bug Fixes

* **docker:** copy node_modules from builder stage to optimize Docker image ([8335bf1](https://github.com/Billos/firefly-iii-leftover-manager/commit/8335bf1463b95c195dc4a5dd8b3b97a0de2b6995))

## [1.8.11](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.8.10...1.8.11) (2025-02-22)


### Bug Fixes

* **docker:** update Node.js version and optimize Dockerfile for multi-stage builds ([e108bf1](https://github.com/Billos/firefly-iii-leftover-manager/commit/e108bf11a40bb6a5761b9a1b1910b9425beaed2b))

## [1.8.10](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.8.9...1.8.10) (2025-02-13)


### Bug Fixes

* **budget:** budget limit is the LeftOver + already spent ([67995bb](https://github.com/Billos/firefly-iii-leftover-manager/commit/67995bb65e9ccff6d7bf08addf7f6f31dcc667dd))

## [1.8.9](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.8.8...1.8.9) (2025-02-11)


### Bug Fixes

* **budget:** filter inactive bills when updating budget limits ([8b82e51](https://github.com/Billos/firefly-iii-leftover-manager/commit/8b82e5126406abc921243c0b2f133255790ca672))
* **budget:** improve leftover budget calculation using the leftover of this budget ([0caaf5d](https://github.com/Billos/firefly-iii-leftover-manager/commit/0caaf5d1186711b9b3ec5d4c6583509d53c69190))
* **budget:** update auto budgets at start ([832b487](https://github.com/Billos/firefly-iii-leftover-manager/commit/832b4872ec78d54e552d75f436ef95a8f4073d02))

## [1.8.8](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.8.7...1.8.8) (2025-02-09)


### Bug Fixes

* **transaction:** Setting a budget redirects to the transaction show page ([acb8a88](https://github.com/Billos/firefly-iii-leftover-manager/commit/acb8a889522cf2f74daba2808dd100225e67ee46))

## [1.8.7](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.8.6...1.8.7) (2025-02-09)


### Bug Fixes

* **transaction:** do not regular check the unbudgeted transactions if they already have a specified messageId ([ad93434](https://github.com/Billos/firefly-iii-leftover-manager/commit/ad93434a171b8745dbd62a38ddf7aebf9e3b3b3a))

## [1.8.6](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.8.5...1.8.6) (2025-02-06)


### Bug Fixes

* **checkUnbudgetedTransactions:** rename file and implement hourly check for unbudgeted transactions ([1617a4a](https://github.com/Billos/firefly-iii-leftover-manager/commit/1617a4a82c1f618470e5510f45cc35828760b043))

## [1.8.5](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.8.4...1.8.5) (2025-02-05)


### Bug Fixes

* **transaction:** add periodic check for unbudgeted transactions ([8282785](https://github.com/Billos/firefly-iii-leftover-manager/commit/8282785a6d79f5eb7453c6ca5e7d76b1374f9553))

## [1.8.4](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.8.3...1.8.4) (2025-02-02)


### Bug Fixes

* **checkUnbudgetedTransactions:** update link format and message separator ([f43e212](https://github.com/Billos/firefly-iii-leftover-manager/commit/f43e212c30977e3c299c63408aab0a227f3316b6))

## [1.8.3](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.8.2...1.8.3) (2025-02-02)


### Bug Fixes

* **checkUnbudgetedTransactions:** open transaction link in a new tab ([a3fe6a0](https://github.com/Billos/firefly-iii-leftover-manager/commit/a3fe6a0e2cdffe800ec235a1afe96e9f77c5c44a))

## [1.8.2](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.8.1...1.8.2) (2025-02-02)


### Bug Fixes

* **checkUnbudgetedTransactions:** validate transaction type as withdrawal before processing ([ecf45b2](https://github.com/Billos/firefly-iii-leftover-manager/commit/ecf45b2230efa325985d51e1ae5ea9cecb2304f2))
* **config:** add assetAccountId to configuration ([7b62cdb](https://github.com/Billos/firefly-iii-leftover-manager/commit/7b62cdb3cb3b99e087288819cb8f6d8cc7f8d39d))
* **env:** clean config ([8c26c68](https://github.com/Billos/firefly-iii-leftover-manager/commit/8c26c68bfff707c2a2551c88873e323797af2572))
* **updateLeftoversBudget:** set leftover amount to 0.1 if negative ([6aaf9a9](https://github.com/Billos/firefly-iii-leftover-manager/commit/6aaf9a9248372a3a4e6e8742914b1ddd0d538c12))
* **updateLeftoversBudget:** using asset account balance to compute leftover amount ([6a901e9](https://github.com/Billos/firefly-iii-leftover-manager/commit/6a901e9e62d5fcf9c7e4e998644f5fc082c70fdd))

## [1.8.1](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.8.0...1.8.1) (2025-02-01)


### Bug Fixes

* **BudgetsService:** correct URL for fetching transactions without budget ([4016136](https://github.com/Billos/firefly-iii-leftover-manager/commit/401613610ce5b3ab24386dae6870364112c418cb))
* **checkUnbudgetedTransactions:** Using the transaction Without budget api rather than computing those ourself ([a54dffd](https://github.com/Billos/firefly-iii-leftover-manager/commit/a54dffd82339441c63086d35908f40ec92312ffc))
* **request:** handle response parsing for string and object types ([dbe82f0](https://github.com/Billos/firefly-iii-leftover-manager/commit/dbe82f076dba9412ab8bfa51e78288f180fd7530))

# [1.8.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.7.1...1.8.0) (2025-02-01)


### Bug Fixes

* **OpenAPI:** update BASE URL to include /api path ([67c3b6a](https://github.com/Billos/firefly-iii-leftover-manager/commit/67c3b6a757dc0adc0288106ed0257105bdaa8fbe))


### Features

* **checkUnbudgetedTransactions:** add transaction link to message output ([6667844](https://github.com/Billos/firefly-iii-leftover-manager/commit/666784412c5f02d70426ba041a4382f0efa67dda))

## [1.7.1](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.7.0...1.7.1) (2025-02-01)


### Bug Fixes

* **updateLeftoversBudget:** prevent updating budget with negative leftover amount ([d66e1dc](https://github.com/Billos/firefly-iii-leftover-manager/commit/d66e1dc05db343e29c3c4c2e111d9ad2b8b3826b))

# [1.7.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.6.0...1.7.0) (2025-01-31)


### Features

* **webhooks:** add transaction webhook endpoint and check unbudgeted transaction ([ff83a1c](https://github.com/Billos/firefly-iii-leftover-manager/commit/ff83a1c3d20a8067f6ccdeeab114c555d028f0b8))

# [1.6.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.5.1...1.6.0) (2025-01-31)


### Features

* **transactionHandler:** add Gotify integration for unbudgeted transaction notifications ([bbf512e](https://github.com/Billos/firefly-iii-leftover-manager/commit/bbf512e2c61daadf2bf800ee2d0f7635e5db9a6b))

## [1.5.1](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.5.0...1.5.1) (2025-01-23)


### Bug Fixes

* **checkUnbudgetedTransactions:** update deleteDiscordMessage to accept transactionId and adjust route parameters ([686a581](https://github.com/Billos/firefly-iii-leftover-manager/commit/686a581516f874d4b3ef0d4bd1b5389ce08008b2))

# [1.5.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.4.0...1.5.0) (2025-01-23)


### Bug Fixes

* **checkUnbudgetedTransactions:** add error handling for Discord message updates ([470771c](https://github.com/Billos/firefly-iii-leftover-manager/commit/470771c49055f88f2891dd6ddd68e61098bedb12))
* **checkUnbudgetedTransactions:** filter out specific budgets from the list ([b685e57](https://github.com/Billos/firefly-iii-leftover-manager/commit/b685e57f5edf4a7ec585668ee10f175179c9122c))
* **discord:** change message ID type from number to string in Discord message functions ([2d96302](https://github.com/Billos/firefly-iii-leftover-manager/commit/2d96302ecbb278f9a12464b3f1350ad8dc8cb270))


### Features

* **checkUnbudgetedTransactions:** manage Discord message IDs in transaction notes ([4c13aba](https://github.com/Billos/firefly-iii-leftover-manager/commit/4c13aba59467cb1d00497361ff51066c2493da03))

# [1.4.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.3.1...1.4.0) (2025-01-22)


### Bug Fixes

* **index:** simplify logging for budget setting in transaction ([b903598](https://github.com/Billos/firefly-iii-leftover-manager/commit/b90359810fbdee8d92035046b5b4e71e4166e027))


### Features

* **paypal:** Add API types for a Paypal account ([b7c926f](https://github.com/Billos/firefly-iii-leftover-manager/commit/b7c926f0f086d8f56711b214e72713b0e37bfecf))
* **paypal:** Link paypal transactions ([d601839](https://github.com/Billos/firefly-iii-leftover-manager/commit/d6018396bf3e91ef7b609bfefc46f9076ea1ee6d))

## [1.3.1](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.3.0...1.3.1) (2025-01-21)


### Bug Fixes

* **index:** remove unused sleep utility import ([ae7efc9](https://github.com/Billos/firefly-iii-leftover-manager/commit/ae7efc9a534eaa8f84a33eb2676e08bea489cebd))
* **transactions:** streamline transaction update process and improve response handling ([1bf95b2](https://github.com/Billos/firefly-iii-leftover-manager/commit/1bf95b26fda608f941fa4a244172d8117c1554b9))

## [1.3.1](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.3.0...1.3.1) (2025-01-21)


### Bug Fixes

* **transactions:** streamline transaction update process and improve response handling ([1bf95b2](https://github.com/Billos/firefly-iii-leftover-manager/commit/1bf95b26fda608f941fa4a244172d8117c1554b9))

# [1.3.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.2.0...1.3.0) (2025-01-21)


### Features

* **transactions:** add sleep utility and improve Discord message handling ([d11b0da](https://github.com/Billos/firefly-iii-leftover-manager/commit/d11b0da51b74bf5ec08381edbd215da07e4a3b45))

# [1.2.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.1.0...1.2.0) (2025-01-18)


### Features

* **discord:** enhance message handling with update and delete functionality ([efdcb2a](https://github.com/Billos/firefly-iii-leftover-manager/commit/efdcb2a1bf5480a51ac08527cc07811f72b6d9d6))

# [1.1.0](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.0.1...1.1.0) (2025-01-18)


### Features

* **index:** update response handling and refactor request parameters ([1f89954](https://github.com/Billos/firefly-iii-leftover-manager/commit/1f89954b769b58b1a6278e61df50258ab367d55b))
* **no-budget:** add no-budget transactions check and notification ([94e5ff5](https://github.com/Billos/firefly-iii-leftover-manager/commit/94e5ff5dd4b9bc1b4876a03f0ed3b41a30ef2687))
* **transactions:** add service URL and update unbudgeted transactions handling ([d0abd05](https://github.com/Billos/firefly-iii-leftover-manager/commit/d0abd05df2c129780bab4cab8e573f7d5a4c6ee0))

## [1.0.1](https://github.com/Billos/firefly-iii-leftover-manager/compare/1.0.0...1.0.1) (2025-01-08)


### Bug Fixes

* **api:** Add POST method to trigger endpoint ([8e02ced](https://github.com/Billos/firefly-iii-leftover-manager/commit/8e02ceda5a3f8304f8ef9e88ec74d48b47901bb9))

# 1.0.0 (2025-01-07)


### Bug Fixes

* **docker:** Add env_file to development configuration ([64fb383](https://github.com/Billos/firefly-iii-leftover-manager/commit/64fb3837420afb1fda762ecb4b1d1216ea479d5a))
* **package:** Update repository field format in package.json ([36b9116](https://github.com/Billos/firefly-iii-leftover-manager/commit/36b9116c8021514fac897e78b9241d463902fcd7))
* **release:** Remove npm plugin from release configuration ([e9966d1](https://github.com/Billos/firefly-iii-leftover-manager/commit/e9966d190d94c29fddb20ac2f7ca64c91d5427f3))


### Features

* **API:** Import FireflyIII types ([8a736c1](https://github.com/Billos/firefly-iii-leftover-manager/commit/8a736c164f1dc40644fa5db801ca3db9d83a56cd))
* **Budget:** Compute Bills and Leftover budgets amounts ([de542cf](https://github.com/Billos/firefly-iii-leftover-manager/commit/de542cf3ad0342914179cf865d8da3be74119313))
* **OpenAPI:** Update base URL and headers to use environment variables to use the OpenAPI provided functions ([d38f33d](https://github.com/Billos/firefly-iii-leftover-manager/commit/d38f33d1ef5680f78862aa792cdff0dc0ec9d40b))
