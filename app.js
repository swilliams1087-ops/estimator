
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(Number(n||0));
const deepGet=(obj,path)=>path.split('.').reduce((o,k)=>o?.[k],obj);
const deepSet=(obj,path,val)=>{const p=path.split('.');let o=obj;p.slice(0,-1).forEach(k=>o=o[k]??=( {}));o[p.at(-1)]=val};
const clone=o=>JSON.parse(JSON.stringify(o));
const today=()=>new Date().toISOString().slice(0,10);

const FALLBACK_PRICE_BOOK=[{"category":"Labor / Allowance","key":"demo_full","item":"Full gut demolition","unit":"allowance","cost":2000,"notes":""},{"category":"Labor / Allowance","key":"demo_partial","item":"Partial demolition","unit":"allowance","cost":900,"notes":""},{"category":"Labor / Allowance","key":"frame_base","item":"General framing / blocking","unit":"allowance","cost":650,"notes":""},{"category":"Labor / Allowance","key":"frame_move_wall","item":"Move wall","unit":"allowance","cost":850,"notes":""},{"category":"Labor / Allowance","key":"frame_knee_wall","item":"Knee wall","unit":"allowance","cost":500,"notes":""},{"category":"Labor / Allowance","key":"frame_pocket_door","item":"Pocket door","unit":"allowance","cost":1200,"notes":""},{"category":"Plumbing","key":"plumb_shower","item":"Shower supply / valve","unit":"allowance","cost":550,"notes":""},{"category":"Plumbing","key":"plumb_vanity","item":"Vanity supply","unit":"allowance","cost":300,"notes":""},{"category":"Plumbing","key":"plumb_toilet","item":"Toilet supply","unit":"allowance","cost":250,"notes":""},{"category":"Plumbing","key":"plumb_shutoffs","item":"New shutoffs","unit":"allowance","cost":200,"notes":""},{"category":"Plumbing","key":"plumb_move_shower","item":"Move shower drain","unit":"allowance","cost":600,"notes":""},{"category":"Plumbing","key":"plumb_move_vanity","item":"Move vanity drain","unit":"allowance","cost":450,"notes":""},{"category":"Plumbing","key":"plumb_move_toilet","item":"Move toilet drain","unit":"allowance","cost":900,"notes":""},{"category":"Electrical","key":"elec_radiant","item":"Radiant floor heat electrical","unit":"allowance","cost":700,"notes":""},{"category":"Electrical","key":"elec_bidet","item":"Bidet outlet","unit":"allowance","cost":300,"notes":""},{"category":"Electrical","key":"elec_fan","item":"Bath fan wiring","unit":"allowance","cost":250,"notes":""},{"category":"Electrical","key":"elec_light","item":"Vanity lighting","unit":"allowance","cost":300,"notes":""},{"category":"Electrical","key":"elec_gfci","item":"GFCI / receptacles","unit":"allowance","cost":275,"notes":""},{"category":"Electrical","key":"elec_switch","item":"Switch relocation","unit":"allowance","cost":250,"notes":""},{"category":"Electrical","key":"elec_circuit","item":"Dedicated circuit","unit":"allowance","cost":500,"notes":""},{"category":"HVAC","key":"hvac_allowance","item":"Ventilation / ductwork","unit":"allowance","cost":700,"notes":""},{"category":"Shower","key":"shower_fiberglass_pan","item":"Fiberglass shower pan install","unit":"allowance","cost":700,"notes":""},{"category":"Shower","key":"shower_custom_pan","item":"Custom tile pan install","unit":"allowance","cost":2200,"notes":""},{"category":"Shower","key":"shower_curbless","item":"Curbless shower allowance","unit":"allowance","cost":3200,"notes":""},{"category":"Shower","key":"shower_kerdi_board","item":"Kerdi Board installation","unit":"allowance","cost":1300,"notes":""},{"category":"Shower","key":"shower_kerdi_sheet","item":"Kerdi sheet installation","unit":"allowance","cost":1200,"notes":""},{"category":"Tile","key":"tile_wall_labor","item":"Shower wall tile labor","unit":"allowance","cost":3800,"notes":""},{"category":"Tile","key":"tile_large_format","item":"Large-format wall handling","unit":"allowance","cost":900,"notes":""},{"category":"Tile","key":"tile_herringbone","item":"Herringbone complexity","unit":"allowance","cost":1200,"notes":""},{"category":"Shower","key":"niche_each","item":"Niche installation","unit":"each","cost":450,"notes":""},{"category":"Shower","key":"shelf_each","item":"Shelf installation","unit":"each","cost":175,"notes":""},{"category":"Shower","key":"bench_allowance","item":"Bench / structural support","unit":"allowance","cost":650,"notes":""},{"category":"Flooring","key":"floor_tile_labor_sqft","item":"Bathroom tile floor labor","unit":"sq ft","cost":18,"notes":""},{"category":"Flooring","key":"floor_lvp_labor_sqft","item":"LVP installation labor","unit":"sq ft","cost":8,"notes":""},{"category":"Flooring","key":"subfloor_repair_sqft","item":"Known subfloor repair","unit":"sq ft","cost":20,"notes":""},{"category":"Toilet","key":"upflush_allowance","item":"Upflush / pump system","unit":"allowance","cost":2500,"notes":""},{"category":"Accessories","key":"accessory_each","item":"Accessory installation","unit":"each","cost":85,"notes":""},{"category":"Closeout","key":"finish_cleanup","item":"Finish / punch / cleanup","unit":"allowance","cost":800,"notes":""},{"category":"Materials","key":"mat_2x4","item":"2x4 framing lumber","unit":"each","cost":5.75,"notes":""},{"category":"Materials","key":"mat_rockwool","item":"Rockwool insulation","unit":"bag","cost":78,"notes":""},{"category":"Materials","key":"mat_drywall","item":"Moisture-resistant drywall 4x8","unit":"sheet","cost":22,"notes":""},{"category":"Materials","key":"mat_kerdi_board","item":"Kerdi Board 1/2 in 4x8","unit":"sheet","cost":130,"notes":""},{"category":"Materials","key":"mat_kerdi_band","item":"Kerdi-Band roll","unit":"roll","cost":42,"notes":""},{"category":"Materials","key":"mat_kerdi_fasteners","item":"Kerdi fasteners / washers","unit":"box","cost":38,"notes":""},{"category":"Materials","key":"mat_thinset","item":"Premium thinset mortar","unit":"bag","cost":38,"notes":""},{"category":"Materials","key":"mat_grout","item":"Grout","unit":"bag","cost":48,"notes":""},{"category":"Materials","key":"mat_wall_tile","item":"Wall tile allowance","unit":"sq ft","cost":6.5,"notes":""},{"category":"Materials","key":"mat_floor_tile","item":"Bathroom floor tile allowance","unit":"sq ft","cost":6.5,"notes":""},{"category":"Materials","key":"mat_mosaic","item":"Mosaic tile allowance","unit":"sq ft","cost":14,"notes":""},{"category":"Materials","key":"mat_lvp","item":"LVP allowance","unit":"sq ft","cost":4.5,"notes":""},{"category":"Materials","key":"mat_fiberglass_pan","item":"Fiberglass shower pan","unit":"each","cost":550,"notes":""},{"category":"Materials","key":"mat_heat","item":"Radiant floor heat system","unit":"sq ft","cost":14,"notes":""},{"category":"Materials","key":"mat_fan_duct","item":"Insulated bath fan duct","unit":"kit","cost":95,"notes":""},{"category":"Materials","key":"mat_roof_cap","item":"Roof vent cap / flashing","unit":"each","cost":85,"notes":""},{"category":"Materials","key":"mat_pocket_door","item":"Pocket door frame / hardware","unit":"kit","cost":425,"notes":""},{"category":"Materials","key":"mat_accessory","item":"Bathroom accessory allowance","unit":"each","cost":45,"notes":""},{"category":"Materials","key":"mat_misc","item":"Fasteners, sealants, protection and misc.","unit":"allowance","cost":650,"notes":""}];
const FLOW=['scope','demo','framing','plumbing','electrical','hvac','wet','shower','tile','flooring','toilet','accessories','photos','materials','pricing','review'];
const MODULES=[
['scope','Scope'],['demo','Demolition'],['framing','Framing'],['plumbing','Plumbing'],['electrical','Electrical'],['hvac','HVAC / Ventilation'],['wet','Wet Area'],['shower','Shower'],['tile','Tile'],['flooring','Flooring'],['toilet','Toilet / Bidet'],['accessories','Accessories'],['photos','Photos'],['materials','Materials'],['pricing','Pricing'],['review','Review'],['proposal','Proposal']
];

