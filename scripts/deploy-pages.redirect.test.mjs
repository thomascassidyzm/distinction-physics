import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import { lookup } from 'node:dns/promises';

// Live deployment regression for worker #408 / verification #434.
// Run: npm test -- scripts/deploy-pages.redirect.test.mjs. No guide/API/DB calls.
// DP_CANDIDATE_EDGE=cname.vercel-dns.com runs a passing Vercel control;
// the default always checks Cloudflare, irrespective of public dp DNS.
const hostname = 'dp.tomcassidy.co';
const candidateEdge = process.env.DP_CANDIDATE_EDGE || 'distinction-physics.pages.dev';

function response(ip, path) {
  // Keep the production Host and TLS SNI. Deliberately omit -L: following
  // redirects hid this difference in the original page-content comparison.
  const output = execFileSync('curl', [
    '--silent', '--show-error', '--noproxy', '*', '--max-time', '15',
    '--resolve', `${hostname}:443:${ip}`,
    '--output', '/dev/null', '--write-out', '%{http_code}\n%{redirect_url}',
    `https://${hostname}${path}`,
  ], { encoding: 'utf8', timeout: 17000 });
  const [status, location] = output.split('\n');
  return { status: Number(status), location };
}

describe('Cloudflare Pages: redirects beyond the documented /derivations exception', () => {
  for (const path of ['/treatise/module-0', '/derivations/effective-discreteness']) {
    it(`${path} preserves the Vercel first response`, async () => {
      const [baseline, candidate] = await Promise.all([
        lookup('cname.vercel-dns.com', { family: 4 }),
        lookup(candidateEdge, { family: 4 }),
      ]);
      const expected = response(baseline.address, path);
      // A broken baseline must not turn equal errors into a passing test.
      expect(expected).toEqual({ status: 200, location: '' });
      expect(response(candidate.address, path)).toEqual(expected);
    }, 40000);
  }
});
