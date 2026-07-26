const express = require('express');
const path = require('node:path');
const { Jimp, intToRGBA } = require('jimp');
const app = express();
const PORT = 3300;

app.use(express.json());

app.get('/', async (req, res) => {
  const index = Math.round(Math.random() * 99)
  const imgPath = path.join(__dirname,'assets', `8x8emoji_${index}.png`)
  const image = await Jimp.read(imgPath)
  image.resize({w:8,h:8})
  let response = []
  image.scan((x,y)=>{
    const {r,g,b,a} = intToRGBA(image.getPixelColor(x, y))
    response.push([r,g,b].join(','))
  })
  res.send(response.join('|'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});