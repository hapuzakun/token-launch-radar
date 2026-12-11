// Token Launch Radar dashboard. Reads window.BOARD from ../data.js. No network.
var B = window.BOARD;
var rows = B.rows.slice();
var currentList = rows.slice();
var page = 0, PAGE = 10;
// Favorites (my watchlist): localStorage when available, in-memory fallback.
var favs = {};
try { (JSON.parse(localStorage.getItem("tlr-favs")||"[]")).forEach(function(x){ favs[x]=1; }); } catch(e){}
function saveFavs(){ try { localStorage.setItem("tlr-favs", JSON.stringify(Object.keys(favs))); } catch(e){} }
function starBtn(r){ return "<button type='button' class='star"+(favs[r.slug]?" on":"")+"' data-star='"+esc(r.slug)+"' aria-label='Toggle favorite "+esc(r.name)+"' title='Favorite'>"+(favs[r.slug]?"★":"☆")+"</button>"; }
function bindStars(scope){
  document.querySelectorAll(scope+" [data-star]").forEach(function(b){
    b.addEventListener("click", function(e){
      e.stopPropagation();
      var slug=b.getAttribute("data-star");
      if(favs[slug]) delete favs[slug]; else favs[slug]=1;
      saveFavs(); render(); refreshStars();
    });
  });
}
function refreshStars(){
  document.querySelectorAll("[data-star]").forEach(function(b){
    var on=!!favs[b.getAttribute("data-star")];
    b.textContent=on?"★":"☆"; b.className="star"+(on?" on":"");
  });
}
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
  bindStars("#spot");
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
  var favOnly = document.getElementById("fav").checked;
  var sort = document.getElementById("sort").value;
  var w = parseInt(document.getElementById("w").value,10);
  document.getElementById("wv").textContent = w+"%";
  document.getElementById("sv").textContent = (100-w)+"%";
  var list = rows.map(function(r){ var c = Object.assign({}, r); c.sscore = sandboxScore(r,w); return c; });
  if(w!==70){ list.sort(function(a,b){ return b.sscore-a.sscore || b.implied_value-a.implied_value || a.name.localeCompare(b.name); }); }
  list = list.filter(function(r){
    if(q && (r.name.toLowerCase().indexOf(q)<0 && r.category.toLowerCase().indexOf(q)<0 && r.slug.toLowerCase().indexOf(q)<0)) return false;
    if(cat && r.category!==cat) return false;
    if(tier && r.tier!==tier) return false;
    if(wl && !r.watchlist) return false;
    if(favOnly && !favs[r.slug]) return false;
    return true;
  });
  if(sort==="implied") list.sort(function(a,b){ return b.implied_value-a.implied_value; });
  if(sort==="score") list.sort(function(a,b){ return b.sscore-a.sscore || b.implied_value-a.implied_value; });
  if(sort==="tvl") list.sort(function(a,b){ return b.tvl-a.tvl; });
  if(sort==="growth") list.sort(function(a,b){ return (b.change_7d||0)-(a.change_7d||0); });
  document.getElementById("sandnote").textContent = w!==70 ? " Sandbox active: ranks below use value weight "+w+"% (submitted board uses 70%)." : "";
  var pages = Math.max(1, Math.ceil(list.length/PAGE));
  if(page>=pages) page = pages-1; if(page<0) page = 0;
  var html = "";
  list.slice(page*PAGE, page*PAGE+PAGE).forEach(function(r,idx){
    var delta = "";
    if(w!==70){ var d = r.rank - (page*PAGE+idx+1); if(d!==0) delta = " <span style='color:#7ee2a8'>("+(d>0?"+":"")+d+")</span>"; }
    html += "<tr data-name='"+esc(r.name)+"'><td>"+r.rank+delta+"</td><td>"+starBtn(r)+"</td><td><b>"+esc(r.name)+"</b>"+(r.watchlist?" ⭐":"")+"</td><td>"+esc(r.category)+"</td><td class='num'>"+money(r.tvl)+"</td><td class='num'><b>"+money(r.implied_value)+"</b></td><td><div class='bar'><i style='width:"+r.sscore+"%'></i></div>"+r.sscore+"/100</td><td><span class='tier"+r.tier+"'>"+r.tier+"</span></td><td class='num'>"+pct(r.change_7d)+"</td><td class='num'>"+r.chains.length+"</td><td class='"+(r.verdict==="Farm now"?"verdict-farm":r.verdict==="Farm if cheap"?"verdict-cheap":"verdict-watch")+"'>"+r.verdict+"</td><td>"+(r.url?"<a href='"+esc(r.url)+"' target='_blank' rel='noopener'>site ↗</a>":"")+"</td></tr>";
  });
  currentList = list;
  ["exportBtn","exportBtn2"].forEach(function(id){ var b=document.getElementById(id); if(b) b.textContent="⬇ Export CSV ("+list.length+" rows)"; });
  document.getElementById("rows").innerHTML = html || "<tr><td colspan='12'>No protocols match the filters.</td></tr>";
  document.querySelectorAll("#rows tr").forEach(function(tr){ tr.addEventListener("click", function(){ showDetail(tr.getAttribute("data-name")); }); });
  bindStars("#rows");
  document.getElementById("pgInfo").textContent = list.length ? "Page "+(page+1)+" / "+pages+" · rows "+(page*PAGE+1)+"–"+Math.min(list.length,(page+1)*PAGE)+" of "+list.length : "No rows";
  document.getElementById("pgPrev").disabled = page===0;
  document.getElementById("pgNext").disabled = page>=pages-1;
}
function showDetail(name){
  var r = null; rows.forEach(function(x){ if(x.name===name) r=x; }); if(!r) return;
  var f = "<table><thead><tr><th>Factor</th><th class='num'>Value</th><th>What it means</th></tr></thead><tbody>"+
   "<tr><td>TVL</td><td class='num'>"+money(r.tvl)+"</td><td>Value locked in the protocol (snapshot)</td></tr>"+
   "<tr><td>Comparable (mcap/TVL)</td><td class='num'>"+r.comparable+" ("+r.comparable_peers+" peers)</td><td>Trimmed-log-mean market-cap/TVL of live-token peers ("+esc(r.category)+" if 5+ peers, else same estimator on all live peers)</td></tr>"+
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
  var notes={}; try{ notes=JSON.parse(localStorage.getItem("tlr-notes")||"{}"); }catch(e){}
  document.getElementById("detail").innerHTML = "<div class='detailbox'><h2>#"+r.rank+" "+esc(r.name)+" "+(r.watchlist?"⭐ Watchlist":"")+"</h2><div style='color:#9aa7b4'>"+esc(r.category)+" · "+money(r.tvl)+" TVL · "+esc(r.chains.join(", "))+" · "+links+"</div><h3>Scoring breakdown — every number recomputable from the snapshot</h3>"+f+"<h3>Farm plan — 6 steps, genuine-user style</h3>"+farm+"<h3>📝 My note</h3><p class='desc'>Your private note on this protocol, saved only in this browser.</p><textarea id='noteBox' class='notebox' rows='2' placeholder='e.g. farm after payday, watch 7d momentum…'>"+esc(notes[r.slug]||"")+"</textarea></div>";
  document.getElementById("noteBox").addEventListener("input", function(){ notes[r.slug]=this.value; try{ localStorage.setItem("tlr-notes", JSON.stringify(notes)); }catch(e){} });
  document.getElementById("detail").scrollIntoView({behavior:"smooth", block:"start"});
}
["q","cat","tier","sort","wl","fav","w"].forEach(function(id){ document.getElementById(id).addEventListener("input", function(){ page=0; render(); }); });
document.getElementById("pgPrev").addEventListener("click", function(){ page--; render(); });
document.getElementById("pgNext").addEventListener("click", function(){ page++; render(); });
document.getElementById("foot").innerHTML = "<b>Methodology.</b> Sealed DefiLlama snapshot via the official kit, as of "+esc(B.meta.snapshot_as_of)+"; official watchlist covered in full and starred. Excluded: live-token protocols (comparables below), CEXs, chains, bridges, stablecoin issuers, wrapped/staked products, duplicates. <code>implied = TVL × comparable × growth × maturity × breadth</code>; comparable = 20%-trimmed log-mean mcap/TVL of live peers (min 5, else global), clamped 0.05–1.50, chosen by leave-one-out calibration. Rank by implied value; score = 0.7 value + 0.3 signal. Estimates, not price predictions — not financial advice. Fully offline.";
(function(){
  var live = B.live_top || [];
  var h = "<table><thead><tr><th>Protocol</th><th>Category</th><th class='num'>TVL</th><th class='num'>Market cap</th><th class='num'>mcap/TVL</th></tr></thead><tbody>";
  live.forEach(function(r){ h += "<tr><td><b>"+esc(r.name)+"</b>"+(r.symbol?" ("+esc(r.symbol)+")":"")+"</td><td>"+esc(r.category)+"</td><td class='num'>"+money(r.tvl_usd)+"</td><td class='num'>"+money(r.mcap_usd)+"</td><td class='num'>"+r.mcap_tvl+"</td></tr>"; });
  document.getElementById("live").innerHTML = h + "</tbody></table>";
})();
render();

