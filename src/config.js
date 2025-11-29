const basePath = process.env.BASE_PATH || null;
const description = "LionTheKing — test edition";
const baseUri = "ipfs://__CID__"; // placeholder

const layerConfigurations = [
  {
    growEditionSizeTo: 5, // за тест; после върни на 999
    layersOrder: [
      { name: "00_base" },
      { name: "01_crown" },
      { name: "02_medallion" },
      { name: "03_scepter" },
      { name: "04_orb" },
      { name: "05_shield" }
    ]
  }
];

const format = {
  width: 1024,
  height: 1536,
  smoothing: false
};

const rarityDelimiter = "#";
const uniqueDnaTorrance = 10000;

const preview = {
  thumbPerRow: 5,
  thumbWidth: 300,
  imageRatio: format.height / format.width,
  imageName: "preview.png"
};

// GIF config — дефинирай преди module.exports, за да не е undefined
const gif = {
  export: false,   // false = не генерира GIF; true = генерира
  repeat: 0,       // -1 = infinite, 0 = play once, >0 repeat count
  quality: 100,    // quality of frames
  delay: 500       // delay between frames in ms
};

module.exports = {
  format,
  baseUri,
  description,
  background: { generate: false },
  uniqueDnaTorrance,
  layerConfigurations,
  rarityDelimiter,
  preview,
  gif
};
