'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const src = fs.readFileSync(path.join(__dirname, '..', 'main.js'), 'utf8');
class Base {}
class File {}
class Modal { close() { this.closed = true; } }
const api = { Plugin: Base, PluginSettingTab: Base, Modal, ItemView: Base, TFile: File, TFolder: Base,
  Notice: Base, normalizePath: s => s, setIcon() {}, Platform: {} };
let now = new Date(2027, 0, 1, 7, 30);
class Clock extends Date { constructor(...args) { super(...(args.length ? args : [+now])); } }
const [Manager, Plugin, View, Edit, age, primary, group, parse, prev, fmt, set, defaults] = new Function('require', 'module', 'Date', 'window', src + `
return [RecordManager, HealthRecordPlugin, HealthRecordView, RecordEditModal, pendingAgeHours, primarySleep, groupByDay, parseRecords, previousViewRange, formatDate, setTypes, defaultTypes]`)(() => api, {}, Clock, globalThis);
set(defaults());
const date = '2026-12-31', name = '2026-12月健康记录.md';
const header = '# 健康记录\n## ' + date + '\n';
const water = '- 水 | 08:00\n';
const row = {date, type:'水', time:'08:00'};
function setup(body = header + water) {
  const files = new Map();
  function put(path, content) {
    const f = Object.assign(new File(), {path, name:path, content});
    files.set(path, f);
    return f;
  }
  const f = put(name, body);
  const vault = { reads:0, writes:0, getMarkdownFiles:()=>[...files.values()], getAbstractFileByPath:p=>files.get(p),
    cachedRead:async file=>{ vault.reads++; return file.content; },
    create:async (p,t)=>{assert(!files.has(p)); return put(p,t);},
    process:async (file, fn)=>{const text=fn(file.content);vault.writes++;file.content=text;return text;}
  };
  const settings = {storageFolder:'',archivePeriod:'month',types:defaults()};
  const m = new Manager({vault}, settings);
  const p = Object.assign(new Plugin(), {manager:m, settings, refreshAllViews(){}, registerTypeCommands(){}});
  return {f, files, put, vault, m, p, list:()=>m.loadRange(date,date)};
}
let count = 0;
async function test(title,run) {await run(); count++; console.log('OK', title);}
(async()=>{
  await test('stale duplicate edit/delete/undo', async()=>{
    const {m,f,list}=setup(); const token=await m.addRecord(row); const data=await list(); assert.equal(data.length,2);
    f.content=header+water;
    await assert.rejects(m.updateRecord(data[0],{...row,time:'09:00'}));
    await assert.rejects(m.removeRecord(data[0]));
    await assert.rejects(m.undo(token)); assert.equal(f.content,header+water);
  });
  await test('replaced file at same path',async()=>{
    const {m,f,list,put}=setup();const [r]=await list();put(name,f.content);await assert.rejects(m.removeRecord(r));
  });
  await test('indented note and malformed YAML',async()=>{
    const {m,list,f}=setup(header+water+'  备注\n');await assert.rejects(m.removeRecord((await list())[0]));
    f.content='\uFEFF---\r\ntitle: abc\r\n---oops';m.invalidateCache();await assert.rejects(m.addRecord(row));assert(f.content.endsWith('---oops'));
  });
  await test('move during queue',async()=>{
    const {m,vault}=setup();const q=m.addRecord(row);m.settings.storageFolder='B';await assert.rejects(q);assert.equal(vault.writes,0);
  });
  await test('exclude backup and preserve legacy names',async()=>{
    const {m,put,f}=setup('');const b=put('2026-12备份.md',header+water);put('2026-12.md',header+water);
    const t=await m.addRecord(row);assert.equal(t.file,f);assert.equal(b.content,header+water);
  });
  await test('failed read never creates substitute',async()=>{
    const {m,files,vault,put}=setup();files.clear();put('2026年健康记录.md',header+water);vault.cachedRead=async()=>{throw Error('simulated read');};
    await assert.rejects(m.addRecord(row));assert.equal(files.size,1);assert.equal(vault.writes,0);
  });
  await test('legacy non-process fallback detects changed text',async()=>{
    const {m,vault,list}=setup();const [r]=await list();delete vault.process;let reads=0;vault.read=async f=>reads++?'changed':f.content;
    vault.modify=async()=>{vault.writes++;};await assert.rejects(m.removeRecord(r));assert.equal(vault.writes,0);
  });
  await test('cross-year onset, concurrent clicks, wake in prior archive',async()=>{
    const {m,f,p,list,vault}=setup();now=new Date(2027,0,1,1,0);await Promise.all([p.recordOnset(),p.recordOnset()]);
    assert.equal(vault.writes,1);now=new Date(2027,0,1,7,30);const pending=await m.findPendingSleep('2027-01-01');
    assert.equal(age(pending,now),6.5);assert.equal(pending.date,date);await p.recordWake();assert(f.content.includes('01:00 | 07:30'));
    await assert.rejects(m.addRecord({date,type:'睡眠',onset:'23:30',wake:'08:00'}));assert.equal((await list()).length,2);
  });
  await test('night sorting, sleep days and invalid duration',()=>{
    const d=group(parse(header+'- 睡眠 | 23:00 | 00:15\n- 睡眠 | 01:00 | 01:00\n',name)).get(date);
    assert.equal(primary(d).onset,'01:00');const v=Object.create(View.prototype);const x=v.collectRangeMetrics([{day:d}]);
    assert.equal(x.sleepAvg,null);assert.equal(x.sleepDays,1);let delta;v.statCell=(_,label,text,d)=>{if(label==='记了睡眠')delta=d;};
    v.renderRangeStats([{day:d}],[{day:group(parse(header+water,name)).get(date)}]);assert.equal(delta,'↑ 1 天');
  });
  await test('calendar Friday comparison and rolling windows',()=>{
    for(const hour of [9,18]){now=new Date(2027,0,1,hour);assert.equal(prev({start:'2026-12-28',end:'2027-01-03'},false,'week').end,'2026-12-25');}
    for(let d=new Date(2024,0,1,16);d.getFullYear()<2027;d.setDate(d.getDate()+1))for(const tab of ['week','month']){
      const v=Object.assign(Object.create(View.prototype),{tab,anchor:d,plugin:{settings:{rangeMode:'rolling'}}});
      const r=v.rangeForTab(),p=prev(r,true,tab),l=tab==='week'?7:30,at=i=>fmt(new Date(d.getFullYear(),d.getMonth(),d.getDate()+i));
      assert.deepEqual([r.start,r.end,p.start,p.end],[at(1-l),at(0),at(1-2*l),at(-l)]);
    }
  });
  await test('setting rollback and queued preference',async()=>{
    const {p,m}=setup();p.loadData=async()=>({storageFolder:'A'});await p.loadSettings();m.updateSettings(p.settings);let disk;
    p.saveData=async v=>{if(v.storageFolder==='B')throw Error('simulated');disk=v;};p.settings.storageFolder='B';const save=p.saveSettings();
    await assert.rejects(m.addRecord(row));p.settings.lastTab='month';const pref=p.saveSettings();assert.equal(await save,false);assert.equal(await pref,true);
    assert.equal(m.settings.storageFolder,'A');assert.equal(disk.storageFolder,'A');assert.equal(disk.lastTab,'month');assert.equal(m.blocked,false);
  });
  await test('real detail handlers ignore triple click',async()=>{
    const {p,m,f,list}=setup(header+water+water);const buttons=[];
    class Element {
      style={setProperty(){}};createDiv(){return new Element();}createSpan(){return new Element();}
      createEl(tag,o){assert.equal(tag,'button');const e=new Element();if(o.cls.includes('hr-item-del'))buttons.push(e);return e;}
      setAttribute(){} querySelector(){return true;} addClass(){} removeClass(){} addEventListener(k,fn){this[k]=fn;}
    }
    View.prototype.renderDayList.call({plugin:p},group(await list()).get(date),new Element());
    for(let i=0;i<3;i++)buttons[0].click({stopPropagation(){}});await m.writeQueue;assert.equal(f.content,header+water);
  });
  await test('draft confirmation and save lock',()=>{
    const e=new Edit({},setup().p,{});e.draft=()=> 'changed';e.close();assert(!e.closed);e.saving=true;e.close();assert(!e.closed);e.saving=false;e.close();assert(e.closed);
  });
  await test('60 archives: one cold read per file, none on cached range',async()=>{
    const {m,put,files,vault}=setup();files.clear();for(let i=0;i<60;i++){
      const day=j=>fmt(new Date(2026,-i,j));put(day(1).slice(0,7)+'月健康记录.md','# 健康记录\n'+Array.from({length:28},(_,j)=>'## '+day(j+1)+'\n'+water.repeat(10)).join(''));
    }
    const start=performance.now();assert.equal((await m.loadRange('2026-01-01','2026-01-01')).length,10);assert.equal(vault.reads,60);
    console.log('Cold ms', (performance.now()-start).toFixed(2));assert.equal((await m.loadRange('2026-01-01','2026-01-28')).length,280);assert.equal(vault.reads,60);
  });
  console.log('PASS',count);
})().catch(e=>{console.error(e);process.exitCode=1;});
