# 賴奕書 Kimi Lai
前端工程師 Frontend Engineer

Email：a3216lucy@gmail.com ｜ 台北市，台灣

[GitHub](https://github.com/a3216lucy) ｜ [GitLab](https://gitlab.com/Kimi_Lai) ｜ [Blog](https://a3216lucy.github.io/) ｜ [LinkedIn](https://www.linkedin.com/in/kimilai)

---

擁有 4 年以上前端開發與架構設計經驗，精通 Angular（v9-v20）、TypeScript、RxJS 及跨平台行動應用（Ionic、Flutter）。具備從 0 到 1 獨立建置高安全性系統、地理資訊系統（GIS）與即時串流圖台之實戰能力。

曾帶領 3-5 人前端團隊，具備直接對接銀行主管、甲方 IT 單位與跨領域團隊的溝通協調經驗。結合過去擔任 Product Owner 的產品管理背景，能精準從商業效益與技術架構雙重視角解決問題，具備優秀的獨立開發、溝通與 CI/CD 自動化建置能力。

---

## 核心技能

- **程式語言／執行環境**：TypeScript、JavaScript（ES6+）、Dart、Node.js
- **前端框架與架構**：Angular（v9-v20）、AngularJS、RxJS、NgRx
- **行動應用／跨平台**：Ionic、Flutter、Cordova、iOS（Xcode）、Android（Android Studio）
- **樣式／UI**：TailwindCSS、SCSS、PrimeNG、Angular Material、Bootstrap、Storybook
- **API／即時通訊**：WebSocket、SignalR、WebRTC Streamer、RESTful API
- **GIS 地理資訊與圖台**：MapLibre、MapTiler、KeyLines（節點圖譜）、Leaflet
- **環境部署與測試**：Docker、GitLab CI/CD、SonarQube、Nginx、Jest、Cucumber（BDD）
- **專案管理與開發工具**：Agile/Scrum、Jira、ClickUp、Git

---

## 工作經歷

### 前端工程師｜坤侑科技股份有限公司｜台北｜2024.10 - 2026.06

獨立負責前端架構設計與開發，橫跨政府機關、執法單位與大型公營企業等領域，全程參與需求訪談、技術選型、架構規劃、CI/CD 部署至系統上線維運。

**政府機關（執法單位）｜後台系統開發**
- 使用 Angular 17、TypeScript 與 RxJS 獨立完成系統從 0 到 1 的前端架構與開發，上線後維持高穩定度運作。
- 導入 2FA 雙因子驗證與 MeshCentral 遠端代理登入機制，極大化提升高敏感度系統的存取安全性。
- 開發大檔案斷點續傳機制，確保極端或不穩定網路環境下的檔案傳輸完整性與即時進度追蹤。
- 建置 HTML 文本動態標註與定位功能，支援使用者於長內文中精準進行標記與追蹤。
- 整合 KeyLines 繪製節點關係圖（Node Graph），實作節點擴展、節點合併、匯入/匯出、儲存等核心功能。

**政府機關（執法單位）｜考試系統（考生前台）**
- 使用 Angular 17、TypeScript 主導公司首個對外考試系統的前端架構，因應高安全性與正式考試場景進行規劃。
- 全站採用 SignalR 與 RxJS 建置即時通訊機制，並針對網路異常與斷線重連等例外情況進行處理。
- 系統上線後取代原有紙筆測驗流程，經實際考生驗證並持續穩定運作中。

**政府機關（海域安全單位）｜多源資料整合圖台與即時監控系統**
- 使用 Angular 19 與 PrimeNG 19 自建 MapTiler 圖磚 Server 並整合 MapLibre 圖台服務，建置多來源即時資料視覺化呈現介面。
- 透過 WebRTC Streamer 串接 RTSP 即時影像串流，強化系統即時影像監控能力。
- 透過 SignalR 建置即時動態追蹤與告警功能，提升系統整體監控效率。

**大型公營企業／售電業客戶｜企業官網（前後台）**
- 使用 Angular 20、PrimeNG 20 與 NgRx（Store），並以 Nx Monorepo 架構管理前後台共用元件與 API model，負責前台 RWD 響應式網頁開發與後台管理系統，為公司首個導入此新技術模板的實戰專案。
- 針對客製化需求進行技術可行性驗證與實作，包含網頁電子帳單排版編輯列印、動態表格自訂欄位與排序等功能。
- 協助公司內部前端模板團隊排查問題並提供解法，成功推動新技術模板在公司內部落地，提升後續專案開發效率 20%。

**DevOps 與工程效能優化**
- 優化團隊內部 CI/CD 腳本，並整合 SonarQube 進行自動化程式碼品質檢測與弱點掃描。
- 研究 Windows 與 Linux 環境下的 CI/CD 流程，實作 Linux Docker 版 CI/CD 部署 pipeline 與 GitLab Image Registry 串接。
- 評估並比較市面多款 GIS 地圖與圖磚服務，選型最佳方案並實作定位、測距、電子圍籬等基礎功能模組；同時架設與維運 MapTiler 圖磚 Server，有效控制外部授權成本。

---

### 前端工程師｜昕力資訊股份有限公司｜台北｜2022.03 - 2024.06

帶領 3-5 人前端團隊，負責任務分配、進度管理與開發方向主導，並代表團隊直接與客戶進行需求討論與協調。

**安達人壽（Chubb Life）｜保戶園地、業務員專區、CMS 後台改版專案**
- 使用 Angular 12 與 RxJS 帶領團隊從 0 到 1 完成專案開發，主導基礎元件設計、頁面開發、資料串接與功能重構優化，並完成前台 SSO 單一登入與經銷商業務端系統串接。
- 導入 Bootstrap 4、Angular Material 與 CKEditor 實現 PDF 文件下載預覽與即時編輯功能。
- 主導 SonarQube 弱點掃描修復，與客戶 IT 單位密切協作，成功降低 20% BUG 發生率，提升系統穩定度。

**台新銀行｜台新行動銀行 APP 維護**
- 維護與開發跨平台行動 APP（主系統 Ionic 5 / Angular 9 / Cordova，無障礙專區 Flutter / Dart），使用 Xcode 與 Android Studio 進行跨裝置測試與除錯。
- 使用 TypeScript、TailwindCSS 開發金融憑證串接、XML 數據轉換表單、PDF 預覽插件等關鍵功能，並完善 QR Code 掃碼付款、帳戶資訊預覽等頁面邏輯。
- 與銀行單位主管直接溝通協作，釐清需求並提供技術建議與解決方案；建立完善的交接文件與流程，優化維護流程與團隊協作模式，使團隊維護效率提升 25%。

**團隊建設與人才培育**
- 組建團隊內部技術讀書會，建立 Storybook / Design System 元件庫，提升跨專案元件復用率與程式碼可讀性。
- 帶領 3 位實習生（trainee）學習前端開發技術，協助其快速融入團隊並獨立交付任務。

---

### 開發實習生｜意門科技股份有限公司｜遠端｜2021.06 - 2022.02

- 使用 Node.js 與 ES6+ JavaScript 開發 API 與前端功能，並採用 Cucumber 與 Jest 導入 BDD 自動化測試流程。
- 提升自動化測試涵蓋率，使產品開發錯誤率降低 15%，整體開發效率提升 25%，節省約 20% 後期維護時間。

---

### Product Owner｜源銳資訊股份有限公司｜台北｜2020.07 - 2021.05

- 主導 KYCheck 金融科技產品開發，導入 Scrum 敏捷開發流程，並使用 Jira / ClickUp 進行需求排程與進度管控。
- 成功推動產品從概念設計到商業落地，並促成與多家企業之首次合作落地，擴展業務影響力。

---

## 學歷

淡江大學｜資訊管理學系（主修）<br>
輔系：資訊傳播學系「創意數位媒體教學實習中心」學程
