import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceDir = path.join(__dirname, '..');
const distDir = path.join(sourceDir, 'dist');

const assetsToCopy = [
  { src: 'manifest.json', dest: 'dist/manifest.json' },
  { src: 'src/lib', dest: 'dist/lib' },
  { src: 'src/i18n', dest: 'dist/i18n' },
  { src: 'icons', dest: 'dist/icons' },
  { src: 'src/trilium_server_facade.js', dest: 'dist/trilium_server_facade.js' },
  { src: 'src/utils.js', dest: 'dist/utils.js' }
];

function copyDirectory(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else if (entry.name === 'README.md' || entry.name === '.gitkeep') {
      continue;
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function copyFile(src, dest) {
  const destDir = path.dirname(dest);
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }
  fs.copyFileSync(src, dest);
}

function moveHtmlFiles() {
  console.log('Moving HTML files to correct locations...');

  const popupHtmlSrc = path.join(distDir, 'src/popup/index.html');
  const popupHtmlDest = path.join(distDir, 'popup.html');

  const optionsHtmlSrc = path.join(distDir, 'src/options/index.html');
  const optionsHtmlDest = path.join(distDir, 'options.html');

  if (fs.existsSync(popupHtmlSrc)) {
    fs.copyFileSync(popupHtmlSrc, popupHtmlDest);
    console.log('✓ Moved popup.html');
  }

  if (fs.existsSync(optionsHtmlSrc)) {
    fs.copyFileSync(optionsHtmlSrc, optionsHtmlDest);
    console.log('✓ Moved options.html');
  }

  // Clean up src directory
  const srcDir = path.join(distDir, 'src');
  if (fs.existsSync(srcDir)) {
    fs.rmSync(srcDir, { recursive: true, force: true });
    console.log('✓ Cleaned up dist/src directory');
  }
}

function copyAssets() {
  console.log('Copying assets to dist directory...');

  for (const asset of assetsToCopy) {
    const srcPath = path.join(sourceDir, asset.src);
    const destPath = path.join(sourceDir, asset.dest);

    if (fs.existsSync(srcPath)) {
      if (fs.statSync(srcPath).isDirectory()) {
        copyDirectory(srcPath, destPath);
        console.log(`✓ Copied directory: ${asset.src} -> ${asset.dest}`);
      } else {
        copyFile(srcPath, destPath);
        console.log(`✓ Copied file: ${asset.src} -> ${asset.dest}`);
      }
    } else {
      console.warn(`⚠ Source not found: ${asset.src}`);
    }
  }

  moveHtmlFiles();
  console.log('Asset copy completed!');
}

copyAssets();
