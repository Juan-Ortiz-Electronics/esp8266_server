const express = require('express');
const path = require('node:path');
const { Jimp, intToRGBA } = require('jimp');
const app = express();
const PORT = 3300;

const yOffset = 24;
const xOffset = 5;
const pixelCount = 32;
const yGap = 16;
const xGap = 20;

(async()=>{
  const imgPath = path.join(__dirname,'assets', '8x8emoji.png')
  const image = await Jimp.read(imgPath)
  for(let i=0; i<10; i++){
    for(let j=0; j<10; j++){
      const miniImgPath = path.join(__dirname,'assets', `8x8emoji_${(i*10)+j}.png`)
      const copy = image.clone()    
      copy.crop({x:xOffset+((xGap*j) + (pixelCount*j)), y:yOffset+((yGap * i)+(pixelCount*i)), w: pixelCount, h:pixelCount})
      copy.write(miniImgPath)
    }
  }
  for(let i=yOffset; i<yOffset + pixelCount; i++){
    let row = []
    for(let j=xOffset; j<xOffset + pixelCount; j++){
      row.push(image.getPixelColor(j,i));
    }
  }
   
})()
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