const CHOICES={
demo:['Full gut','Tub','Shower','Vanity','Toilet','Flooring','Drywall','Ceiling','Insulation','Window','Door','Trim','Dumpster'],
framing:['Move wall','Knee wall','Pocket door','Niche framing','Bench blocking','Grab bar blocking','Cabinet blocking','Window framing','Rockwool insulation'],
plumbingSupply:['Shower','Vanity','Toilet','New shutoffs'],
plumbingDrain:['Move shower drain','Move vanity drain','Move toilet drain'],
electrical:['Radiant floor heat','Bidet outlet','Bath fan wiring','Vanity lighting','GFCI / receptacles','Switch relocation','Dedicated circuit'],
hvac:['Bath fan','Vent through roof','Vent through wall','New duct','Insulated duct','Roof cap','Wall cap'],
wet:['Standard tub','Fiberglass shower','Tile shower','Acrylic shower','Freestanding tub','Whirlpool / spa tub'],
showerSize:['30x60','30x48','32x60','32x48','36x36','Custom'],
showerBase:['Fiberglass pan','Custom tile pan','Curbless'],
drain:['Left','Right','Center','Linear'],
waterproof:['Kerdi Board','Cement board','Kerdi sheet'],
bench:['Fold-down bench','Corner bench','Built-in bench'],
fixture:['Standard shower head','Detached hand wand','Remote hand wand','Ceiling rain head','Tub spout'],
glass:['Sliding glass door','Hinged glass door','Fixed glass panel','Customer supplied','Contractor supplied'],
wallTile:['Acrylic wall panels','4x12','6x6','12x12','12x24','24x48','Hexagonal','Custom'],
pattern:['Stacked','Brick','Herringbone'],
nicheFinish:['Same as wall tile','Same as floor tile','Accent tile'],
accent:['Horizontal accent band','Vertical accent band','Accent back wall'],
floorType:['Tile','LVP'],
subfloor:['Existing subfloor acceptable','Known subfloor repairs','Unknown until demolition'],
floorOption:['Radiant heat','Uncoupling membrane','Self-leveling required','Transition strip','Remove and reset toilet'],
toiletType:['Standard toilet','Comfort-height toilet','Bidet toilet','Bidet seat','Wall-hung toilet'],
upflush:['Upflush toilet system','Macerating pump','Sewage ejector pump','Floor cutting / concrete patch'],
finish:['Black','Chrome','Brushed nickel','Polished nickel','Brass','Bronze','White','Custom'],
accessory:['Towel bar','Hand towel ring','Toilet-paper holder','Robe hook','Grab bar','Mirror','Medicine cabinet','Shower curtain rod']
};

