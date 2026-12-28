#!/usr/bin/env node
/**
 * Kham Dư — Công cụ đồng bộ phiên bản từ một nguồn duy nhất (v28.28+)
 * Cách dùng:
 *   node bump-version.mjs 28.29
 *   node bump-version.mjs --check
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const arg = process.argv[2];

if (!arg || (arg !== "--check" && !/^\d+\.\d+$/.test(arg))) {
  console.error("Cách dùng: node bump-version.mjs <major.minor> (vd: 28.29) hoặc --check");
  process.exit(1);
}

const files = {
  html: path.join(__dirname, "index.html"),
  sw: path.join(__dirname, "sw.js"),
  headers: path.join(__dirname, "_headers"),
  deploy: path.join(__dirname, "DEPLOY.md"),
  readme: path.join(__dirname, "README.txt"),
};

if (arg === "--check") {
  const html = fs.readFileSync(files.html, "utf8");
  const sw = fs.readFileSync(files.sw, "utf8");
  const headers = fs.readFileSync(files.headers, "utf8");
  const deploy = fs.readFileSync(files.deploy, "utf8");
  const readme = fs.readFileSync(files.readme, "utf8");
  const found = {
    htmlHead: (html.match(/<!-- Kham Dư v(\d+\.\d+) -->/) || [])[1],
    htmlFooter: (html.match(/Kham Dư v(\d+\.\d+) · Kiểm định/) || [])[1],
    htmlBackup: (html.match(/version: "(\d+\.\d+)",\s*exportedAt/) || [])[1],
    htmlSync: (html.match(/v: "(\d+\.\d+)",\s*\n\s*ts:/) || [])[1],
    htmlReport: (html.match(/Nguồn quy ước: Kham Dư v(\d+\.\d+)/) || [])[1],
    htmlSummary: (html.match(/KHAM DƯ v(\d+\.\d+) · TÓM TẮT/) || [])[1],
    htmlCanvas: (html.match(/KHAM DƯ v(\d+\.\d+) · Tọa/) || [])[1],
    htmlMd: (html.match(/# Sổ tay Cá nhân · Kham Dư v(\d+\.\d+)/) || [])[1],
    swShell: ((sw.match(/SHELL_CACHE\s*=\s*'kham-du-v(\d+)-(\d+)-offline'/) || []).slice(1, 3).join(".")) || null,
    headers: (headers.match(/Kham Dư v(\d+\.\d+)/) || [])[1],
    deploy: (deploy.match(/Kham Dư v(\d+\.\d+)/) || [])[1],
    readme: (readme.match(/CHÍNH TÔNG \(v(\d+\.\d+)/) || [])[1],
  };
  const unique = new Set(Object.values(found));
  console.log("Phiên bản đọc được:", found);
  if (unique.size !== 1 || unique.has(undefined) || unique.has(null)) {
    console.error("LỖI: Phiên bản không đồng bộ giữa các tệp!");
    process.exit(1);
  }
  console.log(`OK: Đồng bộ 100% ở phiên bản v${[...unique][0]}`);
  process.exit(0);
}

const [maj, min] = arg.split(".");
const vStr = `v${arg}`;
const cacheSlug = `kham-du-v${maj}-${min}-offline`;

// Update index.html
let html = fs.readFileSync(files.html, "utf8");
html = html.replace(/<!-- Kham Dư v\d+\.\d+ -->/, `<!-- Kham Dư ${vStr} -->`);
html = html.replace(/Kham Dư v\d+\.\d+ · Kiểm định/g, `Kham Dư ${vStr} · Kiểm định`);
html = html.replace(/version: "\d+\.\d+",(\s*exportedAt)/g, `version: "${arg}",$1`);
html = html.replace(/Nguồn quy ước: Kham Dư v\d+\.\d+/g, `Nguồn quy ước: Kham Dư ${vStr}`);
html = html.replace(/KHAM DƯ v\d+\.\d+ · TÓM TẮT/g, `KHAM DƯ ${vStr} · TÓM TẮT`);
html = html.replace(/KHAM DƯ v\d+\.\d+ · Tọa/g, `KHAM DƯ ${vStr} · Tọa`);
html = html.replace(/# Sổ tay Cá nhân · Kham Dư v\d+\.\d+/g, `# Sổ tay Cá nhân · Kham Dư ${vStr}`);
html = html.replace(/_Xuất từ ứng dụng Kham Dư v\d+\.\d+ · 100% Offline_/g, `_Xuất từ ứng dụng Kham Dư ${vStr} · 100% Offline_`);
html = html.replace(/(v: )"\d+\.\d+",(\s*\n\s*ts:)/g, `$1"${arg}",$2`);
fs.writeFileSync(files.html, html, "utf8");

// Update sw.js
let sw = fs.readFileSync(files.sw, "utf8");
sw = sw.replace(/Kham Dư v\d+\.\d+/, `Kham Dư ${vStr}`);
sw = sw.replace(/const SHELL_CACHE = 'kham-du-v\d+-\d+-offline';/, `const SHELL_CACHE = '${cacheSlug}';`);
fs.writeFileSync(files.sw, sw, "utf8");

// Update _headers
let headers = fs.readFileSync(files.headers, "utf8");
headers = headers.replace(/Kham Dư v\d+\.\d+/, `Kham Dư ${vStr}`);
fs.writeFileSync(files.headers, headers, "utf8");

// Update DEPLOY.md
let deploy = fs.readFileSync(files.deploy, "utf8");
deploy = deploy.replace(/Kham Dư v\d+\.\d+/g, `Kham Dư ${vStr}`);
deploy = deploy.replace(/kham-du-v\d+\.\d+\//g, `kham-du-${vStr}/`);
fs.writeFileSync(files.deploy, deploy, "utf8");

// Update README.txt header lines
let readme = fs.readFileSync(files.readme, "utf8");
readme = readme.replace(/CHÍNH TÔNG \(v\d+\.\d+/, `CHÍNH TÔNG (${vStr}`);
readme = readme.replace(/Tổng quan toàn bộ tính năng hiện có \(v\d+\.\d+\):/, `Tổng quan toàn bộ tính năng hiện có (${vStr}):`);
readme = readme.replace(/thư mục kham-du-v\d+\.\d+/, `thư mục kham-du-${vStr}`);
fs.writeFileSync(files.readme, readme, "utf8");

console.log(`Đã đồng bộ toàn bộ tệp sang ${vStr} (SHELL_CACHE=${cacheSlug}).`);
