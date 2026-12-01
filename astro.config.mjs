import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import cloudflare from '@astrojs/cloudflare';
import { execSync } from 'child_process';

function getBuildNumber() {
  try {
    const shortHash = execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();
    // Build timestamp (YYMMDD-HHMM, UTC). Monotonic across deploys even when
    // the git clone is shallow (as it is on Vercel), so the indicator always
    // moves when a new build ships.
    const stamp = new Date().toISOString().slice(2, 16).replace(/[-:T]/g, '').replace(/(\d{6})(\d{4})/, '$1-$2');
    return `${stamp}.${shortHash}`;
  } catch {
    return 'dev';
  }
}

const buildNumber = getBuildNumber();

// DEPLOY_TARGET=cloudflare builds for Cloudflare Pages (built on watson-1 and
// direct-uploaded by scripts/deploy-pages.sh); anything else builds for Vercel,
// which stays the fallback. Same pages either way; only /api/guide needs a runtime.
const target = process.env.DEPLOY_TARGET === 'cloudflare' ? 'cloudflare' : 'vercel';

export default defineConfig({
  output: 'server',
  adapter: target === 'cloudflare' ? cloudflare({ imageService: 'passthrough' }) : vercel(),
  vite: {
    define: {
      '__BUILD_NUMBER__': JSON.stringify(buildNumber)
    }
  }
});