const blankProject=()=>({
id:crypto.randomUUID(),
meta:{projectName:'',estimateDate:today(),createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()},
customer:{name:'',address:'',phone:'',email:''},
scope:{type:'',roomLength:'',roomWidth:'',ceilingHeight:8},
demo:[],framing:[],plumbing:{supply:[],drain:[]},electrical:[],hvac:[],wetArea:'',
shower:{size:'',customWidth:'',customLength:'',base:'',drain:'',waterproofing:'',niches:[],shelves:[],benches:[],fixtures:[],glass:[]},
tile:{wallSize:'',pattern:'',wallSelection:'',wallColor:'',groutColor:'',trimFinish:'',nicheFinish:'',accent:[],accentSelection:'',accentHeight:'',accentBandHeight:12},
flooring:{type:'',selection:'',color:'',size:'',groutColor:'',subfloor:'',repairArea:'',repairNotes:'',options:[]},
toilet:{type:'',upflush:[]},accessories:{finish:'',customFinish:'',items:[]},
photos:{site:[],concept:[],product:[]},
pricing:{contingencyPct:5,markupPct:35,overrides:{}},
materials:{overrides:{}},
proposal:{overview:'',scope:'',customerSupplied:'',exclusions:'',payments:'',terms:''},
completed:{}
});

let project=blankProject(), priceBook=[], priceBookUpdated=today(), currentPage='main';

function loadPriceBook(){
  const saved=localStorage.getItem('lsRealPriceBook');
  if(saved){
    try{priceBook=JSON.parse(saved)}catch{priceBook=clone(FALLBACK_PRICE_BOOK)}
    priceBookUpdated=localStorage.getItem('lsRealPriceBookDate')||today();
    return;
  }
  priceBook=clone(FALLBACK_PRICE_BOOK);
  priceBookUpdated=today();
  fetch('data/pricebook.json')
    .then(r=>r.ok?r.json():Promise.reject())
    .then(d=>{if(Array.isArray(d)&&d.length){priceBook=d;renderPriceBook()}})
    .catch(()=>{});
}
function pb(key){return Number(priceBook.find(x=>x.key===key)?.cost||0)}
function item(key){return priceBook.find(x=>x.key===key)||{item:key,unit:'each',cost:0,category:'Other'}}

function nav(id){
  currentPage=id;
  $$('.page').forEach(p=>p.classList.toggle('active',p.id===id));
  const page=$('#'+id); $('#pageRef').textContent=page?.dataset.ref||'';
  $('#stepNav').classList.toggle('hidden',!FLOW.includes(id));
  if(id==='dashboard')renderDashboard();
  if(id==='materials')renderMaterials();
  if(id==='pricing')renderPricing();
  if(id==='review')renderReview();
  if(id==='proposal')renderProposal();
  if(id==='saved')renderSaved();
  if(id==='pricebook')renderPriceBook();
  bindAll();
  autosave();
  scrollTo(0,0);
}
function currentFlowIndex(){return FLOW.indexOf(currentPage)}
function next(){project.completed[currentPage]=true;const i=currentFlowIndex();nav(FLOW[Math.min(i+1,FLOW.length-1)])}
function prev(){const i=currentFlowIndex();nav(i<=0?'dashboard':FLOW[i-1])}

