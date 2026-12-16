(function (root) {
  'use strict';
  const plans = {
    pilot: {name:'LAUNCH', usd:[1000,1000], inr:[90000,90000], formats:1, languages:1, scope:'Up to 60-second standard commercial, original concept and script, voiceover where scoped, licensed music, sound design, Full HD, one format and two revision rounds.'},
    brand: {name:'ELEVATE', usd:[2500,2500], inr:[225000,225000], formats:2, languages:1, scope:'Up to 60-second premium brand film, script and storyboard, premium voiceover, sound design, 16:9 and 9:16, two revision rounds and 4K where source quality supports it.'},
    premium: {name:'DOMINATE', usd:[5000,5000], inr:[450000,450000], open:true, formats:2, languages:3, scope:'Hero film, campaign concepts, cutdowns, multiple formats and up to three language editions, subject to agreed scope.'},
    global: {name:'GLOBAL', usd:[10000,10000], inr:[900000,900000], open:true, formats:2, languages:1, scope:'International hero film, native voiceovers, cultural adaptation, localized assets and cutdowns. Markets, editions and deliverables are agreed in the quote.'},
    explore: {name:'EXPLORE', scope:'Discuss your objectives, audience and launch plans in a personalized creative consultation.'}
  };
  const standalone = {
    usd: {15:[1000,1500,2500],30:[1500,2500,4000],45:[2250,3500,5500],60:[1000,2500,5000],90:[4500,7500,12000],120:[6000,10000,15000]},
    inr: {15:[50000,75000,125000],30:[75000,125000,200000],45:[110000,175000,275000],60:[90000,225000,450000],90:[225000,375000,600000],120:[300000,500000,750000]}
  };
  function estimate({planId, market, custom=false, duration=60, level=1, languages=1, formats=1, cutdown=false, review=false, approvedPriority=false}) {
    const plan=plans[planId];
    const currency=market==='india'?'INR':'USD';
    const key=currency.toLowerCase();
    if(!plan?.[key] || review) return {currency,range:null};
    const base=custom ? standalone[key][duration]?.[level] : plan[key];
    if(!base) return {currency,range:null};
    const count=(value,min,max)=>Math.min(max,Math.max(min,Math.trunc(Number(value))||min));
    const extraLanguages=Math.max(0,count(languages,1,31)-(custom?1:plan.languages));
    const extraFormats=Math.max(0,count(formats,1,3)-(custom?1:plan.formats));
    const fees=currency==='INR'?[17500,17500,25000]:[350,350,500];
    const extras=extraLanguages*fees[0]+extraFormats*fees[1]+(cutdown&&(custom||!plan.open)?fees[2]:0);
    const surcharge=approvedPriority?1.3:1;
    return {currency,range:[].concat(base).map(n=>Math.round((n+extras)*surcharge)),open:!custom&&Boolean(plan.open),extraLanguages,extraFormats};
  }
  function milestones(amount) {
    const advance=Math.round(amount*.5), firstCut=Math.round(amount*.3);
    return [advance,firstCut,amount-advance-firstCut];
  }
  const api={plans,estimate,milestones};
  if(typeof module!=='undefined') module.exports=api;
  else root.muvesaEstimator=api;
})(globalThis);
