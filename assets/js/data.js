/* =========================================================
 * 展區與物種資料（展場地圖、物種介紹共用）
 * 每一區可以放任意數量的物種，id 請用「區代號+編號」，例如 A1、A2。
 * image 留空會顯示預設圖，換成 assets/img/species/A1.jpg 之類的路徑即可。
 * 以下物種為範例，請依實際展出內容修改。
 * ========================================================= */
window.ZONES = [
  {
    id: "A", hall: 1, name: "A 區・守宮",
    species: [
      { id: "A1", name: "豹紋守宮", sci: "Eublepharis macularius", image: "",
        intro: "原產於南亞乾燥地區，夜行性、個性溫和，是最常見的入門爬寵之一。" },
      { id: "A2", name: "肥尾守宮", sci: "Hemitheconyx caudicinctus", image: "",
        intro: "來自西非，尾巴可以儲存脂肪，喜歡較高的濕度。" },
      { id: "A3", name: "睫角守宮", sci: "Correlophus ciliatus", image: "",
        intro: "原產於新喀里多尼亞，眼睛上方有像睫毛的突起，善於攀爬。" }
    ]
  },
  {
    id: "B", hall: 1, name: "B 區・蛇類",
    species: [
      { id: "B1", name: "玉米蛇", sci: "Pantherophis guttatus", image: "",
        intro: "原產於北美，無毒、體型適中，花色變化非常多。" },
      { id: "B2", name: "球蟒", sci: "Python regius", image: "",
        intro: "來自西非，受驚嚇時會把身體捲成球狀而得名。" }
    ]
  },
  {
    id: "C", hall: 1, name: "C 區・蜥蜴",
    species: [
      { id: "C1", name: "鬃獅蜥", sci: "Pogona vitticeps", image: "",
        intro: "原產於澳洲，喉部有刺狀鱗片，個性親人，需要充足的 UVB 照射。" },
      { id: "C2", name: "藍舌石龍子", sci: "Tiliqua sp.", image: "",
        intro: "原產於澳洲與印尼一帶，會伸出藍色的舌頭嚇阻敵人。" }
    ]
  },
  {
    id: "D", hall: 1, name: "D 區・陸龜",
    species: [
      { id: "D1", name: "蘇卡達象龜", sci: "Centrochelys sulcata", image: "",
        intro: "來自非洲撒哈拉南緣，成體可以長得非常大，飼養前需要審慎評估空間。" }
    ]
  },
  {
    id: "E", hall: 1, name: "E 區・兩棲類",
    species: [
      { id: "E1", name: "角蛙", sci: "Ceratophrys sp.", image: "",
        intro: "原產於南美洲，嘴巴很大，常常埋在底材中等待獵物。" }
    ]
  },
  {
    id: "F", hall: 1, name: "F 區・保育教育",
    species: [
      { id: "F1", name: "認識外來種", sci: "", image: "",
        intro: "介紹寵物棄養對本土生態的影響，以及為什麼「不棄養、不野放」很重要。" }
    ]
  },
  {
    id: "G", hall: 2, name: "G 區・特展",
    species: [
      { id: "G1", name: "特展物種", sci: "", image: "",
        intro: "展間二特展區，請填入展出的物種介紹。" }
    ]
  }
];