function bindAll(){
  $$('[data-bind]').forEach(el=>{
    const path=el.dataset.bind, val=deepGet(project,path);
    if(el.type==='radio')el.checked=val===el.value;
    else if(el.type==='checkbox')el.checked=Array.isArray(val)&&val.includes(el.value);
    else el.value=val??'';
    el.oninput=el.onchange=()=>{
      if(el.type==='radio')deepSet(project,path,el.value);
      else if(el.type==='checkbox'){
        let arr=deepGet(project,path)||[];
        arr=el.checked?[...new Set([...arr,el.value])]:arr.filter(x=>x!==el.value);
        if(path==='demo' && el.value==='Full gut' && el.checked) arr=[...CHOICES.demo];
        if(path==='demo' && el.value!=='Full gut' && !el.checked) arr=arr.filter(x=>x!=='Full gut');
        deepSet(project,path,arr);
      } else deepSet(project,path,el.type==='number'&&el.value!==''?Number(el.value):el.value);
      applyRules(); updateMetrics(); autosave();
    };
  });
}
function choiceHTML(path,values,type='checkbox'){return values.map(v=>`<label class="choice"><input data-bind="${path}" type="${type}" value="${v}">${v}</label>`).join('')}
function renderStaticChoices(){
  $('#demoChoices').innerHTML=choiceHTML('demo',CHOICES.demo);
  $('#framingChoices').innerHTML=choiceHTML('framing',CHOICES.framing);
  $('#plumbingSupply').innerHTML=choiceHTML('plumbing.supply',CHOICES.plumbingSupply);
  $('#plumbingDrain').innerHTML=choiceHTML('plumbing.drain',CHOICES.plumbingDrain);
  $('#electricalChoices').innerHTML=choiceHTML('electrical',CHOICES.electrical);
  $('#hvacChoices').innerHTML=choiceHTML('hvac',CHOICES.hvac);
  $('#wetChoices').innerHTML=choiceHTML('wetArea',CHOICES.wet,'radio');
  $('#showerSizeChoices').innerHTML=choiceHTML('shower.size',CHOICES.showerSize,'radio');
  $('#showerBaseChoices').innerHTML=choiceHTML('shower.base',CHOICES.showerBase,'radio');
  $('#drainChoices').innerHTML=choiceHTML('shower.drain',CHOICES.drain,'radio');
  $('#waterproofChoices').innerHTML=choiceHTML('shower.waterproofing',CHOICES.waterproof,'radio');
  $('#benchChoices').innerHTML=choiceHTML('shower.benches',CHOICES.bench);
  $('#fixtureChoices').innerHTML=choiceHTML('shower.fixtures',CHOICES.fixture);
  $('#glassChoices').innerHTML=choiceHTML('shower.glass',CHOICES.glass);
  $('#wallTileChoices').innerHTML=choiceHTML('tile.wallSize',CHOICES.wallTile,'radio');
  $('#patternChoices').innerHTML=choiceHTML('tile.pattern',CHOICES.pattern,'radio');
  $('#nicheFinishChoices').innerHTML=choiceHTML('tile.nicheFinish',CHOICES.nicheFinish,'radio');
  $('#accentChoices').innerHTML=choiceHTML('tile.accent',CHOICES.accent);
  $('#floorTypeChoices').innerHTML=choiceHTML('flooring.type',CHOICES.floorType,'radio');
  $('#subfloorChoices').innerHTML=choiceHTML('flooring.subfloor',CHOICES.subfloor,'radio');
  $('#floorOptionChoices').innerHTML=choiceHTML('flooring.options',CHOICES.floorOption);
  $('#toiletTypeChoices').innerHTML=choiceHTML('toilet.type',CHOICES.toiletType,'radio');
  $('#upflushChoices').innerHTML=choiceHTML('toilet.upflush',CHOICES.upflush);
  $('#finishChoices').innerHTML=choiceHTML('accessories.finish',CHOICES.finish,'radio');
  $('#accessoryChoices').innerHTML=choiceHTML('accessories.items',CHOICES.accessory);
  bindAll();
}
function applyRules(){
  $('#customShowerSize').classList.toggle('hidden',project.shower.size!=='Custom');
  $('#subfloorRepairBox').classList.toggle('hidden',project.flooring.subfloor!=='Known subfloor repairs');
  if(project.shower.size==='Custom' && (!project.shower.base || project.shower.base==='Fiberglass pan')) project.shower.base='Custom tile pan';
  if(project.toilet.type.includes('Bidet')&&!project.electrical.includes('Bidet outlet')){/* warning only */}
  renderRepeaters();
}
function updateMetrics(){
  const area=(Number(project.scope.roomLength)||0)*(Number(project.scope.roomWidth)||0);
  $('#floorArea').textContent=`${area.toFixed(1)} sq ft`;
}
function renderRepeaters(){
  $('#nicheList').innerHTML=project.shower.niches.map((n,i)=>`<div class="repeat-card"><div class="repeat-head"><strong>Niche ${i+1}</strong><button data-remove-niche="${i}">Remove</button></div><label>Size<select data-niche-size="${i}"><option ${n.size==='12x12'?'selected':''}>12x12</option><option ${n.size==='12x20'?'selected':''}>12x20</option><option ${n.size==='Custom'?'selected':''}>Custom</option></select></label></div>`).join('');
  $('#shelfList').innerHTML=project.shower.shelves.map((n,i)=>`<div class="repeat-card"><div class="repeat-head"><strong>Shelf ${i+1}</strong><button data-remove-shelf="${i}">Remove</button></div><label>Type<select data-shelf-type="${i}"><option ${n.type==='Corner shelf'?'selected':''}>Corner shelf</option><option ${n.type==='Custom shelf'?'selected':''}>Custom shelf</option></select></label></div>`).join('');
  $$('[data-remove-niche]').forEach(b=>b.onclick=()=>{project.shower.niches.splice(+b.dataset.removeNiche,1);renderRepeaters();autosave()});
  $$('[data-remove-shelf]').forEach(b=>b.onclick=()=>{project.shower.shelves.splice(+b.dataset.removeShelf,1);renderRepeaters();autosave()});
  $$('[data-niche-size]').forEach(s=>s.onchange=()=>{project.shower.niches[+s.dataset.nicheSize].size=s.value;autosave()});
  $$('[data-shelf-type]').forEach(s=>s.onchange=()=>{project.shower.shelves[+s.dataset.shelfType].type=s.value;autosave()});
}

function renderDashboard(){
  $('#dashboardTitle').textContent=(project.meta.projectName||project.customer.address||'Bathroom')+' Estimate';
  $('#dashboardMeta').textContent=[project.customer.name,project.meta.estimateDate].filter(Boolean).join(' · ');
  $('#dashboardGrid').innerHTML=MODULES.map(([id,label])=>`<button class="module ${project.completed[id]?'done':''}" data-nav="${id}">${label}<span>${project.completed[id]?'Complete':'Not started'}</span></button>`).join('');
  bindNav();
}

