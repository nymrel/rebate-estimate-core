import test from 'node:test';
import assert from 'node:assert/strict';
import {estimate,federalCutoffStatus} from './rebate-estimate.mjs';
test('amount, no implicit applicability',()=>assert.deepEqual(estimate({costCents:600000,confirmed:[{id:'example',amountCents:100000}]}),{costCents:600000,enteredConfirmedCents:100000,exceedsCost:false,remainingCents:500000}));
test('over cost is explicit',()=>assert.equal(estimate({costCents:100,confirmed:[{id:'a',amountCents:200}]}).exceedsCost,true));
test('duplicate and invalid rejected',()=>{assert.throws(()=>estimate({costCents:100,confirmed:[{id:'a',amountCents:1},{id:'a',amountCents:2}]}));assert.throws(()=>estimate({costCents:NaN}));assert.throws(()=>estimate({costCents:100,confirmed:[{id:'a',amountCents:-1}]}))});
test('federal cutoffs, before is not eligibility',()=>{assert.equal(federalCutoffStatus('25C','2025-12-31'),'date_only_not_eligibility');assert.equal(federalCutoffStatus('25C','2026-01-01'),'expired');assert.equal(federalCutoffStatus('30C','2026-06-30'),'date_only_not_eligibility');assert.equal(federalCutoffStatus('30C','2026-07-01'),'expired');assert.throws(()=>federalCutoffStatus('25C','2026-02-30'));});
