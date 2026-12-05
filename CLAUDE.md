# dxe/righttorescue.com

Next.js 14 (pages router, static export) + pnpm, deployed to S3 on push to
`main`. See `README.md`.

## Checks

`pnpm typecheck`, `pnpm lint`, `pnpm test --run`, `pnpm build`,
`npx prettier --check .`

## Donations

The Support section at the bottom of every page (`components/Support.tsx`,
rendered by `components/Layout.tsx`) has a `config` block at the top:

- `donationSubtext`: the place for limited-time donation or donation matching
  info (e.g. "All donations doubled until January 1st."), shown under the
  Donate button. Set it to `null` when the offer ends.
- `donationThermometer`: start date, goal, offset and refresh interval for the
  donation thermometer, or `null` to hide it. It uses the
  `dxe/donation-thermometer` package (pinned to a commit in `package.json`);
  the markup is in `components/DonationThermometer.tsx`.
