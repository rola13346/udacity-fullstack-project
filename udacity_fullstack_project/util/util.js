import fs from "fs";
import { Jimp } from "jimp";
import path from "path";
import os from "os"; 

// filterImageFromURL
// helper function to download, filter, and save the filtered image locally
// returns the absolute path to the local image
// INPUTS
//    inputURL: string - a publicly accessible url to an image file
// RETURNS
//    an absolute path to a filtered image locally saved file

export async function filterImageFromURL(inputURL) {
  try {
    const photo = await Jimp.read(inputURL);
    
    const fileName = `filtered.${Math.floor(Math.random() * 2000)}.jpg`;
    const outpath = path.join(os.tmpdir(), fileName);

    await photo
      .resize({ w: 256, h: 256 }) // resize
      .greyscale(); //set greyscale
    
    await photo.write(outpath, { quality: 60 });

    return outpath;
  } catch (error) {
    throw new Error(`Failed to process image: ${error.message}`);
  }
}


// deleteLocalFiles
// helper function to delete files on the local disk
// useful to cleanup after tasks
// INPUTS
//    files: Array<string> an array of absolute paths to files
export async function deleteLocalFiles(files) {
  for (let file of files) {
    try {
      await fs.promises.unlink(file);
    } catch (err) {
      console.error(`Could not delete file ${file}: ${err.message}`);
    }
  }
}