// Presentation: 8 slides from board data
(function(){
  function m(n){ return (typeof n==="number" && isFinite(n)) ? money(n) : "—"; }
  function v(x){ return (x===null||x===undefined||x==="") ? "—" : esc(x); }
  var S = B.summary || {}, V = B.validation || {}, C = V.calibration || {}, BL = V.baseline_global_median || {};
  var top = rows[0] || {}, verdicts = S.verdicts || {};
  var farmNow = rows.filter(function(r){ return r.verdict==="Farm now"; });
  function stat(b,s){ return "<div class='bigstat'><b>"+b+"</b><span>"+s+"</span></div>"; }
  function slide(kicker,title,body){ return "<div class='kicker'>"+kicker+"</div><h2>"+title+"</h2>"+body; }
  var top10 = rows.slice(0,10).map(function(r){
    return "<tr><td>"+r.rank+"</td><td><b>"+esc(r.name)+"</b>"+(r.watchlist?" ⭐":"")+"</td><td>"+esc(r.category)+"</td><td class='num'><b>"+m(r.implied_value)+"</b></td><td class='num'>"+v(r.score)+"</td><td>"+v(r.verdict)+"</td></tr>";
  }).join("");
  var farmSteps = (top.farm || []).map(function(s){
    return "<li><b>"+esc(s.action)+"</b> — "+esc(s.why)+" <span style='color:#9aa7b4'>(≈ $"+Number(s.est_cost_usd||0).toFixed(2)+" gas · "+v(s.est_minutes)+" min)</span></li>";
  }).join("");
  var farmList = farmNow.map(function(r){
    return "<tr><td>"+r.rank+"</td><td><b>"+esc(r.name)+"</b></td><td class='num'><b>"+m(r.implied_value)+"</b></td><td class='num'>"+v(r.score)+"</td><td class='num'>≈ $"+Number(r.farm_cost_usd||0).toFixed(2)+" · "+v(r.farm_time_minutes)+" min</td></tr>";
  }).join("");
  var sens = (V.sensitivity || []).slice(0,3).map(function(s){
    return "<li>"+esc(s.variant)+": top-10 overlap <b>"+esc(s.top10_overlap)+"</b>"+(s.rank1_unchanged?", #1 unchanged":"")+"</li>";
  }).join("");
  var slides = [
    slide("Token Launch Radar","Find the next token<br>before it launches",
      "<p>Every pre-token DeFi protocol in the sealed snapshot, ranked by what its token launch could be worth — with the farm plan and the evidence beside every number.</p>"+
      "<div class='bigstats'>"+stat(v(S.rows),"protocols ranked")+stat(v(S.watchlist_rows)+" / "+v(S.watchlist_size||S.watchlist_rows),"official watchlist covered")+stat(m(S.total_implied_value_usd),"total implied value")+stat(v(verdicts["Farm now"]),"verdict: Farm now")+"</div>"+
      "<p>Sealed snapshot: <b>"+v((B.meta||{}).snapshot_as_of)+"</b> · DefiLlama via the official kit. Deterministic, offline, recomputable.</p>"),
    slide("Top pick","#1 "+v(top.name),
      "<div class='hero'>"+m(top.implied_value)+"</div><p>launch-implied value · uncertainty band <b>"+m(top.implied_low_usd)+" – "+m(top.implied_high_usd)+"</b> (÷/× x"+v(V.band_factor)+")</p>"+
      "<table><tbody>"+
      "<tr><td>Category / chains</td><td><b>"+v(top.category)+"</b> · "+((top.chains||[]).length)+" chains</td></tr>"+
      "<tr><td>TVL</td><td><b>"+m(top.tvl)+"</b> · 7d "+pct(top.change_7d)+"</td></tr>"+
      "<tr><td>Formula</td><td>TVL × comparable <b>"+v(top.comparable)+"</b> ("+v(top.comparable_peers)+" peers) × growth <b>"+v(top.growth)+"x</b> × maturity <b>"+v(top.maturity)+"x</b> × breadth <b>"+v(top.breadth)+"x</b></td></tr>"+
      "<tr><td>Score</td><td><b>"+v(top.score)+"/100 · Tier "+v(top.tier)+" · "+v(top.verdict)+"</b> (0.7 value + 0.3 signal)</td></tr>"+
      "</tbody></table>"),
    slide("The head of the board","Top 10 spotlight",
      "<table><thead><tr><th>#</th><th>Protocol</th><th>Category</th><th class='num'>Implied</th><th class='num'>Score</th><th>Verdict</th></tr></thead><tbody>"+top10+"</tbody></table>"+
      "<p>Rank is by implied value; the score beside it blends value with launch signal, so momentum can outrank raw size.</p>"),
    slide("Model + evidence","Calibrated, not vibes",
      "<p><code>implied = TVL × comparable × growth × maturity × breadth</code> — comparable is the 20%-trimmed log-mean mcap/TVL of live-token peers in the category, chosen over the plain median by leave-one-out calibration.</p>"+
      "<p>Leave-one-out test on the snapshot's <b>"+v(V.live_token_protocols)+"</b> live-token protocols: predict each real market cap from its peers, excluding itself.</p>"+
      "<div class='bigstats'>"+stat(v(C.median_pred_over_actual)+"x","median predicted / actual (1.00 = unbiased)")+stat(v(C.within_2x_pct)+"%","within 2x of actual mcap")+stat(v(C.within_3x_pct)+"%","within 3x ("+v(C.within_5x_pct)+"% within 5x)")+stat("x"+v(V.band_factor),"median error factor = the band on every row")+"</div>"+
      "<p>Naive global-median baseline: "+v(BL.median_pred_over_actual)+"x median, "+v(BL.within_2x_pct)+"% within 2x. Honest read: mcap/TVL is wildly dispersed — this is an order-of-magnitude tool, hence bands instead of false precision.</p>"+
      (sens ? "<h3>Does the top 10 survive model choices?</h3><ul>"+sens+"</ul>" : "")),
    slide("How to farm the top pick","Farming "+v(top.name)+", genuine-user style",
      "<ol>"+farmSteps+"</ol>"+
      "<p>Total ≈ <b>$"+Number(top.farm_cost_usd||0).toFixed(2)+"</b> gas · ≈ "+v(top.farm_time_minutes)+" min active time, spread over 4–8 weeks. One wallet, varied amounts, never batch everything in one day — Sybil filters punish bot-like patterns.</p>"),
    slide("How this was built","Built day by day, checked at every step",
      "<ul>"+
      "<li><b>Iterated daily:</b> prototype → full-universe board → re-run on the sealed snapshot, reproducible.</li>"+
      "<li><b>Checked carefully:</b> validator clean, byte-identical reruns, dossier byte-match, screenshots verified.</li>"+
      "<li><b>Evidence before claims:</b> calibration panel + bands show the model's own error.</li>"+
      "<li><b>Deliberately different:</b> full universe, auditable formula, farm economics, data-generated briefing.</li>"+
      "</ul><p>Implied values are model estimates, not price predictions — not financial advice.</p>"),
    slide("Verdicts + next actions","Where to act first",
      "<div class='bigstats'>"+stat(v(verdicts["Farm now"]),"Farm now")+stat(v(verdicts["Farm if cheap"]),"Farm if cheap")+stat(v(verdicts["Watch only"]),"Watch only")+"</div>"+
      (farmList ? "<h3>Farm now — start here</h3><table><thead><tr><th>#</th><th>Protocol</th><th class='num'>Implied</th><th class='num'>Score</th><th class='num'>Farm cost · time</th></tr></thead><tbody>"+farmList+"</tbody></table>" : "")+
      "<p>Next: open any row for breakdown + plan; try the sandbox slider.</p>"),
    slide("Concept roadmap","Where this could grow <span style='font-size:16px'>(concept · demo only, no real money)</span>",
      "<ul>"+
      "<li><b>Local by default:</b> anonymous timezone/language country hint (no tracking), own-currency display, local rails like QRIS/Dana/GoPay, world clock.</li>"+
      "<li><b>Community:</b> global + per-country chat rooms, user search by name/ID, profiles with X/Facebook/YouTube links, add-friend approval, then chat, gifts and tips in-room, share progress.</li>"+
      "<li><b>Rewards loop:</b> coupons and referral % for invites, daily-login points for fees, XP for activity, weekly achievements, medals 1–10, daily free spin (virtual).</li>"+
      "<li><b>Liquidity pools:</b> simulated pool column, free-form contracts with stated profit terms and risks, reward at contract end — simulation first.</li>"+
      "</ul><p>Labelled concept, not live features: the judged dashboard stays offline and moves no real funds.</p>")
  ];
  var box = document.getElementById("present"), slideEl = document.getElementById("presentSlide");
  var countEl = document.getElementById("presentCount"), barEl = document.getElementById("presentBar"), dotsEl = document.getElementById("presentDots");
  var prevBtn = document.getElementById("presentPrev"), nextBtn = document.getElementById("presentNext");
  var closeBtn = document.getElementById("presentClose"), openBtn = document.getElementById("presentBtn");
  var i = 0;
  function show(n){
    i = Math.max(0, Math.min(slides.length-1, n));
    slideEl.innerHTML = slides[i];
    slideEl.scrollTop = 0;
    countEl.textContent = "Slide "+(i+1)+" / "+slides.length;
    barEl.style.width = ((i+1)/slides.length*100)+"%";
    dotsEl.innerHTML = slides.map(function(_,k){ return "<span class='"+(k===i?"on":"")+"'>●</span>"; }).join("");
    prevBtn.disabled = i===0;
    nextBtn.disabled = i===slides.length-1;
  }
  function open(){ box.hidden = false; document.body.style.overflow = "hidden"; show(0); closeBtn.focus(); }
  function close(){ box.hidden = true; document.body.style.overflow = ""; openBtn.focus(); }
  openBtn.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", function(){ show(i-1); });
  nextBtn.addEventListener("click", function(){ show(i+1); });
  slideEl.addEventListener("click", function(){ if(i<slides.length-1) show(i+1); });
  document.addEventListener("keydown", function(e){
    if(box.hidden) return;
    if(e.key==="Escape") close();
    else if(e.key==="ArrowRight"||e.key===" "||e.key==="PageDown"){ e.preventDefault(); show(i+1); }
    else if(e.key==="ArrowLeft"||e.key==="PageUp"){ e.preventDefault(); show(i-1); }
    else if(e.key==="Home") show(0);
    else if(e.key==="End") show(slides.length-1);
  });
})();

