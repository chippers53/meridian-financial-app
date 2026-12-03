// Final event wiring follows the shared CSV / study handlers.
$('price-field').onchange=()=>{state.priceField=$('price-field').value;for(let key of [...state.hidden])if(key.startsWith('price:'))state.hidden.delete(key);render()};
$('ticker-search').oninput=renderLookup;
function submitLookup(){const q=$('ticker-search').value.trim(),s=M.symbol(q);if(INDEXES.includes(s)||market().listings.some(r=>r.symbol===s))requestTicker(s);else{renderLookup();$('lookup-results').querySelector('button')?.focus()}}
$('lookup-add').onclick=submitLookup;$('ticker-search').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submitLookup()}else if(e.key==='ArrowDown'){e.preventDefault();renderLookup();$('lookup-results').querySelector('button')?.focus()}else if(e.key==='Escape')$('lookup-results').classList.add('hidden')};
$('lookup-results').onkeydown=e=>{const buttons=[...$('lookup-results').querySelectorAll('button')],i=buttons.indexOf(document.activeElement);if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();buttons[Math.max(0,Math.min(buttons.length-1,i+(e.key==='ArrowDown'?1:-1)))]?.focus()}else if(e.key==='Escape'){$('lookup-results').classList.add('hidden');$('ticker-search').focus()}};
document.addEventListener('click',e=>{let button=e.target.closest('[data-lookup-symbol]');if(button)requestTicker(button.dataset.lookupSymbol);else if(!e.target.closest('.lookup-row')){$('lookup-results').classList.add('hidden');$('ticker-search').setAttribute('aria-expanded','false')}});
$('compare-indexes').onclick=()=>selectPreset('indexes');$('compare-top10').onclick=()=>selectPreset('top10');$('compare-all').onclick=()=>selectPreset('all');
$('apply-filters').onclick=()=>{let min=Number($('cap-min').value||0),max=$('cap-max').value===''?Infinity:Number($('cap-max').value),neutral=Number($('neutral-band').value);if(!Number.isFinite(min)||min<0||max<min||Number.isNaN(max)||!Number.isFinite(neutral)||neutral<0||neutral>.5){toast('Use a nonnegative cap range with min ≤ max, and a neutral band from 0% to 0.5%.');return}state.marketFilters={exchange:$('filter-exchange').value,sector:$('filter-sector').value,min:min*1e9,max:max*1e9};state.neutral=neutral;renderMarket()};
$('filter-exchange').onchange=()=>$('apply-filters').click();$('filter-sector').onchange=()=>$('apply-filters').click();
$('reset-filters').onclick=()=>{state.marketFilters={exchange:'all',sector:'all',min:0,max:Infinity};$('filter-exchange').value='all';$('cap-min').value=0;$('cap-max').value='';$('neutral-band').value=.05;state.neutral=.05;renderMarket()};
$('sector-rail').onclick=e=>{let name=e.target.closest('[data-sector]')?.dataset.sector;if(name){state.marketFilters.sector=name;renderMarket()}};
$('reset-layout').onclick=()=>{state.panelOrder=[];state.widePanels=new Set(['price|ALL']);state.studies=[...DEFAULT_STUDIES];state.layout='overlay';$('layout').value='overlay';catalog();render()};
$('pause').onclick=()=>{state.paused=!state.paused;if(!state.paused)refresh();freshness()};
$('restore').onclick=()=>{bundle={...originalBundle,assets:{...originalBundle.assets}};state.imported=false;state.paused=false;state.selected=[...INDEXES];state.focus=INDEXES[0];state.historyErrors={};state.calcCache.clear();$('from').value='';$('to').value='';state.years=1;state.rangeMode=null;render();refresh()};
$('add-btn').onclick=()=>{let ticker=$('add-stock').value;if(ticker)requestTicker(ticker)};
$('load-live').onclick=()=>{const t=$('live-symbol').value||state.focus,row=listing(t),symbol=({'^IXIC':'NASDAQ:IXIC','^GSPC':'SP:SPX','^DJI':'DJ:DJI'})[t]||(t==='SPY'?'AMEX:SPY':(row.exchange==='NYSE'?'NYSE:':row.exchange==='NASDAQ'?'NASDAQ:':'')+(row.displaySymbol||t).replaceAll('/','.'));let host=$('live-chart');host.replaceChildren();let container=document.createElement('div');container.className='tradingview-widget-container';container.style.cssText='height:100%;width:100%';let slot=document.createElement('div');slot.className='tradingview-widget-container__widget';slot.style.cssText='height:calc(100% - 24px);width:100%';let credit=document.createElement('a');credit.href='https://www.tradingview.com/';credit.textContent='Market data by TradingView';credit.target='_blank';credit.rel='noopener nofollow';let script=document.createElement('script');script.src='https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';script.async=true;script.textContent=JSON.stringify({autosize:true,symbol,interval:'D',timezone:'America/New_York',theme:'dark',style:'1',locale:'en',hide_volume:false,allow_symbol_change:true,withdateranges:true,compareSymbols:[]});container.append(slot,credit,script);host.append(container);$('live-link').href='https://www.tradingview.com/symbols/'+symbol.replace(':','-')+'/'};
try{validateBundle(bundle)}catch(e){state.error=e.message}loadPreferences();catalog();render();refresh();
setInterval(()=>{freshness();if(!state.paused&&!state.busy&&!document.hidden&&Date.now()>=state.next)refresh()},1000);
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(render,180)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!state.paused&&Date.now()>=state.next)refresh()});
// Research navigation and simplified selection controls.
$('study-categories').onclick=e=>{const tab=e.target.closest('[data-category]');if(tab){state.activeCategory=tab.dataset.category;$('metric-search').value='';catalog();$('study-categories').querySelector('[aria-selected="true"]')?.focus()}};
$('study-categories').onkeydown=e=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;e.preventDefault();const tabs=[...$('study-categories').querySelectorAll('[role="tab"]')],i=tabs.indexOf(document.activeElement),next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;tabs[next].click()};
$('selected-studies').onclick=e=>{const id=e.target.closest('[data-remove-study]')?.dataset.removeStudy;if(id){state.studies=state.studies.filter(s=>s!==id);render()}};
$('analysis-controls').addEventListener('click',e=>{const preset=e.target.closest('[data-view]');if(preset){state.chartPins.clear();selectPreset(preset.dataset.view)}});
$('sector-rail').onclick=e=>{const name=e.target.closest('[data-sector]')?.dataset.sector;if(name)openSector(name)};
$('sector-companies').onclick=e=>{const t=e.target.closest('[data-open-stock]')?.dataset.openStock;if(t)openStock(t)};
$('close-sector').onclick=()=>{state.sectorView=null;$('sector-overview').classList.add('hidden');location.hash='overview';$('overview').scrollIntoView({block:'start',behavior:'instant'})};
$('ranges').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.period==='ytd'){const p=prepare(),end=$('to').value||p.dates.at(-1);state.rangeMode='ytd';state.years=0;$('from').value=end?end.slice(0,4)+'-01-01':'';$('to').value=''}else if(b.dataset.years!==undefined){state.rangeMode=null;state.years=Number(b.dataset.years);$('from').value='';$('to').value=''}state.chartPins.clear();render()};
for(const id of ['from','to'])$(id).onchange=()=>{if($('from').value&&$('to').value&&$('from').value>$('to').value){toast('The start date must precede the end date.');$(id).value='';return}state.rangeMode=null;state.years=0;state.chartPins.clear();render()};

initializeFinancialDesigns();
initializeResearch();
initializeDiscovery();
initializeSentiment();
initializeOfflineUpdates();

initializeLongTermHistory();
