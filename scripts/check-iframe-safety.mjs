import { readFileSync } from 'node:fs';

const iframeFiles = [
  'src/components/pages/GoldIpCommercializationPage.tsx',
  'src/components/pages/PlatformDemoPreviewPage.tsx',
  'src/components/pages/StrategicIpLabContent.tsx',
];

const failures = [];

for (const file of iframeFiles) {
  const source = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  const iframeTags = source.match(/<iframe\b[\s\S]*?\/>/g) ?? [];

  if (iframeTags.length === 0) failures.push(`${file}: iframe not found`);

  iframeTags.forEach((tag, index) => {
    if (!/\bsandbox=/.test(tag)) {
      failures.push(`${file} iframe #${index + 1}: sandbox is required`);
    }
    if (/allow-top-navigation(?:-by-user-activation)?/.test(tag)) {
      failures.push(`${file} iframe #${index + 1}: top navigation must remain disabled`);
    }
  });
}

const embeddedRouteFiles = [
  'src/components/pages/GoldIpCommercializationPage.tsx',
  'src/components/pages/PlatformDemoPreviewPage.tsx',
];

for (const file of embeddedRouteFiles) {
  const source = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  if (/\b(?:window\.|top\.|parent\.)?location\s*\.(?:assign|replace)\s*\(|\b(?:window\.|top\.|parent\.)?location\s*\.href\s*=/.test(source)) {
    failures.push(`${file}: embedded routes must not navigate the top-level page`);
  }
}

if (failures.length > 0) {
  console.error(`Iframe safety check failed:\n- ${failures.join('\n- ')}`);
  process.exit(1);
}

console.log(`Iframe safety check passed (${iframeFiles.length} files).`);