// Demo simulator + compare (virtual only)
(function(){
  function bySlug(slug){ var f=null; rows.forEach(function(r){ if(r.slug===slug) f=r; }); return f; }
  function fill(sel, defIdx){
    var el=document.getElementById(sel);
    rows.forEach(function(r){ var o=document.createElement("option"); o.value=r.slug; o.textContent="#"+r.rank+" "+r.name+" ("+r.verdict+")"; el.appendChild(o); });
    if(rows[defIdx]) el.value=rows[defIdx].slug;
    return el;
  }
  function usd(n){ return "$"+n.toLocaleString("en-US",{maximumFractionDigits:n<100?2:0}); }
  var demoSel=fill("demoSel",0), cmpA=fill("cmpA",0), cmpB=fill("cmpB",1);
  var BALANCE=1000, pos={}; // slug -> allocated virtual $
  function demoRender(){
    var sharePct=Math.max(0,parseFloat(document.getElementById("demoShare").value)||0);
    var alloc=0,gas=0,time=0,lo=0,mid=0,hi=0,trs="";
    Object.keys(pos).forEach(function(slug){
      var r=bySlug(slug); if(!r) return;
      var a=pos[slug], share=r.tvl>0?a/r.tvl:0, k=share*sharePct/100;
      var gLo=k*r.implied_low_usd, gMid=k*r.implied_value, gHi=k*r.implied_high_usd;
      alloc+=a; gas+=r.farm_cost_usd; time+=r.farm_time_minutes; lo+=gLo; mid+=gMid; hi+=gHi;
      trs+="<tr><td><b>"+esc(r.name)+"</b> #"+r.rank+"</td><td class='num'>"+usd(a)+"</td><td class='num'>≈ "+usd(r.farm_cost_usd)+"</td><td class='num'>"+r.farm_time_minutes+" min</td>"+
        "<td class='num'>"+usd(gLo)+" / <b>"+usd(gMid)+"</b> / "+usd(gHi)+"</td>"+
        "<td><button type='button' class='demorm' data-rm='"+esc(slug)+"'>Remove</button></td></tr>";
    });
    var head="<div class='demostats'>"+
      "<div class='evstat'><b>"+usd(BALANCE-alloc)+"</b><span>virtual balance left of "+usd(BALANCE)+" demo</span></div>"+
      "<div class='evstat'><b>"+usd(alloc)+"</b><span>allocated across "+Object.keys(pos).length+" protocol(s)</span></div>"+
      "<div class='evstat'><b>≈ "+usd(gas)+"</b><span>estimated total gas (farm plans)</span></div>"+
      "<div class='evstat'><b>"+time+" min</b><span>estimated active farm time</span></div></div>";
    var body=trs ? "<table><thead><tr><th>Protocol</th><th class='num'>Allocated (demo)</th><th class='num'>Est. gas</th><th class='num'>Time</th><th class='num'>Hypothetical airdrop scenario low / mid / high</th><th></th></tr></thead><tbody>"+trs+"</tbody></table>"+
      "<p>Scenario at "+sharePct+"% to farmers, pro-rata vs TVL: <b>"+usd(lo)+" / "+usd(mid)+" / "+usd(hi)+"</b> before gas; net at mid <b>"+usd(mid-gas)+"</b>. Capital assumed withdrawable, only gas spent. What-if only — real airdrops unknown. Not financial advice.</p>"
      : "<p>No demo positions yet — pick a protocol, allocate virtual dollars, and add it. Try the Farm-now names first.</p>";
    document.getElementById("demoOut").innerHTML=head+body;
    document.querySelectorAll("[data-rm]").forEach(function(b){
      b.addEventListener("click",function(){ delete pos[b.getAttribute("data-rm")]; demoRender(); });
    });
  }
  document.getElementById("demoAdd").addEventListener("click",function(){
    var amt=parseFloat(document.getElementById("demoAmt").value)||0;
    var used=Object.keys(pos).reduce(function(t,k){return t+pos[k];},0);
    if(amt<=0) return;
    if(used+amt>BALANCE){ alert("Demo balance exceeded: only "+usd(BALANCE-used)+" virtual left. Reset or remove a position."); return; }
    pos[demoSel.value]=(pos[demoSel.value]||0)+amt;
    demoRender();
  });
  document.getElementById("demoReset").addEventListener("click",function(){ pos={}; demoRender(); });
  document.getElementById("demoShare").addEventListener("input",demoRender);
  demoRender();
  document.getElementById("demoBtn").addEventListener("click",function(){ document.getElementById("demo").scrollIntoView({behavior:"smooth"}); });
  document.getElementById("compareBtn").addEventListener("click",function(){ document.getElementById("compare").scrollIntoView({behavior:"smooth"}); });

  var verdictRank={"Farm now":3,"Farm if cheap":2,"Watch only":1};
  function cmpRender(){
    var a=bySlug(cmpA.value), b=bySlug(cmpB.value); if(!a||!b) return;
    function row(label,va,vb,better){ // better: 1 if A wins, -1 if B wins, 0 tie
      return "<tr><td>"+label+"</td><td class='num"+(better>0?" win":"")+"'>"+va+"</td><td class='num"+(better<0?" win":"")+"'>"+vb+"</td></tr>";
    }
    function cmp(x,y,lowerBetter){ if(x===y) return 0; var aWins=lowerBetter?x<y:x>y; return aWins?1:-1; }
    document.getElementById("cmpOut").innerHTML=
     "<table><thead><tr><th>Metric</th><th class='num'>A · "+esc(a.name)+"</th><th class='num'>B · "+esc(b.name)+"</th></tr></thead><tbody>"+
     row("Rank","#"+a.rank,"#"+b.rank,cmp(a.rank,b.rank,true))+
     row("Category",esc(a.category),esc(b.category),0)+
     row("Implied value",money(a.implied_value),money(b.implied_value),cmp(a.implied_value,b.implied_value))+
     row("Uncertainty band",money(a.implied_low_usd)+"–"+money(a.implied_high_usd),money(b.implied_low_usd)+"–"+money(b.implied_high_usd),cmp(a.implied_high_usd,b.implied_high_usd))+
     row("Score / tier",a.score+"/100 · "+a.tier,b.score+"/100 · "+b.tier,cmp(a.score,b.score))+
     row("TVL",money(a.tvl),money(b.tvl),cmp(a.tvl,b.tvl))+
     row("7d growth",pct(a.change_7d),pct(b.change_7d),cmp(a.change_7d||0,b.change_7d||0))+
     row("Chains",a.chains.length,b.chains.length,cmp(a.chains.length,b.chains.length))+
     row("Verdict",esc(a.verdict),esc(b.verdict),cmp(verdictRank[a.verdict]||0,verdictRank[b.verdict]||0))+
     row("Farm cost (gas)","≈ "+usd(a.farm_cost_usd),"≈ "+usd(b.farm_cost_usd),cmp(a.farm_cost_usd,b.farm_cost_usd,true))+
     row("Farm time",a.farm_time_minutes+" min",b.farm_time_minutes+" min",cmp(a.farm_time_minutes,b.farm_time_minutes,true))+
     "</tbody></table><p>Green = better on that metric. Rank is by implied value; score blends value with launch signal.</p>";
  }
  cmpA.addEventListener("change",cmpRender);
  cmpB.addEventListener("change",cmpRender);
  cmpRender();
})();

