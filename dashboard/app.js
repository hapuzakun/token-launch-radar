// Token Launch Radar dashboard logic. Reads window.BOARD from ../data.js (written by main.ts
// beside dashboard/). No network, no framework: search, category/tier/watchlist filters,
// sorting, a model-sandbox slider, click-to-open detail with the full formula breakdown
// and the 6-step farm plan, plus the live-token comparables the model is priced from.
var B = window.BOARD;
var rows = B.rows.slice();
function money(n){ if(n>=1e9) return "$"+(n/1e9).toFixed(2)+"B"; if(n>=1e6) return "$"+(n/1e6).toFixed(0)+"M"; return "$"+Math.round(n/1e3)+"K"; }
function pct(n){ if(n===null||n===undefined) return "—"; return (n>0?"+":"")+n.toFixed(1)+"%"; }
function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
var cats = {}; rows.forEach(function(r){ cats[r.category]=1; });
var catSel = document.getElementById("cat");
Object.keys(cats).sort().forEach(function(c){ var o=document.createElement("option"); o.textContent=c; catSel.appendChild(o); });
document.getElementById("chips").innerHTML =
 '<span class="chip"><b>'+B.summary.rows+'</b> protocols ranked</span>'+
 '<span class="chip"><b>'+B.summary.watchlist_rows+'</b> official watchlist covered</span>'+
 '<span class="chip">Total implied value <b>'+money(B.summary.total_implied_value_usd)+'</b></span>'+
 '<span class="chip">Farm now: <b>'+B.summary.verdicts["Farm now"]+'</b></span>'+
 '<span class="chip">Snapshot: <b>'+esc(B.meta.snapshot_as_of)+'</b> · DefiLlama</span>';
