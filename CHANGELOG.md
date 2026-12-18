# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.0.1](https://github.com/bluelovers/debug-color/compare/debug-color2@2.0.2...debug-color2@3.0.1) (2026-12-18)


### BREAKING CHANGES

* **release:** 升級版本至 3.0.0



### 🐛　Bug Fixes

* **util:** 修正判斷 process 是否存在的邏輯以避免參考錯誤 ([b3d9781](https://github.com/bluelovers/debug-color/commit/b3d9781911309a0b957bdad7f5900f7c326c1fb4))


### ✨　Features

* **console:** 新增 prefix 功能以支援自定義日誌前綴 ([be71e40](https://github.com/bluelovers/debug-color/commit/be71e40b82804705eafcb1b076ef5a4d40fb045d))
* **util:** 新增對 NO_COLOR 環境變數的支援 ([01b03ab](https://github.com/bluelovers/debug-color/commit/01b03abf326ca2443a28f52fe9f2d67ee8fb8a82))


### 📦　Code Refactoring

* **lib:** 將時間處理函式庫從 luxon 切換至 dayjs ([4b59ae5](https://github.com/bluelovers/debug-color/commit/4b59ae582e6ae18ec1c0b929856a9f3098740ef6))
* **test:** 優化 TypeScript 配置以支援 Node.js 原生類型 ([70029c9](https://github.com/bluelovers/debug-color/commit/70029c9f2f4aa8197ec8c44fae23b3890b8a1709))


### 📚　Documentation

* 更新文件以反映時間處理函式庫從 Luxon 切換至 Dayjs 的變更 ([51d6472](https://github.com/bluelovers/debug-color/commit/51d6472082342cd0e99b0ac442081164705a04ac))
* **readme:** 優化 README.md 內容與語言一致性 ([d529b8b](https://github.com/bluelovers/debug-color/commit/d529b8b9dc2e591bf6f243075e79956e2e12965a))


### 🚨　Tests

* **snapshot:** 引入環境相依值佔位符以穩定顏色測試快照 ([e3ef39b](https://github.com/bluelovers/debug-color/commit/e3ef39bf15ef79fa7fe1af3863d3d19b9e13bca2))


### 🛠　Build System

* update build ([6c57782](https://github.com/bluelovers/debug-color/commit/6c57782e23e70da87ef4a4690e4bdc9c9441d192))
* update build ([75861f0](https://github.com/bluelovers/debug-color/commit/75861f0043386e6a71a4574514f20c0b80201b57))


### ♻️　Chores

* **release:** 升級版本至 3.0.0 ([f95165a](https://github.com/bluelovers/debug-color/commit/f95165ad0de1c1c7e7584f22c8b89e591b1aae1b))



## [2.0.2](https://github.com/bluelovers/debug-color/compare/debug-color2@2.0.1...debug-color2@2.0.2) (2026-12-17)

**Note:** Version bump only for package debug-color2





## [2.0.1](https://github.com/bluelovers/debug-color/compare/debug-color2@1.3.2...debug-color2@2.0.1) (2026-12-17)


### BREAKING CHANGES

* **deps:** peerDependencies 已被移除，依赖 `debug` 的用户需要自行安装。



### 🐛　Bug Fixes

* 修正 test/colors.spec.ts 匯入路徑 ([46ce378](https://github.com/bluelovers/debug-color/commit/46ce378146a1edae083f75b600012263a544a28e))
* 修正 lib/node.ts 匯入路徑並移除 styles.ts/val.ts 的多餘 re-export ([1519871](https://github.com/bluelovers/debug-color/commit/1519871fb572569721ba1496f0228b4ace9e6afb))


### ✨　Features

* **deps:** 升级到2.0.0版本并更新依赖 ([3988c26](https://github.com/bluelovers/debug-color/commit/3988c264cf4bdce569e6943b79d8e40eb7f328cd))
* **util:** 新增样式克隆模块并重构Console2克隆方法 ([5f0e0c2](https://github.com/bluelovers/debug-color/commit/5f0e0c2545da34e5e6b40b983b6c0552e67df5db))
* **util:** 新增样式克隆模块与核心样式应用 ([410bbf2](https://github.com/bluelovers/debug-color/commit/410bbf2ff36c42a8de7f16fe423152b978a027d2))


### 📦　Code Refactoring

* **lib:** 移除冗餘的模組標籤並將程式碼註解全面中文化 ([f5d6fcc](https://github.com/bluelovers/debug-color/commit/f5d6fcc618f23b63a91ecd5886b88f4a7cf16626))
* **lib:** 優化程式碼註解並簡化文件結構 ([f0228a9](https://github.com/bluelovers/debug-color/commit/f0228a9d260c6ad53e79ff2e0c7599b0a4e570ae))


### 📚　Documentation

* 在相關區塊旁邊加上 ioptions.md 引用連結 ([cc7c4e6](https://github.com/bluelovers/debug-color/commit/cc7c4e6d6fffef1bdb332492349c0468b979acc4))
* 在 README.md 新增 ioptions.md 連結 ([f059b79](https://github.com/bluelovers/debug-color/commit/f059b796ac3feb1170fd2fdad09b9c6ba5e8af37))
* 在 README.md 新增 console2-internal.md 連結 ([e7748ab](https://github.com/bluelovers/debug-color/commit/e7748ab857681195ad7a1d42d6eeafbdc23d59e4))
* 新增並更新函式與屬性的 [@example](https://github.com/example) 註解 ([ffe57fa](https://github.com/bluelovers/debug-color/commit/ffe57fab7db3e020ccc0538fc1577f52458bbe09))
* add bilingual comments to logger.ts ([b4e4cf9](https://github.com/bluelovers/debug-color/commit/b4e4cf9f7e589c071bebe7e76e5081ef15793250))
* add bilingual comments to TypeScript files ([b72e66a](https://github.com/bluelovers/debug-color/commit/b72e66a33b07c0cdbf0485a46863c17f874b7007))
* **docs:** 移除所有 JSDoc 中的英文說明並統一為中文 ([d367e6d](https://github.com/bluelovers/debug-color/commit/d367e6df37998af1ef0a44ea7fc187f48f81a699))


### 🚨　Tests

* 新增和完善测试用例与快照 ([2bc4be8](https://github.com/bluelovers/debug-color/commit/2bc4be81bb9435a563892a0e325bce3f2f4ceb5c))
* **test:** 將測試框架從 Jest 切換至 Node.js 原生測試工具並引入快照測試 ([429fcca](https://github.com/bluelovers/debug-color/commit/429fcca28c61a11de18c6286a2b602456db59a8c))


### 🛠　Build System

* 更新編譯產物和建置設定 ([feb9b94](https://github.com/bluelovers/debug-color/commit/feb9b947903c857f6b1d75bdc928f6f5fde1ded3))
* update build ([bb14584](https://github.com/bluelovers/debug-color/commit/bb1458494efdbe5b44634ac1b7a35f4006938333))
* **config:** 將套件管理工具從 yarn 切換至 pnpm 並配置 workspace ([7eabe85](https://github.com/bluelovers/debug-color/commit/7eabe85107cf8b60172d270b240ba518f0763409))
* **deps:** 更新依賴版本並優化測試與編譯指令 ([8ec5e4a](https://github.com/bluelovers/debug-color/commit/8ec5e4a43dd31f8e66441acbdd7c0e294c4714a1))


### 🔖　Miscellaneous

* . ([7e626ee](https://github.com/bluelovers/debug-color/commit/7e626eeba22f5767f8d7945fe5cfe4c0529dcb83))



## [1.3.2](https://github.com/bluelovers/debug-color/compare/debug-color2@1.3.1...debug-color2@1.3.2) (2022-08-20)

**Note:** Version bump only for package debug-color2





## [1.3.1](https://github.com/bluelovers/debug-color/compare/debug-color2@1.2.7...debug-color2@1.3.1) (2022-07-31)


### 📌　Dependencies

* update deps ([0564e82](https://github.com/bluelovers/debug-color/commit/0564e8205914839c5b2dfc7912a47d79c03e555d))





## [1.2.7](https://github.com/bluelovers/debug-color/compare/debug-color2@1.2.6...debug-color2@1.2.7) (2021-07-20)


### 🐛　Bug Fixes

* bug of `console.enabled = void 0;` again ([7537c43](https://github.com/bluelovers/debug-color/commit/7537c4324d373fd3caab1841a0896579e07b3650))





## [1.2.6](https://github.com/bluelovers/debug-color/compare/debug-color2@1.2.5...debug-color2@1.2.6) (2021-07-20)


### 🐛　Bug Fixes

* bug of set console.enable = undefined ([2d57bfa](https://github.com/bluelovers/debug-color/commit/2d57bfa5325588e5827d8e220acb79d90ee52900))


### 📦　Code Refactoring

* setBindThis ([385e0a5](https://github.com/bluelovers/debug-color/commit/385e0a586a21245a634c9bdc3f24449d6c8e030f))





## [1.2.5](https://github.com/bluelovers/debug-color/compare/debug-color2@1.2.4...debug-color2@1.2.5) (2021-07-10)


### 🐛　Bug Fixes

* support `Promise.resolve(999).then(console.log)` ([f5388c3](https://github.com/bluelovers/debug-color/commit/f5388c3fce5a497accaec4f78e67636065bbb748))





## 1.2.4 (2021-07-09)


### ✨　Features

* update chalkByConsoleMaybe ([d496cf1](https://github.com/bluelovers/debug-color/commit/d496cf180e99d1007793d9e3b98055b80ce031a4))
* chalkByConsoleMaybe ([c1db350](https://github.com/bluelovers/debug-color/commit/c1db35073f793150ed094f49755afe39bdf061be))
* code splitting and update symbol ([8703703](https://github.com/bluelovers/debug-color/commit/87037037e82525a8546592aba1bb8ec69e715ca9))


### 📦　Code Refactoring

* use tslib and fix type ([5b2bf2b](https://github.com/bluelovers/debug-color/commit/5b2bf2bbaba6f86b316be62cab0415830c9aac12))


### ♻️　Chores

* **release:** publish ([b44a45f](https://github.com/bluelovers/debug-color/commit/b44a45fe7d4ed95e2e7b6c8a9e30ea487716b187))
* **release:** publish ([157ad55](https://github.com/bluelovers/debug-color/commit/157ad557582de3e572091d9bb124abf47aed28c5))


### 🔖　Miscellaneous

* publish new version ([0ad7767](https://github.com/bluelovers/debug-color/commit/0ad776762d252f33f17bb4f08845bde5a55b6276))
* publish new version ([6c321f6](https://github.com/bluelovers/debug-color/commit/6c321f6b4a028e2f159683e41f5a095ef05eb9db))
* update pkg ([383f81b](https://github.com/bluelovers/debug-color/commit/383f81bb2b342bef9f3c3881e6e04bd424669559))
* update inspectOptions ([4c97d24](https://github.com/bluelovers/debug-color/commit/4c97d249f0a6be082ebfa53ce60749e2ff7f89a9))
* :bug: Fixing a bug. ([dceaf37](https://github.com/bluelovers/debug-color/commit/dceaf378b50aa7f3ab294bde3aef814e367aa9d3))
* fix Cannot read property '_stdout' of null ([a0fbea2](https://github.com/bluelovers/debug-color/commit/a0fbea2059d060f914c210e2eb172149027c4427))
* update types ([eae195c](https://github.com/bluelovers/debug-color/commit/eae195c980cdc90a5cb09e945166f3ccdccaf8ea))
* :alien: Updating API. ([91d35d5](https://github.com/bluelovers/debug-color/commit/91d35d564eb61f0fdfff0b1b4c1eb6c2689a0979))
* update for npm pack ([cba6705](https://github.com/bluelovers/debug-color/commit/cba6705597d363b91835c6cfdb4cb70dcbcbd93a))
* . ([11a4ac0](https://github.com/bluelovers/debug-color/commit/11a4ac068bd23ec422aad2f30985cbdbd485c65c))
* . ([5661a28](https://github.com/bluelovers/debug-color/commit/5661a28d166a309fe704856170d9a1df282c1d28))
* . ([043cd8f](https://github.com/bluelovers/debug-color/commit/043cd8fda822c4ccc2f3a0a326c922d1394ade25))
* fix miss env-bool deps ([dd70184](https://github.com/bluelovers/debug-color/commit/dd701840caa592b16a703c27d15aea0231d6dc0d))
* . ([ba923b4](https://github.com/bluelovers/debug-color/commit/ba923b46dc4528795d9917023cc348a2c294cedf))
* . ([140bd84](https://github.com/bluelovers/debug-color/commit/140bd84065e653acdd1d4e8e732bcb81cee9b2b2))
* . ([14c9c78](https://github.com/bluelovers/debug-color/commit/14c9c78da461e9181602178668e7ca3ae1351bd9))
* . ([1f75655](https://github.com/bluelovers/debug-color/commit/1f7565597efa17e8f350984170c51093f5847403))
* :tada: Initial commit. ([ac13190](https://github.com/bluelovers/debug-color/commit/ac1319077c3621dcfa64ee2656ec90eb8c940000))


### BREAKING CHANGE

* code splitting and update symbol
