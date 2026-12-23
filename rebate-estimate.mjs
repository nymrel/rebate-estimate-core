// Standalone arithmetic, not an eligibility or tax determination.
export function estimate({costCents, confirmed=[]}) {
 if (!Number.isSafeInteger(costCents) || costCents<0) throw new Error('Invalid installation cost');
 let eligibleTotal=0; const ids=new Set();
 for(const line of confirmed){
  if(typeof line.id!=='string'||!line.id.trim()||ids.has(line.id))throw new Error('Invalid or duplicate incentive');
  if(!Number.isSafeInteger(line.amountCents)||line.amountCents<0)throw new Error('Invalid incentive amount');
  ids.add(line.id);eligibleTotal+=line.amountCents;
  if(!Number.isSafeInteger(eligibleTotal))throw new Error('Total overflow');
 }
 return {costCents,enteredConfirmedCents:eligibleTotal,exceedsCost:eligibleTotal>costCents,remainingCents:Math.max(0,costCents-eligibleTotal)};
}
export function federalCutoffStatus(section,placedInService){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(placedInService) || !Number.isFinite(Date.parse(placedInService+'T00:00:00Z')) || new Date(placedInService+'T00:00:00Z').toISOString().slice(0,10)!==placedInService) throw new Error('Invalid placement date');
 const last={'25C':'2025-12-31','30C':'2026-06-30'}[section];
 if(!last)return 'unknown';
 return placedInService>last?'expired':'date_only_not_eligibility';
}
