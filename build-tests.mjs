import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {extractAnnual,extractPrices} from './refresh-data.mjs';
let count=0;function test(name,fn){fn();count++;console.log('PASS '+name)}
function fact(val,extra={}){return {start:'2019-01-01',end:'2019-12-31',filed:'2020-02-01',accn:'original',form:'10-K',val,...extra}}
const raw={facts:{'us-gaap':{NetIncomeLoss:{units:{USD:[fact(100),fact(130,{filed:'2021-02-01',accn:'restated'})]}},CommonStockSharesOutstanding:{units:{shares:[fact(10,{start:undefined})]}},StockholdersEquity:{units:{USD:[fact(200,{start:undefined})]}},WeightedAverageNumberOfDilutedSharesOutstanding:{units:{shares:[fact(12)]}},RevenueFromContractWithCustomerExcludingAssessedTax:{units:{USD:[fact(450,{end:'2018-12-31',filed:'2019-02-01'})]}},Revenues:{units:{USD:[fact(500)]}}}}};
test('first available filing used, later restatement excluded',()=>assert.equal(extractAnnual(raw)[0].facts.income,100));
test('alias fallback follows the matching fiscal period',()=>assert.equal(extractAnnual(raw)[0].facts.revenue,500));
test('same-filing matching prevents later facts leaking backward',()=>{let r=structuredClone(raw);r.facts['us-gaap'].StockholdersEquity.units.USD[0].filed='2021-02-01';assert.equal(extractAnnual(r)[0].facts.equity,null)});
test('later stock split rescales shares, not aggregate income',()=>{let r=extractAnnual(raw,[{date:'2020-08-01',ratio:4}])[0];assert.equal(r.facts.shares,40);assert.equal(r.facts.diluted,48);assert.equal(r.facts.income,100)});
test('split already reflected before filing is not reapplied',()=>assert.equal(extractAnnual(raw,[{date:'2019-08-01',ratio:4}])[0].facts.shares,10));
const q={open:Array(300).fill(100),high:Array(300).fill(102),low:Array(300).fill(99),close:Array(300).fill(101),volume:Array(300).fill(1000)},j={chart:{result:[{timestamp:Array.from({length:300},(_,i)=>1577836800+i*86400),indicators:{quote:[q]},meta:{currency:'USD',exchangeName:'TEST'},events:{splits:{test:{date:1580515200,numerator:4,denominator:1}}}}]}};
test('real-shape price extraction preserves source dates and split event',()=>{let r=extractPrices(j);assert.equal(r.rows.length,300);assert.equal(r.rows[0][0],'2020-01-01');assert.equal(r.splits[0].ratio,4)});
test('null price observations are omitted, never interpolated',()=>{let r=structuredClone(j);r.chart.result[0].indicators.quote[0].close[10]=null;assert.equal(extractPrices(r).rows.length,299)});
test('provider error is surfaced',()=>assert.throws(()=>extractPrices({chart:{error:{description:'Unavailable'}}}),/Unavailable/));
test('inconsistent provider OHLC rows are disclosed and omitted without interpolation',()=>{const r=structuredClone(j);r.chart.result[0].indicators.quote[0].open[10]=98;const result=extractPrices(r);assert.equal(result.rows.length,299);assert.equal(result.excludedRows.length,1);assert.match(result.excludedRows[0].reason,/OHLC/);assert.ok(!result.rows.some(row=>row[0]===result.excludedRows[0].date))});
test('last invalid source row cannot advance the displayed source bar timestamp',()=>{const r=structuredClone(j);r.chart.result[0].indicators.quote[0].close[299]=null;assert.equal(extractPrices(r).sourceBarStart,new Date(r.chart.result[0].timestamp[298]*1000).toISOString())});
const html=await fs.readFile(new URL('./index.html',import.meta.url),'utf8'),engine=await fs.readFile(new URL('./engine.js',import.meta.url),'utf8');
test('standalone engine is identical to tested source',()=>assert.equal(html.match(/<script id="analytics-engine">([\s\S]*?)<\/script>/)[1],engine));
console.log(count+' build and provenance tests passed.');