function showerDims(){
  if(project.shower.size==='Custom')return {w:Number(project.shower.customWidth)||0,l:Number(project.shower.customLength)||0};
  const [w,l]=(project.shower.size||'0x0').split('x').map(Number);return {w:w||0,l:l||0};
}
function materials(){
  const rows=[];const add=(cat,key,qty,cond=true)=>{if(!cond||!qty)return;const base=item(key),ov=project.materials.overrides[key]||{};rows.push({category:cat,key,item:base.item,unit:base.unit,qty:Number(ov.qty??qty),unitCost:Number(ov.unitCost??base.cost)})};
  const area=(Number(project.scope.roomLength)||0)*(Number(project.scope.roomWidth)||0);
  const h=(Number(project.scope.ceilingHeight)||8)*12, sd=showerDims();
  const showerWalls=((sd.l+2*sd.w)*h)/144, showerFloor=(sd.w*sd.l)/144;
  add('Framing','mat_2x4',12,project.framing.length>0); add('Framing','mat_rockwool',2,project.framing.includes('Rockwool insulation')); add('Framing','mat_pocket_door',1,project.framing.includes('Pocket door'));
  add('Wallboard','mat_drywall',Math.ceil((area*2.5)/32),project.demo.includes('Drywall')||project.demo.includes('Full gut'));
  add('Shower','mat_fiberglass_pan',1,project.shower.base==='Fiberglass pan');
  add('Waterproofing','mat_kerdi_board',Math.ceil(showerWalls*1.1/32),project.shower.waterproofing==='Kerdi Board'); add('Waterproofing','mat_kerdi_band',1,['Kerdi Board','Kerdi sheet'].includes(project.shower.waterproofing)); add('Waterproofing','mat_kerdi_fasteners',1,project.shower.waterproofing==='Kerdi Board');
  add('Tile','mat_wall_tile',Math.ceil(showerWalls*1.15),project.wetArea==='Tile shower'); add('Tile','mat_mosaic',Math.ceil(showerFloor*1.15),['Custom tile pan','Curbless'].includes(project.shower.base));
  add('Flooring',project.flooring.type==='LVP'?'mat_lvp':'mat_floor_tile',Math.ceil(area*1.1),!!project.flooring.type);
  add('Tile Setting','mat_thinset',Math.ceil((showerWalls+area+showerFloor)*1.15/50),project.wetArea==='Tile shower'||project.flooring.type==='Tile');
  add('Tile Setting','mat_grout',Math.ceil((showerWalls+area+showerFloor)/150),project.wetArea==='Tile shower'||project.flooring.type==='Tile');
  add('Electrical','mat_heat',Math.ceil(area*.75),project.flooring.options.includes('Radiant heat')||project.electrical.includes('Radiant floor heat'));
  add('Ventilation','mat_fan_duct',1,project.hvac.includes('New duct')||project.hvac.includes('Insulated duct')); add('Ventilation','mat_roof_cap',1,project.hvac.includes('Vent through roof')||project.hvac.includes('Roof cap'));
  add('Accessories','mat_accessory',project.accessories.items.length,project.accessories.items.length>0); add('Miscellaneous','mat_misc',1,true);
  return rows;
}
function renderMaterials(){
  const rows=materials();
  $('#materialCount').textContent=rows.length;$('#materialBookDate').textContent=priceBookUpdated;
  $('#materialsTable').innerHTML=rows.map((m,i)=>`<tr><td>${m.category}</td><td>${m.item}</td><td><input class="table-input" type="number" step=".1" data-mat-qty="${m.key}" value="${m.qty}"></td><td>${m.unit}</td><td><input class="table-input" type="number" step=".01" data-mat-cost="${m.key}" value="${m.unitCost}"></td><td>${money(m.qty*m.unitCost)}</td></tr>`).join('');
  $('#materialCost').textContent=money(rows.reduce((a,m)=>a+m.qty*m.unitCost,0));
  $$('[data-mat-qty]').forEach(el=>el.onchange=()=>{project.materials.overrides[el.dataset.matQty]??={};project.materials.overrides[el.dataset.matQty].qty=Number(el.value)||0;renderMaterials();autosave()});
  $$('[data-mat-cost]').forEach(el=>el.onchange=()=>{project.materials.overrides[el.dataset.matCost]??={};project.materials.overrides[el.dataset.matCost].unitCost=Number(el.value)||0;renderMaterials();autosave()});
}
function pricingItems(){
  const out=[];const add=(group,key,label,amount,cond=true)=>{if(!cond||!amount)return;const value=project.pricing.overrides[key]??amount;out.push({group,key,label,amount:Number(value)})};
  add('Demolition','demo_full','Full gut demolition',pb('demo_full'),project.demo.includes('Full gut'));add('Demolition','demo_partial','Partial demolition',pb('demo_partial'),!project.demo.includes('Full gut')&&project.demo.length>0);
  add('Framing','frame_base','General framing / blocking',pb('frame_base'),project.framing.length>0);add('Framing','frame_move_wall','Move wall',pb('frame_move_wall'),project.framing.includes('Move wall'));add('Framing','frame_knee_wall','Knee wall',pb('frame_knee_wall'),project.framing.includes('Knee wall'));add('Framing','frame_pocket_door','Pocket door',pb('frame_pocket_door'),project.framing.includes('Pocket door'));
  [['Shower','plumb_shower'],['Vanity','plumb_vanity'],['Toilet','plumb_toilet'],['New shutoffs','plumb_shutoffs']].forEach(([v,k])=>add('Plumbing',k,v,pb(k),project.plumbing.supply.includes(v)));
  [['Move shower drain','plumb_move_shower'],['Move vanity drain','plumb_move_vanity'],['Move toilet drain','plumb_move_toilet']].forEach(([v,k])=>add('Plumbing',k,v,pb(k),project.plumbing.drain.includes(v)));
  [['Radiant floor heat','elec_radiant'],['Bidet outlet','elec_bidet'],['Bath fan wiring','elec_fan'],['Vanity lighting','elec_light'],['GFCI / receptacles','elec_gfci'],['Switch relocation','elec_switch'],['Dedicated circuit','elec_circuit']].forEach(([v,k])=>add('Electrical',k,v,pb(k),project.electrical.includes(v)));
  add('HVAC / Ventilation','hvac_allowance','Ventilation / ductwork',pb('hvac_allowance'),project.hvac.length>0);
  add('Shower','shower_fiberglass_pan','Fiberglass shower pan',pb('shower_fiberglass_pan'),project.shower.base==='Fiberglass pan');add('Shower','shower_custom_pan','Custom tile pan',pb('shower_custom_pan'),project.shower.base==='Custom tile pan');add('Shower','shower_curbless','Curbless shower',pb('shower_curbless'),project.shower.base==='Curbless');
  add('Shower','shower_kerdi_board','Kerdi Board waterproofing',pb('shower_kerdi_board'),project.shower.waterproofing==='Kerdi Board');add('Shower','shower_kerdi_sheet','Kerdi sheet waterproofing',pb('shower_kerdi_sheet'),project.shower.waterproofing==='Kerdi sheet');
  add('Tile','tile_wall_labor','Shower wall tile labor',pb('tile_wall_labor'),project.wetArea==='Tile shower');add('Tile','tile_large_format','Large-format handling',pb('tile_large_format'),['24x48','Hexagonal'].includes(project.tile.wallSize));add('Tile','tile_herringbone','Herringbone complexity',pb('tile_herringbone'),project.tile.pattern==='Herringbone');
  add('Shower','niches','Niches',project.shower.niches.length*pb('niche_each'),project.shower.niches.length>0);add('Shower','shelves','Shelves',project.shower.shelves.length*pb('shelf_each'),project.shower.shelves.length>0);add('Shower','bench_allowance','Bench / support',pb('bench_allowance'),project.shower.benches.length>0);
  const area=(Number(project.scope.roomLength)||0)*(Number(project.scope.roomWidth)||0);add('Flooring','floor_tile_labor','Tile floor labor',area*pb('floor_tile_labor_sqft'),project.flooring.type==='Tile');add('Flooring','floor_lvp_labor','LVP installation',area*pb('floor_lvp_labor_sqft'),project.flooring.type==='LVP');add('Flooring','subfloor_repair','Known subfloor repair',(Number(project.flooring.repairArea)||0)*pb('subfloor_repair_sqft'),project.flooring.subfloor==='Known subfloor repairs');
  add('Toilet / Upflush','upflush_allowance','Upflush / pump allowance',pb('upflush_allowance'),project.toilet.upflush.length>0);
  add('Accessories','accessory_install','Accessories installation',project.accessories.items.length*pb('accessory_each'),project.accessories.items.length>0);
  add('Materials','materials_generated','Calculated materials',materials().reduce((a,m)=>a+m.qty*m.unitCost,0),true);add('Closeout','finish_cleanup','Finish / punch / cleanup',pb('finish_cleanup'),true);
  return out;
}
function totals(){
  const items=pricingItems(),direct=items.reduce((a,x)=>a+x.amount,0),cont=direct*(Number(project.pricing.contingencyPct)||0)/100,sell=(direct+cont)*(1+(Number(project.pricing.markupPct)||0)/100);return {items,direct,cont,sell}
}
function renderPricing(){
  const t=totals(),groups={};t.items.forEach(x=>(groups[x.group]??=[]).push(x));
  $('#pricingGroups').innerHTML=Object.entries(groups).map(([g,rows])=>`<div class="pricing-group"><h3>${g}</h3>${rows.map(x=>`<div class="pricing-row"><span>${x.label}</span><input type="number" step="25" data-price="${x.key}" value="${x.amount}"></div>`).join('')}<div class="pricing-row pricing-subtotal"><span>${g} allowance</span><strong>${money(rows.reduce((a,x)=>a+x.amount,0))}</strong></div></div>`).join('');
  $('#directCost').textContent=money(t.direct);$('#sellPrice').textContent=money(t.sell);
  $$('[data-price]').forEach(el=>el.onchange=()=>{project.pricing.overrides[el.dataset.price]=Number(el.value)||0;renderPricing();autosave()});
  bindAll();
}

