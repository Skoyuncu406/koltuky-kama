const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

/* ========================================
   ARAS TEMIZLIK
   IMAGE OPTIMIZATION SCRIPT
======================================== */

const imagesDirectory = path.resolve(__dirname, "../public/images");

/* ========================================
   OPTIMIZATION SETTINGS
======================================== */

const settings = {
  hero: {
    width: 1920,
    quality: 85,
  },

  about: {
    width: 1400,
    quality: 82,
  },

  services: {
    width: 1200,
    quality: 80,
  },

  works: {
    width: 1200,
    quality: 82,
  },

  default: {
    width: 1200,
    quality: 80,
  },
};

/* ========================================
   TOTAL STATISTICS
======================================== */

let totalOriginalSize = 0;
let totalOptimizedSize = 0;
let optimizedCount = 0;
let failedCount = 0;

/* ========================================
   FORMAT FILE SIZE
======================================== */

function formatSize(bytes) {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  return `${(bytes / 1024).toFixed(2)} KB`;
}

/* ========================================
   IMAGE SETTINGS
======================================== */

function getSettings(filePath) {
  const fileName = path.basename(filePath);

  const relativePath = path.relative(imagesDirectory, filePath);

  const folders = relativePath.split(path.sep);

  if (fileName === "hero-bg.png") {
    return settings.hero;
  }

  if (fileName === "about-cleaning.png") {
    return settings.about;
  }

  if (folders.includes("services")) {
    return settings.services;
  }

  if (folders.includes("works")) {
    return settings.works;
  }

  return settings.default;
}

/* ========================================
   OPTIMIZE SINGLE IMAGE
======================================== */

async function optimizeImage(inputPath) {
  const extension = path.extname(inputPath);

  const outputPath = inputPath.slice(0, -extension.length) + ".webp";

  const imageSettings = getSettings(inputPath);

  try {
    const originalSize = fs.statSync(inputPath).size;

    /* CONVERT TO WEBP */

    await sharp(inputPath)
      .resize({
        width: imageSettings.width,

        withoutEnlargement: true,
      })
      .webp({
        quality: imageSettings.quality,

        effort: 6,
      })
      .toFile(outputPath);

    /* CALCULATE OPTIMIZED SIZE */

    const optimizedSize = fs.statSync(outputPath).size;

    const savedPercentage = ((1 - optimizedSize / originalSize) * 100).toFixed(
      1,
    );

    /* UPDATE STATISTICS */

    totalOriginalSize += originalSize;

    totalOptimizedSize += optimizedSize;

    optimizedCount++;

    /* DISPLAY RESULT */

    console.log("");

    console.log(`[OK] ${path.basename(inputPath)}`);

    console.log(`     Onceki : ${formatSize(originalSize)}`);

    console.log(`     Yeni   : ${formatSize(optimizedSize)}`);

    console.log(`     Tasarruf: %${savedPercentage}`);
  } catch (error) {
    failedCount++;

    console.error(`[ERROR] ${inputPath}: ${error.message}`);
  }
}

/* ========================================
   SCAN ALL IMAGE DIRECTORIES
======================================== */

async function processDirectory(directory) {
  const entries = fs.readdirSync(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await processDirectory(fullPath);

      continue;
    }

    if (entry.isFile() && /\.png$/i.test(entry.name)) {
      await optimizeImage(fullPath);
    }
  }
}

/* ========================================
   RUN OPTIMIZATION
======================================== */

async function main() {
  console.log("");

  console.log("========================================");

  console.log(" ARAS TEMIZLIK - IMAGE OPTIMIZATION");

  console.log("========================================");

  await processDirectory(imagesDirectory);

  const totalSavings =
    totalOriginalSize > 0
      ? ((1 - totalOptimizedSize / totalOriginalSize) * 100).toFixed(2)
      : "0";

  /* FINAL REPORT */

  console.log("");

  console.log("========================================");

  console.log(" OPTIMIZATION COMPLETED");

  console.log("========================================");

  console.log(`Optimized images : ${optimizedCount}`);

  console.log(`Failed images    : ${failedCount}`);

  console.log(`Original size    : ${formatSize(totalOriginalSize)}`);

  console.log(`Optimized size   : ${formatSize(totalOptimizedSize)}`);

  console.log(`Total savings    : %${totalSavings}`);

  console.log("========================================");

  console.log("Original PNG files were preserved.");

  if (failedCount > 0) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);

  process.exitCode = 1;
});
