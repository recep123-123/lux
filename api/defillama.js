
// OMNINOMICS v6.3 — DefiLlama ücretsiz makro likidite API
async function getJson(url, timeout=9000){
  const c=new AbortController(); const t=setTimeout(()=>c.abort(), timeout);
  try{const r=await fetch(url,{signal:c.signal,headers:{accept:'application/json','user-agent':'Omninomics/6.3 defillama'}}); const txt=await r.text(); let j; try{j=JSON.parse(txt)}catch{j=txt}; if(!r.ok)throw new Error(`HTTP ${r.status}: ${typeof j==='string'?j.slice(0,160):JSON.stringify(j).slice(0,160)}`); return j;} finally{clearTimeout(t)}
}
function n(v){v=Number(v);return Number.isFinite(v)?v:null}
module.exports=async function handler(req,res){
  const headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type','Access-Control-Allow-Methods':'GET, OPTIONS','Cache-Control':'public, max-age=60, s-maxage=60, stale-while-revalidate=180','Content-Type':'application/json'};
  Object.entries(headers).forEach(([k,v])=>res.setHeader(k,v)); if((req.method||'GET')==='OPTIONS'){res.status(204).send('');return;}
  try{
    const [stables, dex, chains] = await Promise.allSettled([
      getJson('https://stablecoins.llama.fi/stablecoins?includePrices=true'),
      getJson('https://api.llama.fi/overview/dexs?excludeTotalDataChart=true&excludeTotalDataChartBreakdown=true'),
      getJson('https://api.llama.fi/v2/chains')
    ]);
    const coins = stables.status==='fulfilled' ? (stables.value?.peggedAssets||[]) : [];
    const pick = ['USDT','USDC','DAI','FDUSD','USDE'];
    const stablecoin = coins.filter(x=>pick.includes(String(x.symbol||'').toUpperCase())).map(x=>({symbol:x.symbol,name:x.name,circulating:n(x.circulating?.peggedUSD ?? x.circulating),price:n(x.price)}));
    const stablecoinSupplyUsd = stablecoin.reduce((s,x)=>s+(n(x.circulating)||0),0);
    const dexVolume24h = dex.status==='fulfilled' ? n(dex.value?.total24h) : null;
    const tvl = chains.status==='fulfilled' ? (chains.value||[]).reduce((s,x)=>s+(n(x.tvl)||0),0) : null;
    res.status(200).send(JSON.stringify({ok:true,source:'DefiLlama Free',stablecoin,stablecoinSupplyUsd,dexVolume24h,totalTvlUsd:tvl,updatedAt:Date.now()}));
  }catch(e){res.status(502).send(JSON.stringify({ok:false,error:e.message||String(e),source:'DefiLlama ERROR',updatedAt:Date.now()}));}
}