(function(){
  var h = "";
  rows.slice(0,10).forEach(function(r){
    h += "<div class='card' data-name='"+esc(r.name)+"'><div class='cardrank'>#"+r.rank+(r.watchlist?" ⭐":"")+" <span class='tier"+r.tier+"'>"+r.tier+"</span></div>"+
      "<div class='cardname'>"+esc(r.name)+"</div><div class='cardcat'>"+esc(r.category)+" · "+r.chains.length+" chains</div>"+
      "<div class='cardval'>"+money(r.implied_value)+"</div><div class='cardband'>band "+money(r.implied_low_usd)+"–"+money(r.implied_high_usd)+"</div>"+
      "<div class='cardmeta'>Score <b>"+r.score+"</b> · TVL "+money(r.tvl)+" · 7d "+pct(r.change_7d)+"</div>"+
      "<div class='cardmeta'>Farm ≈ $"+r.farm_cost_usd.toFixed(2)+" gas · "+r.farm_time_minutes+" min</div>"+
      "<div class='"+(r.verdict==="Farm now"?"verdict-farm":"verdict-cheap")+"'>"+r.verdict+"</div></div>";
  });
  document.getElementById("spot").innerHTML = h;
  document.querySelectorAll("#spot .card").forEach(function(c){ c.addEventListener("click", function(){ showDetail(c.getAttribute("data-name")); }); });
})();
(function(){
  var v = B.validation || {}; var c = v.calibration || {}; var b = v.baseline_global_median || {};
  var sens = (v.sensitivity || []).map(function(s){
    return "<tr><td>"+esc(s.variant)+"</td><td class='num'><b>"+esc(s.top10_overlap)+"</b></td><td>"+(s.rank1_unchanged?"yes":"no")+"</td></tr>";
  }).join("");
  var cats = (v.calibration_by_category || []).map(function(x){
    return "<tr><td>"+esc(x.category)+"</td><td class='num'>"+x.n+"</td><td class='num'>"+x.within_2x_pct+"%</td><td class='num'>"+x.within_3x_pct+"%</td><td class='num'>"+x.median_pred_over_actual+"x</td></tr>";
  }).join("");
  document.getElementById("evidence").innerHTML =
   "<p>Leave-one-out test on the <b>"+v.live_token_protocols+"</b> live-token protocols in this sealed snapshot: predict each one's actual market cap from its category peers (excluding itself) with the board's exact formula. No future data, nothing fitted on the target.</p>"+
   "<div class='evgrid'>"+
   "<div class='evstat'><b>"+c.within_2x_pct+"%</b><span>of predictions within 2x of actual mcap</span></div>"+
   "<div class='evstat'><b>"+c.within_3x_pct+"%</b><span>within 3x ("+c.within_5x_pct+"% within 5x)</span></div>"+
   "<div class='evstat'><b>x"+v.band_factor+"</b><span>median error factor — the band on every row</span></div>"+
   "<div class='evstat'><b>"+c.median_pred_over_actual+"x</b><span>median predicted / actual (1.00 = unbiased)</span></div>"+
   "</div>"+
   "<p>Naive baseline (one global comparable for all): "+b.within_2x_pct+"% within 2x, "+b.within_3x_pct+"% within 3x, median predicted/actual "+b.median_pred_over_actual+"x. Read honestly: mcap/TVL is wildly dispersed, so any comparable model is an order-of-magnitude tool. The category model is the less biased of the two ("+c.median_pred_over_actual+"x vs "+b.median_pred_over_actual+"x) with a slightly lower median error; that is why every row carries its band instead of a false-precision point estimate. "+
   esc(v.honesty_note||"")+"</p>"+
   "<h3>Top-10 sensitivity — does the head of the board survive model choices?</h3>"+
   "<table><thead><tr><th>Variant</th><th class='num'>Top-10 overlap</th><th>#1 unchanged</th></tr></thead><tbody>"+sens+"</tbody></table>"+
   (cats ? "<h3>Calibration by category (10+ live peers)</h3><table><thead><tr><th>Category</th><th class='num'>Live peers</th><th class='num'>Within 2x</th><th class='num'>Within 3x</th><th class='num'>Median pred/actual</th></tr></thead><tbody>"+cats+"</tbody></table>" : "");
})();
function sandboxScore(r,w){ return Math.max(1,Math.min(99,Math.round((w/100)*r.value_score + (1-w/100)*r.signal_score))); }
function render(){
  var q = document.getElementById("q").value.toLowerCase();
  var cat = catSel.value, tier = document.getElementById("tier").value;
  var wl = document.getElementById("wl").checked;
  var sort = document.getElementById("sort").value;
  var w = parseInt(document.getElementById("w").value,10);
  document.getElementById("wv").textContent = w+"%";
  document.getElementById("sv").textContent = (100-w)+"%";
  var list = rows.map(function(r){ var c = Object.assign({}, r); c.sscore = sandboxScore(r,w); return c; });
  if(w!==70){ list.sort(function(a,b){ return b.sscore-a.sscore || b.implied_value-a.implied_value || a.name.localeCompare(b.name); }); }
  list = list.filter(function(r){
    if(q && (r.name.toLowerCase().indexOf(q)<0 && r.category.toLowerCase().indexOf(q)<0)) return false;
    if(cat && r.category!==cat) return false;
    if(tier && r.tier!==tier) return false;
    if(wl && !r.watchlist) return false;
    return true;
  });
  if(sort==="implied") list.sort(function(a,b){ return b.implied_value-a.implied_value; });
  if(sort==="score") list.sort(function(a,b){ return b.sscore-a.sscore || b.implied_value-a.implied_value; });
  if(sort==="tvl") list.sort(function(a,b){ return b.tvl-a.tvl; });
  if(sort==="growth") list.sort(function(a,b){ return (b.change_7d||0)-(a.change_7d||0); });
  document.getElementById("sandnote").textContent = w!==70 ? " Sandbox active: ranks below use value weight "+w+"% (submitted board uses 70%)." : "";
  var html = "";
  list.forEach(function(r){
    var delta = "";
    if(w!==70){ var d = r.rank - (list.indexOf(r)+1); if(d!==0) delta = " <span style='color:#7ee2a8'>("+(d>0?"+":"")+d+")</span>"; }
    html += "<tr data-name='"+esc(r.name)+"'><td>"+r.rank+delta+"</td><td><b>"+esc(r.name)+"</b>"+(r.watchlist?" ⭐":"")+"</td><td>"+esc(r.category)+"</td><td class='num'>"+money(r.tvl)+"</td><td class='num'><b>"+money(r.implied_value)+"</b></td><td><div class='bar'><i style='width:"+r.sscore+"%'></i></div>"+r.sscore+"/100</td><td><span class='tier"+r.tier+"'>"+r.tier+"</span></td><td class='num'>"+pct(r.change_7d)+"</td><td class='num'>"+r.chains.length+"</td><td class='"+(r.verdict==="Farm now"?"verdict-farm":r.verdict==="Farm if cheap"?"verdict-cheap":"verdict-watch")+"'>"+r.verdict+"</td><td>"+(r.url?"<a href='"+esc(r.url)+"' target='_blank' rel='noopener'>site ↗</a>":"")+"</td></tr>";
  });
  document.getElementById("rows").innerHTML = html || "<tr><td colspan='11'>No protocols match the filters.</td></tr>";
  document.querySelectorAll("#rows tr").forEach(function(tr){ tr.addEventListener("click", function(){ showDetail(tr.getAttribute("data-name")); }); });
}
function showDetail(name){
  var r = null; rows.forEach(function(x){ if(x.name===name) r=x; }); if(!r) return;
  var f = "<table><thead><tr><th>Factor</th><th class='num'>Value</th><th>What it means</th></tr></thead><tbody>"+
   "<tr><td>TVL</td><td class='num'>"+money(r.tvl)+"</td><td>Value locked in the protocol (snapshot)</td></tr>"+
   "<tr><td>Comparable (mcap/TVL)</td><td class='num'>"+r.comparable+" ("+r.comparable_peers+" peers)</td><td>Median market-cap/TVL of live-token peers ("+esc(r.category)+" if 5+ peers, else global median)</td></tr>"+
   "<tr><td>Growth</td><td class='num'>"+r.growth+"x</td><td>From 7-day TVL change "+pct(r.change_7d)+"</td></tr>"+
   "<tr><td>Maturity</td><td class='num'>"+r.maturity+"x</td><td>Age "+(r.age_days===null?"unknown":r.age_days+" days")+"</td></tr>"+
   "<tr><td>Breadth</td><td class='num'>"+r.breadth+"x</td><td>"+r.chains.length+" chains: "+esc(r.chains.slice(0,6).join(", "))+(r.chains.length>6?"…":"")+"</td></tr>"+
   "<tr><td><b>Implied value</b></td><td class='num'><b>"+money(r.implied_value)+"</b></td><td>TVL × comparable × growth × maturity × breadth</td></tr>"+
   "<tr><td>Uncertainty band</td><td class='num'>"+money(r.implied_low_usd)+" – "+money(r.implied_high_usd)+"</td><td>Implied ÷/× x"+((B.validation||{}).band_factor||"?")+", the median leave-one-out error factor on live-token peers</td></tr>"+
   "<tr><td>Value score</td><td class='num'>"+r.value_score+"/100</td><td>Log-scaled implied value</td></tr>"+
   "<tr><td>Signal score</td><td class='num'>"+r.signal_score+"/100</td><td>Size + growth + breadth + maturity tiers</td></tr>"+
   "<tr><td><b>Score</b></td><td class='num'><b>"+r.score+"/100 · Tier "+r.tier+" · "+r.verdict+"</b></td><td>0.7 × value + 0.3 × signal</td></tr></tbody></table>";
  var farm = "<table><thead><tr><th>#</th><th>Step</th><th>Why it counts</th><th class='num'>Est. cost</th><th class='num'>Time</th></tr></thead><tbody>";
  r.farm.forEach(function(s){ farm += "<tr><td>"+s.step+"</td><td>"+esc(s.action)+"</td><td>"+esc(s.why)+"</td><td class='num'>$"+s.est_cost_usd.toFixed(2)+"</td><td class='num'>"+s.est_minutes+" min</td></tr>"; });
  farm += "</tbody></table><p style='color:#9aa7b4;font-size:13px'>Total farm cost ≈ <b style='color:#e6edf3'>$"+r.farm_cost_usd.toFixed(2)+"</b> gas · ≈ "+r.farm_time_minutes+" min active time, spread over 4–8 weeks. One wallet, varied amounts, never batch everything in one day — Sybil filters punish bot-like patterns.</p>";
  var links = "slug: <code>"+esc(r.slug)+"</code> · "+esc(r.token_status);
  document.getElementById("detail").innerHTML = "<div class='detailbox'><h2>#"+r.rank+" "+esc(r.name)+" "+(r.watchlist?"⭐ Watchlist":"")+"</h2><div style='color:#9aa7b4'>"+esc(r.category)+" · "+money(r.tvl)+" TVL · "+esc(r.chains.join(", "))+" · "+links+"</div><h3>Scoring breakdown — every number recomputable from the snapshot</h3>"+f+"<h3>Farm plan — 6 steps, genuine-user style</h3>"+farm+"</div>";
  document.getElementById("detail").scrollIntoView({behavior:"smooth", block:"start"});
}
["q","cat","tier","sort","wl","w"].forEach(function(id){ document.getElementById(id).addEventListener("input", render); });
document.getElementById("foot").innerHTML = "<b>Methodology.</b> Sealed snapshot (DefiLlama via the official kit), as of "+esc(B.meta.snapshot_as_of)+", every protocol &ge; $5M TVL; the official watchlist (floor $50M, records no token) is covered in full and starred. Excluded from ranking: protocols that already record a token (set aside below as comparables), CEXs, chains, bridges, stablecoin issuers, wrapped/staked/bridged products, versioned duplicates, duplicate product lines. Model: <code>implied = TVL × comparable × growth × maturity × breadth</code>; comparable = median mcap/TVL of live-token peers in the category (min 5 peers, else global median), clamped 0.05–1.50. Score = 0.7 × value + 0.3 × signal. Rank is by implied value; score = 0.7 value + 0.3 signal is shown beside it. Full formula and comparables are in <code>board.json</code>. Implied values are model estimates, not price predictions — not financial advice. Dashboard works fully offline; no network calls.";
(function(){
  var live = B.live_top || [];
  var h = "<table><thead><tr><th>Protocol</th><th>Category</th><th class='num'>TVL</th><th class='num'>Market cap</th><th class='num'>mcap/TVL</th></tr></thead><tbody>";
  live.forEach(function(r){ h += "<tr><td><b>"+esc(r.name)+"</b>"+(r.symbol?" ("+esc(r.symbol)+")":"")+"</td><td>"+esc(r.category)+"</td><td class='num'>"+money(r.tvl_usd)+"</td><td class='num'>"+money(r.mcap_usd)+"</td><td class='num'>"+r.mcap_tvl+"</td></tr>"; });
  document.getElementById("live").innerHTML = h + "</tbody></table>";
})();
render();
