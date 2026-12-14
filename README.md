# 宜蘭大學 蘭地爬寵社 展覽網站

純靜態網站（HTML / CSS / JavaScript），不用安裝或編譯，直接放上 GitHub Pages 就能用。

## 頁面
| 檔案 | 內容 |
|---|---|
| index.html | 首頁：主視覺海報、活動名稱／時間／地點、簡介、互動遊戲（集章）說明 |
| quest.html | 蘭地探索任務：掃 QR code 集 5 枚印章，集滿跳出「任務成功」 |
| map.html | 展場地圖：展間一（A–F 區）、展間二（G 區、廠商、櫃台），點區塊彈出物種清單 |
| species.html | 物種介紹：A–G 分區按鈕，每個物種有「展場地圖」按鈕會標出位置 |
| notice.html | 注意事項 |
| about.html | 關於我們 |
| partners.html | 合作廠商（商品、教育分類） |
| qrcodes.html | 工作人員用：產生並列印 5 張集章 QR code（選單沒有連結） |

## 修改內容
- **assets/js/config.js**：活動資訊、海報路徑、聯絡方式、FB/IG/Threads 連結、集章規則與代碼、注意事項、關於我們、合作廠商
- **assets/js/data.js**：各展區與物種（名稱、學名、介紹、照片）
- 圖片放在 **assets/img/**，再把 config.js / data.js 裡的路徑改成新檔名
- 展區形狀要調整的話，改 **assets/js/map.js** 最上方的 SHAPES

## 發佈到 GitHub Pages
1. 在 GitHub 建立新的 repository（例如 `niulpc`），設為 Public。
2. 點「Add file → Upload files」，把這個資料夾裡的**所有檔案和資料夾**拖進去（index.html 要在最外層），按 Commit。
3. 到 Settings → Pages，Source 選「Deploy from a branch」，Branch 選 `main`、資料夾 `/ (root)`，按 Save。
4. 約 1–2 分鐘後網址會是 `https://你的帳號.github.io/niulpc/`。
5. 上線後打開 `https://你的帳號.github.io/niulpc/qrcodes.html` 列印 5 張 QR code，貼在展場的 5 個任務點。

## 集章怎麼運作
- 每張 QR code 的內容是「網站網址/quest.html?s=代碼」。用手機相機掃描就會打開任務頁並點亮對應印章；也可以在任務頁按「開啟 QR code 掃描」直接用網頁掃。
- 進度存在手機瀏覽器裡（localStorage），不需要登入或資料庫。
- 集滿後頁面會顯示完成時間，櫃台人員可按「工作人員確認兌換」標記已兌換。
- 正式活動前建議把 config.js 裡的 5 組代碼改成別人猜不到的字串，再重新列印 QR code。
- 測試時可打開 `quest.html?reset=1` 清除進度。
- 網頁內掃描需要 HTTPS（GitHub Pages 預設就是）。

使用的開源套件：jsQR（Apache-2.0）、qrcode-generator（MIT），已放在 assets/vendor/，不依賴外部 CDN。