function warnings(){
  const w=[];if(!project.customer.email)w.push('Homeowner email is missing.');if(!project.scope.roomLength||!project.scope.roomWidth)w.push('Room dimensions are incomplete.');if(project.wetArea.includes('shower')&&!project.shower.size)w.push('Shower size is missing.');if(project.shower.size==='Custom'&&project.shower.base!=='Custom tile pan')w.push('Custom shower size should use a custom tile pan.');if(project.toilet.type.includes('Bidet')&&!project.electrical.includes('Bidet outlet'))w.push('Bidet selected without a bidet outlet.');if(!project.customer.phone)w.push('Homeowner phone number is missing.');if(project.flooring.type==='Tile'&&!project.flooring.groutColor)w.push('Floor grout color is missing.');if(project.wetArea==='Tile shower'&&!project.tile.groutColor)w.push('Shower grout color is missing.');return w
}
function renderReview(){
  const w=warnings();$('#reviewWarnings').innerHTML=w.map(x=>`<div class="warning">${x}</div>`).join('');
  const t=totals();const block=(title,body)=>body?`<div class="summary-card"><h3>${title}</h3><div>${body}</div></div>`:'';
  $('#reviewSummary').innerHTML=block('Customer',[project.customer.name,project.customer.phone,project.customer.email,project.customer.address].filter(Boolean).join(' · '))+block('Scope',`${project.scope.type||''} · ${project.scope.roomLength||'?'} × ${project.scope.roomWidth||'?'} ft`)+block('Wet Area',[project.wetArea,project.shower.size,project.shower.base,project.shower.drain,project.shower.waterproofing].filter(Boolean).join(' · '))+block('Tile',[project.tile.wallSize,project.tile.pattern,project.tile.groutColor].filter(Boolean).join(' · '))+block('Flooring',[project.flooring.type,project.flooring.selection,project.flooring.subfloor].filter(Boolean).join(' · '))+block('Suggested Price',money(t.sell));
}

