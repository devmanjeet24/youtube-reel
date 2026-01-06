// const ImageKit = require("imagekit");
// const ImageKit = require('@imagekit/nodejs');


// const Imagekit = new ImageKit({
//     publicKey: process.env.IMAGE_PUBLIC_KIT,
//     privateKey: process.env.IMAGE_PRIVATE_KIT,
//     urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
// })

// async function uploadFile(file, fileName){
//     const result = await Imagekit.upload({
//         file : file,
//         fileName : fileName
//     })

//     return result;
// }

// module.exports = {uploadFile};



const ImageKit = require("imagekit");

const imagekit = new ImageKit({
  publicKey: process.env.IMAGE_PUBLIC_KEY,
  privateKey: process.env.IMAGE_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(file, fileName) {
  return await imagekit.upload({
    file,       // buffer ya base64
    fileName
  });
}

module.exports = { uploadFile };
