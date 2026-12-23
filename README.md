# Rebate estimate core

An open-source Nymrel library for totaling incentives independently confirmed by the caller. It does not determine taxpayer eligibility, program availability or compliant stacking.

```js
import { estimate } from './rebate-estimate.mjs';
estimate({ costCents: 600000, confirmed: [{ id: 'example', amountCents: 100000 }] });
```

Duplicate IDs and invalid amounts are rejected; totals above cost are explicitly flagged. Federal date checks cover sections 25C and 30C only, based on [IRS cutoff guidance](https://www.irs.gov/newsroom/faqs-for-modification-of-sections-25c-25d-25e-30c-30d-45l-45w-and-179d-under-public-law-119-21-139-stat-72-july-4-2025-commonly-known-as-the-one-big-beautiful-bill-obbb). A date within the cutoff is not proof of eligibility.

Run `node --test rebate-estimate.test.mjs` with Node.js 22 or later.

MIT. [Nymrel](https://nymrel.com)
