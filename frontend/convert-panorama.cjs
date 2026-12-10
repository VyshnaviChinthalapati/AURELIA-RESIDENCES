const sharp = require("sharp");

async function convert() {
  await sharp("C:/Users/vyshn/Downloads/cayley_interior_8k.exr")
    .jpeg({ quality: 90 })
    .toFile("public/panoramas/living-room.jpg");

  console.log("Panorama converted successfully!");
}

convert().catch(console.error);