function proposalNumber(){return `LS-${(project.meta.estimateDate||today()).replaceAll('-','')}-${project.id.slice(-4).toUpperCase()}`}
function scopeText(){
  const lines=[];const add=(x,c=true)=>{if(c)lines.push('• '+x)};
  add(`${project.scope.type||'Bathroom'} renovation at ${project.customer.address||'the project address'}.`);
  add(`Demolition: ${project.demo.join(', ')}.`,project.demo.length);add(`Framing: ${project.framing.join(', ')}.`,project.framing.length);add(`Plumbing: ${[...project.plumbing.supply,...project.plumbing.drain].join(', ')}.`,project.plumbing.supply.length+project.plumbing.drain.length);add(`Electrical: ${project.electrical.join(', ')}.`,project.electrical.length);add(`Ventilation: ${project.hvac.join(', ')}.`,project.hvac.length);
  add(`Install ${project.wetArea}.`,!!project.wetArea);add(`Shower: ${[project.shower.size,project.shower.base,project.shower.drain&&project.shower.drain+' drain',project.shower.waterproofing].filter(Boolean).join(', ')}.`,!!project.shower.size);add(`Tile: ${[project.tile.wallSize,project.tile.pattern,project.tile.wallSelection,project.tile.groutColor&&'grout '+project.tile.groutColor].filter(Boolean).join(', ')}.`,!!project.tile.wallSize);add(`Flooring: ${[project.flooring.type,project.flooring.selection,project.flooring.color].filter(Boolean).join(', ')}.`,!!project.flooring.type);add(`Toilet: ${project.toilet.type}.`,!!project.toilet.type);add(`Accessories: ${project.accessories.items.join(', ')}.`,project.accessories.items.length);add('Final cleanup and closeout.');return lines.join('\n')
}
function renderProposal(){
  const t=totals();
  $('#proposalNumber').textContent=`Proposal ${proposalNumber()}`;$('#proposalDate').textContent=`Date ${project.meta.estimateDate}`;$('#proposalClient').innerHTML=[project.customer.name,project.customer.address,project.customer.phone,project.customer.email].filter(Boolean).join('<br>');
  $('#proposalTotal').textContent=money(t.sell);
  const defs={overview:`LedgeStone Solutions proposes to furnish the labor, project management, and contractor-supplied materials required to complete the bathroom renovation at ${project.customer.address||'the project address'}.`,scope:scopeText(),customerSupplied:project.proposal.customerSupplied||'',exclusions:'This proposal excludes concealed structural damage, rot, mold remediation, hazardous-material abatement, major code upgrades not visible during the estimate, and work outside the listed scope. Changes requested after acceptance will be documented and priced separately.',payments:`25% deposit upon acceptance: ${money(t.sell*.25)}\n50% progress payment after rough work and waterproofing: ${money(t.sell*.5)}\n25% final payment at substantial completion: ${money(t.sell*.25)}`,terms:'This proposal is valid for 30 days. Project scheduling is subject to material availability, permit timing, and receipt of the required deposit.'};
  $$('[data-proposal]').forEach(el=>{const k=el.dataset.proposal;el.value=project.proposal[k]||defs[k];el.oninput=()=>{project.proposal[k]=el.value;autosave()}});
}

function renderPhotos(){
  ['site','concept','product'].forEach(kind=>{
    const target=$(`#${kind}Photos`);target.innerHTML=project.photos[kind].map((p,i)=>`<div class="photo-card"><img src="${p.src}"><input value="${p.caption||''}" placeholder="Caption" data-photo-cap="${kind}:${i}"><button data-photo-del="${kind}:${i}">Delete</button></div>`).join('');
  });
  $$('[data-photo-cap]').forEach(el=>el.oninput=()=>{const [k,i]=el.dataset.photoCap.split(':');project.photos[k][+i].caption=el.value;autosave()});
  $$('[data-photo-del]').forEach(el=>el.onclick=()=>{const [k,i]=el.dataset.photoDel.split(':');project.photos[k].splice(+i,1);renderPhotos();autosave()});
}
async function addPhotos(kind,files){for(const f of files){const src=await new Promise(res=>{const r=new FileReader();r.onload=()=>res(r.result);r.readAsDataURL(f)});project.photos[kind].push({src,caption:''})}renderPhotos();autosave()}

function renderSaved(){
  const all=JSON.parse(localStorage.getItem('lsRealProjects')||'[]');$('#savedList').innerHTML=all.length?all.map(p=>`<button data-open="${p.id}"><strong>${p.meta.projectName||p.customer.address||'Unnamed estimate'}</strong><div class="muted">${p.customer.name||''} · ${new Date(p.meta.updatedAt).toLocaleDateString()}</div></button>`).join(''):'<div class="panel">No saved estimates yet.</div>';
  $$('[data-open]').forEach(b=>b.onclick=()=>{const p=all.find(x=>x.id===b.dataset.open);if(p){project=p;localStorage.setItem('lsRealRecent',p.id);renderAll();nav('dashboard')}})
}
function saveProject(){
  project.meta.updatedAt=new Date().toISOString();let all=JSON.parse(localStorage.getItem('lsRealProjects')||'[]');const i=all.findIndex(x=>x.id===project.id);if(i>=0)all[i]=clone(project);else all.unshift(clone(project));localStorage.setItem('lsRealProjects',JSON.stringify(all));localStorage.setItem('lsRealRecent',project.id);alert('Estimate saved.');
}
function autosave(){project.meta.updatedAt=new Date().toISOString();localStorage.setItem('lsRealDraft',JSON.stringify(project))}
function newProject(){project=blankProject();renderAll();nav('project')}
function openRecent(){const id=localStorage.getItem('lsRealRecent'),all=JSON.parse(localStorage.getItem('lsRealProjects')||'[]'),p=all.find(x=>x.id===id);if(p){project=p;renderAll();nav('dashboard')}else nav('saved')}