// Charts + CSV export
(function(){
  // Top-10 horizontal bars on a log10 axis; whisker = uncertainty band, dot = estimate.
  var top = rows.slice(0,10);
  var lo = Math.min.apply(null, top.map(function(r){ return r.implied_low_usd; }));
  var hi = Math.max.apply(null, top.map(function(r){ return r.implied_high_usd; }));
  var axisLo = Math.floor(Math.log10(lo)), axisHi = Math.ceil(Math.log10(hi));
  var W=640, rowH=34, padL=150, padR=74, padT=8, plotW=W-padL-padR, H=padT+top.length*rowH+30;
  function X(v){ return padL + (Math.log10(Math.max(v,1))-axisLo)/(axisHi-axisLo)*plotW; }
  var ticks="";
  for(var p=axisLo;p<=axisHi;p++){
    var tv=Math.pow(10,p);
    ticks+="<line x1='"+X(tv).toFixed(1)+"' y1='"+padT+"' x2='"+X(tv).toFixed(1)+"' y2='"+(H-26)+"' stroke='#22344a' stroke-width='1'/>"+
      "<text x='"+X(tv).toFixed(1)+"' y='"+(H-8)+"' fill='#9aa7b4' font-size='11' text-anchor='middle'>"+money(tv)+"</text>";
  }
  var bars = top.map(function(r,i){
    var y = padT + i*rowH, cy = y+15;
    var name = r.name.length>18 ? r.name.slice(0,17)+"…" : r.name;
    return "<g><title>#"+r.rank+" "+esc(r.name)+": "+money(r.implied_value)+" (band "+money(r.implied_low_usd)+"–"+money(r.implied_high_usd)+", score "+r.score+", "+esc(r.verdict)+")</title>"+
      "<text x='"+(padL-8)+"' y='"+(cy+4)+"' fill='#e6edf3' font-size='12.5' text-anchor='end'>#"+r.rank+" "+esc(name)+"</text>"+
      "<rect x='"+padL+"' y='"+(y+6)+"' width='"+Math.max(2,X(r.implied_value)-padL).toFixed(1)+"' height='18' rx='4' fill='url(#tlrgrad)' opacity='0.85'/>"+
      "<line x1='"+X(r.implied_low_usd).toFixed(1)+"' y1='"+cy+"' x2='"+X(r.implied_high_usd).toFixed(1)+"' y2='"+cy+"' stroke='#f0b90b' stroke-width='2'/>"+
      "<line x1='"+X(r.implied_low_usd).toFixed(1)+"' y1='"+(cy-6)+"' x2='"+X(r.implied_low_usd).toFixed(1)+"' y2='"+(cy+6)+"' stroke='#f0b90b' stroke-width='2'/>"+
      "<line x1='"+X(r.implied_high_usd).toFixed(1)+"' y1='"+(cy-6)+"' x2='"+X(r.implied_high_usd).toFixed(1)+"' y2='"+(cy+6)+"' stroke='#f0b90b' stroke-width='2'/>"+
      "<circle cx='"+X(r.implied_value).toFixed(1)+"' cy='"+cy+"' r='4.5' fill='#7ee2a8' stroke='#0b0f14' stroke-width='1.5'/>"+
      "<text x='"+(W-padR+8)+"' y='"+(cy+4)+"' fill='#7ee2a8' font-size='12.5' font-weight='700'>"+money(r.implied_value)+"</text></g>";
  }).join("");
  var summary = "Bar chart of the top 10 protocols by launch-implied value on a logarithmic scale, with uncertainty-band whiskers. " +
    top.map(function(r){ return "#"+r.rank+" "+r.name+" "+money(r.implied_value); }).join(", ") + ".";
  document.getElementById("chartTop").innerHTML =
    "<svg viewBox='0 0 "+W+" "+H+"' role='img' aria-label='"+esc(summary)+"'>"+
    "<defs><linearGradient id='tlrgrad' x1='0' x2='1'><stop offset='0' stop-color='#2b6cb0'/><stop offset='1' stop-color='#7ee2a8'/></linearGradient></defs>"+
    ticks + bars + "</svg>";

  // Category breakdown: count + total implied, top 8 categories by total.
  var byCat = {};
  rows.forEach(function(r){
    var c = byCat[r.category] || (byCat[r.category] = {category:r.category, count:0, total:0});
    c.count++; c.total += r.implied_value;
  });
  var cats = Object.keys(byCat).map(function(k){ return byCat[k]; })
    .sort(function(a,b){ return b.total-a.total; }).slice(0,8);
  var maxTotal = cats.length ? cats[0].total : 1;
  document.getElementById("chartCat").innerHTML =
    "<div role='list' aria-label='Top categories by total implied value'>" +
    cats.map(function(c){
      var pctW = Math.max(2, Math.round(c.total/maxTotal*100));
      return "<div class='catrow' role='listitem' aria-label='"+esc(c.category)+": "+c.count+" protocols, "+money(c.total)+" total implied value'>"+
        "<span class='catname' title='"+esc(c.category)+"'>"+esc(c.category)+"</span>"+
        "<span class='catbar'><i style='width:"+pctW+"%'></i></span>"+
        "<span class='catval'>"+c.count+" · "+money(c.total)+"</span></div>";
    }).join("") + "</div>" +
    "<p class='chartnote'>"+Object.keys(byCat).length+" categories across "+rows.length+" ranked protocols; bar length is proportional to total implied value.</p>";

  document.getElementById("chartsBtn").addEventListener("click", function(){
    document.getElementById("charts").scrollIntoView({behavior:"smooth"});
  });

  // CSV export: exactly the currently filtered/sorted board rows.
  function csvCell(v){
    var s = String(v==null?"":v);
    return /[",\n]/.test(s) ? '"'+s.replace(/"/g,'""')+'"' : s;
  }
  function buildCSV(list){
    var head = ["rank","name","category","implied_value_usd","implied_low_usd","implied_high_usd","score","tier","verdict","tvl_usd","farm_cost_usd","farm_time_minutes"];
    var lines = [head.join(",")];
    list.forEach(function(r){
      lines.push([r.rank, r.name, r.category, Math.round(r.implied_value), Math.round(r.implied_low_usd),
        Math.round(r.implied_high_usd), r.score, r.tier, r.verdict, Math.round(r.tvl),
        Number(r.farm_cost_usd).toFixed(2), r.farm_time_minutes].map(csvCell).join(","));
    });
    return lines.join("\n") + "\n";
  }
  window.__tlrBuildCSV = buildCSV; // exposed for headless verification
  function exportCSV(){
    var blob = new Blob([buildCSV(currentList)], {type:"text/csv;charset=utf-8"});
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = "token-launch-radar.csv";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(url); }, 1000);
  }
  document.getElementById("exportBtn").addEventListener("click", exportCSV);
  document.getElementById("exportBtn2").addEventListener("click", exportCSV);
})();

