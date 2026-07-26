# esp8266_server

Servidor en Node.js que entrega datos de píxeles a un ESP8266 (por ejemplo, para una matriz LED RGB de 8×8).

## Requisitos

- Node.js
- npm

## Instalación

```bash
npm install
```

## Uso

**Importante:** antes de iniciar el servidor por primera vez, es necesario generar los sprites individuales a partir de la hoja de sprites. Este paso se ejecuta **una sola vez**:

```bash
npm run cut
```

Esto recorta `assets/8x8emoji.png` (una hoja de sprites de 10×10) en 100 imágenes individuales (`assets/8x8emoji_0.png` a `assets/8x8emoji_99.png`). Solo es necesario volver a ejecutarlo si se cambia la hoja de sprites o los parámetros de recorte en `cut.js`.

Después, inicia el servidor:

```bash
npm start
```

El servidor queda disponible en el puerto `3300`.

## Funcionamiento

- `GET /` — selecciona un sprite al azar (índice 0–99), lo reduce a 8×8 píxeles y responde en texto plano con los 64 píxeles en orden de escaneo: los valores RGB de cada píxel separados por comas y los píxeles separados por `|` (por ejemplo: `255,0,0|0,255,0|...`).

Este formato de texto plano es intencional: permite que el ESP8266 lo procese fácilmente sin necesidad de una biblioteca JSON.