function renderPriceBook(){
  $('#priceBookDate').textContent=priceBookUpdated;$('#priceBookTable').innerHTML=priceBook.map((x,i)=>`<tr><td><input class="table-input" value="${x.category}" data-pb="${i}:category"></td><td><input class="table-input" value="${x.key}" data-pb="${i}:key"></td><td><input class="table-input" value="${x.item}" data-pb="${i}:item"></td><td><input class="table-input" value="${x.unit}" data-pb="${i}:unit"></td><td><input class="table-input" type="number" step=".01" value="${x.cost}" data-pb="${i}:cost"></td><td><input class="table-input" value="${x.notes||''}" data-pb="${i}:notes"></td><td><button data-pb-del="${i}">Delete</button></td></tr>`).join('');
  $$('[data-pb]').forEach(el=>el.oninput=()=>{const [i,k]=el.dataset.pb.split(':');priceBook[+i][k]=k==='cost'?Number(el.value)||0:el.value});
  $$('[data-pb-del]').forEach(b=>b.onclick=()=>{priceBook.splice(+b.dataset.pbDel,1);renderPriceBook()});
}
function savePriceBook(){priceBookUpdated=today();localStorage.setItem('lsRealPriceBook',JSON.stringify(priceBook));localStorage.setItem('lsRealPriceBookDate',priceBookUpdated);renderPriceBook();alert('Price book saved.')}
function exportBlob(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function exportMaterials(){const rows=[['Category','Item','Qty','Unit','Unit Cost','Extended'],...materials().map(m=>[m.category,m.item,m.qty,m.unit,m.unitCost,(m.qty*m.unitCost).toFixed(2)])];const csv=rows.map(r=>r.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\r\n');exportBlob(new Blob([csv],{type:'text/csv'}),'LedgeStone_Materials.csv')}
function exportPriceBook(){exportBlob(new Blob([JSON.stringify({updated:priceBookUpdated,items:priceBook},null,2)],{type:'application/json'}),'LedgeStone_Price_Book.json')}
function exportProject(){
  const safe=(project.meta.projectName||project.customer.address||'Bathroom_Estimate').replace(/[^a-z0-9]+/gi,'_');
  exportBlob(new Blob([JSON.stringify({app:'LedgeStone Estimator',version:'0.6',project},null,2)],{type:'application/json'}),`${safe}_Project_Backup.json`);
}
function importProjectObject(obj){
  const candidate=obj?.project||obj;
  if(!candidate?.id || !candidate?.meta || !candidate?.customer) throw new Error('Invalid project backup');
  project=candidate;
  localStorage.setItem('lsRealDraft',JSON.stringify(project));
  renderAll();nav('dashboard');
}

function bindNav(){$$('[data-nav]').forEach(b=>b.onclick=()=>nav(b.dataset.nav))}
function bindActions(){
  $$('[data-action]').forEach(b=>b.onclick=()=>{
    const a=b.dataset.action;
    if(a==='next')next();else if(a==='prev')prev();else if(a==='new-project')newProject();else if(a==='saved')nav('saved');else if(a==='recent')openRecent();else if(a==='add-niche'){project.shower.niches.push({size:'12x12'});renderRepeaters();autosave()}
    else if(a==='add-shelf'){project.shower.shelves.push({type:'Corner shelf'});renderRepeaters();autosave()}else if(a==='regenerate-materials'){project.materials.overrides={};renderMaterials();autosave()}
    else if(a==='export-materials')exportMaterials();else if(a==='save-project')saveProject();else if(a==='refresh-proposal')renderProposal();else if(a==='print')window.print();else if(a==='save-pricebook')savePriceBook()
    else if(a==='add-pricebook'){priceBook.push({category:'Materials',key:'new_'+Date.now(),item:'New item',unit:'each',cost:0,notes:''});renderPriceBook()}
    else if(a==='export-pricebook')exportPriceBook();else if(a==='export-project')exportProject();else if(a==='reset-pricebook'){if(confirm('Reset the price book to defaults?')){priceBook=clone(FALLBACK_PRICE_BOOK);priceBookUpdated=today();savePriceBook()}}
  })
}
function renderAll(){renderStaticChoices();renderRepeaters();renderPhotos();updateMetrics();applyRules();bindAll();bindNav();bindActions()}

$('#sitePhotoInput').onchange=e=>addPhotos('site',[...e.target.files]);$('#conceptPhotoInput').onchange=e=>addPhotos('concept',[...e.target.files]);$('#productPhotoInput').onchange=e=>addPhotos('product',[...e.target.files]);
$('#priceBookImport').onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text());priceBook=d.items||d;priceBookUpdated=d.updated||today();savePriceBook()}catch{alert('Could not import that file.')}e.target.value=''};
$('#projectImport').onchange=async e=>{try{importProjectObject(JSON.parse(await e.target.files[0].text()))}catch{alert('Could not import that project backup.')}e.target.value=''};

const draft=localStorage.getItem('lsRealDraft');if(draft)project=JSON.parse(draft);
loadPriceBook();renderAll();nav('main');
if('serviceWorker' in navigator)navigator.serviceWorker.register('service-worker.js');
