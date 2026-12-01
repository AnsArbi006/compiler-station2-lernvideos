const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const library=JSON.parse(html.match(/<script id="library-data" type="application\/json">(.*?)<\/script>/s)[1]);
const videos=library.lectures.flatMap(l=>l.videos);
function context(keys=[]){const ctx={completedVideoKeys:new Set(keys)};vm.createContext(ctx);vm.runInContext(html.slice(html.indexOf('function completionStats('),html.indexOf('function renderLearningProgress('))+html.slice(html.indexOf('function playbackPercent('),html.indexOf('function updatePosition(')),ctx);return ctx;}
test('lecture counts are 6, 8, 9; 23 belongs to the whole library',()=>assert.deepEqual(library.lectures.map(l=>l.videos.length),[6,8,9]));
test('all eight lecture 2 videos give exactly 100%, independent of other lectures',()=>{const group=library.lectures[1].videos,ctx=context(group.map(v=>v.key));assert.equal(ctx.completionStats(group).percent,100);assert.equal(ctx.completionStats(group).total,8);assert.ok(ctx.completionStats(videos).percent<100);});
test('unchecking a video removes lecture completion; other lecture keys do not count',()=>{const group=library.lectures[1].videos,ctx=context(videos.filter(v=>v.key!==group[0].key).map(v=>v.key));assert.equal(ctx.completionStats(group).count,7);assert.ok(ctx.completionStats(group).percent<100);assert.equal(context().completionStats(group).percent,0);});
test('ended playback is exactly 100 despite duration metadata mismatch',()=>{const ctx=context();assert.equal(ctx.playbackPercent(423.9,424.125,true),100);assert.equal(ctx.playbackPercent(423.9,424.125,false),99);assert.equal(ctx.playbackPercent(0,0,false),0);assert.equal(ctx.playbackPercent(10,20,false),50);});