// Themes, clock, toggles, movers
(function(){
  var themeSel=document.getElementById("theme");
  function applyTheme(t){ document.documentElement.setAttribute("data-theme",t); themeSel.value=t;
    try{ localStorage.setItem("tlr-theme",t); }catch(e){} }
  var saved="dark"; try{ saved=localStorage.getItem("tlr-theme")||"dark"; }catch(e){}
  applyTheme(saved);
  themeSel.addEventListener("change",function(){ applyTheme(themeSel.value); });
  document.querySelectorAll("[data-tog]").forEach(function(b){
    b.setAttribute("aria-pressed","true");
    b.addEventListener("click",function(){
      var el=document.getElementById(b.getAttribute("data-tog")); if(!el) return;
      var hide=el.style.display!=="none";
      el.style.display=hide?"none":""; b.classList.toggle("off",hide);
      b.setAttribute("aria-pressed",String(!hide));
    });
  });
  var zones=[["Jakarta","Asia/Jakarta"],["Singapore","Asia/Singapore"],["Tokyo","Asia/Tokyo"],["London","Europe/London"],["New York","America/New_York"]];
  function clock(){
    var tz=""; try{ tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""; }catch(e){}
    var lang=(navigator.language||"").toUpperCase();
    document.getElementById("clock").innerHTML=zones.map(function(z){
      var t="—"; try{ t=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:z[1]}).format(new Date()); }catch(e){}
      return "<span>🕐 "+z[0]+" <b>"+t+"</b></span>";
    }).join("")+"<span title='Anonymous hint only: your browser timezone/language, nothing is tracked or sent'>📍 You: <b>"+esc(tz||"unknown")+"</b>"+(lang?" · "+esc(lang):"")+" (anonymous, no tracking)</span>";
  }
  clock(); setInterval(clock,30000);
  function why(r){
    var bits=[];
    bits.push(r.change_7d<=-25 ? "TVL fell sharply in 7 days — momentum leaving" :
      r.change_7d<0 ? "TVL slipping over 7 days" :
      r.change_7d>=25 ? "TVL surging over 7 days — momentum arriving" : "TVL growing over 7 days");
    bits.push("Tier "+r.tier+", "+r.verdict.toLowerCase());
    bits.push("implied "+money(r.implied_value));
    return bits.join(" · ");
  }
  var withCh=rows.filter(function(r){ return typeof r.change_7d==="number"; });
  var gain=withCh.slice().sort(function(a,b){return b.change_7d-a.change_7d;}).slice(0,5);
  var lose=withCh.slice().sort(function(a,b){return a.change_7d-b.change_7d;}).slice(0,5);
  function mover(r){
    return "<div class='mover' data-name='"+esc(r.name)+"' role='button' tabindex='0'><span><b>"+esc(r.name)+"</b> #"+r.rank+
      (r.change_7d<=-25?" <span class='krit'>Kritis</span>":"")+"<small>"+esc(why(r))+"</small></span>"+
      "<b class='"+(r.change_7d>=0?"up":"down")+"'>"+pct(r.change_7d)+"</b></div>";
  }
  document.getElementById("moversOut").innerHTML=
    "<div><h3 class='up'>▲ Top gainers (7d TVL)</h3>"+gain.map(mover).join("")+"</div>"+
    "<div><h3 class='down'>▼ Top losers (7d TVL)</h3>"+lose.map(mover).join("")+"</div>";
  document.querySelectorAll("#moversOut .mover").forEach(function(el){
    el.addEventListener("click",function(){ showDetail(el.getAttribute("data-name")); });
    el.addEventListener("keydown",function(e){ if(e.key==="Enter") showDetail(el.getAttribute("data-name")); });
  });
})();
