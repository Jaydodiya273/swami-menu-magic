import { menuItems } from "./src/data/menu";
import { dishImages } from "./src/data/dish-images";
import * as fs from 'fs';

const totalItems = menuItems.length;
const mappedIds = Object.keys(dishImages);
const uniqueImages = new Set(Object.values(dishImages));
const allImages = Object.values(dishImages);

const missingItems = menuItems.filter(item => !dishImages[item.id]);
const missingCount = missingItems.length;

const duplicateImages = allImages.filter((img, index) => allImages.indexOf(img) !== index);
const uniqueDuplicateImages = Array.from(new Set(duplicateImages));

console.log(JSON.stringify({
  totalItems,
  mappedCount: totalItems - missingCount,
  missingCount,
  uniqueImagesCount: uniqueImages.size,
  duplicateImagesCount: allImages.length - uniqueImages.size,
  duplicateUrls: uniqueDuplicateImages,
  missingIds: missingItems.map(i => i.id)
}, null, 2));
