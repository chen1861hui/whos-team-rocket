import test from 'node:test';
import assert from 'node:assert/strict';
import { buildRulebook, buildWeatherGuide } from '../public/rulebook.js';
import { LAKE_RAGE, RADIO_TOWER, SILPH_CONTROL, VIRIDIAN_GYM } from '../public/match-mode.js';
import { HOENN_PACK, MIXED_PACK, TOUR_PACK, fieldWeathers, hoennEvents, printedWeatherLabels } from '../public/expansion-content.js';

const section=(book,id)=>book.sections.find(stage=>stage.id===id);
test('Rulebook shows the selected mode and its specific partners, settings and victory routes',()=>{
  const original=buildRulebook();
  assert.equal(original.mode,'identity');
  assert.deepEqual(original.sections.map(stage=>stage.id),['setup','partners','turn','response','victory']);
  assert.equal(section(original,'victory').steps.length,3);
  assert.equal(buildRulebook({}, {practiceDuel:true}).mode,'practice-duel');
  assert.equal(section(original,'radio'),undefined);
  const teams=buildRulebook({matchMode:'teams',contentPack:TOUR_PACK});
  assert.match(section(teams,'setup').copy.zh,/按座位/);
  assert.equal(section(teams,'victory').steps,undefined);
  assert.equal(section(teams,'follow-me'),undefined);
  const radio=buildRulebook({matchMode:'teams',teamScenario:RADIO_TOWER,teamAssignment:'random'});
  assert.match(section(radio,'setup').copy.zh,/随机组/);
  assert.match(section(radio,'victory').copy.en,/4 intelligence points/);
  assert.match(section(radio,'radio').copy.en,/different printed weather/);
});

test('Each objective scenario explains its own turn step and win condition',()=>{
  const scenarios=[
    {teamScenario:RADIO_TOWER,id:'radio',win:/4 intelligence points/},
    {teamScenario:LAKE_RAGE,id:'lake',win:/both phases/},
    {teamScenario:SILPH_CONTROL,id:'silph',win:/one full turn rotation/},
  ];
  for (const {teamScenario,id,win} of scenarios){
    const book=buildRulebook({matchMode:'teams',teamScenario,contentPack:MIXED_PACK});
    assert.equal(book.mode,teamScenario);
    assert.deepEqual(book.sections.map(stage=>stage.id),['setup','partners','turn',id,'response','victory']);
    assert.match(section(book,'victory').copy.en,win);
  }
});

test('Weather details stay in their own guide and retain the correct printed costs',()=>{
  for (const contentPack of ['base',TOUR_PACK,HOENN_PACK,MIXED_PACK]) {
    const book=buildRulebook({contentPack,weatherLab:true});
    assert.deepEqual(book.sections.map(stage=>stage.id),['setup','partners','turn','response','victory']);
    const hasHoenn=[HOENN_PACK,MIXED_PACK].includes(contentPack);
    const guide=buildWeatherGuide({contentPack,weatherLab:true});
    assert.match(guide[0].copy.zh,/烈日、晴朗、暴雨、雷雨/);
    assert.deepEqual(guide.map(stage=>stage.id),hasHoenn?['printed-weather','field-weather','weather']:['printed-weather']);
    assert.equal(Boolean(section(book,'turn').copy),hasHoenn);
  }
  const field=buildWeatherGuide({contentPack:HOENN_PACK}).find(stage=>stage.id==='field-weather');
  for (const [kind,weather] of Object.entries(fieldWeathers)) {
    const rule=field.steps.find(([title])=>title.zh===weather.name.zh)[1];
    const {description}=hoennEvents['hoenn-'+kind];
    for (const language of ['zh','en']) {
      const costs=weather.icons.map(icon=>printedWeatherLabels[icon][language]);
      assert.ok(costs.every(cost=>rule[language].includes(cost)&&description[language].includes(cost)));
      assert.ok(rule[language].includes(weather.ballType[language]));
    }
  }
  assert.match(field.steps.find(([title])=>title.zh==='沙暴')[1].zh,/岩石、地面或钢/);
});

test('Rulebook reflects compatible overlays and shows Gym Guard only when selected',()=>{
  const options={identityScenario:VIRIDIAN_GYM,contentPack:MIXED_PACK,weatherLab:true};
  const base=buildRulebook(options);
  assert.equal(base.mode,VIRIDIAN_GYM);
  assert.match(section(base,'setup').copy.zh,/第 3 轮/);
  assert.equal(section(base,'viridian').steps.length,1);
  assert.match(section(base,'turn').copy.zh,/点击高亮牌堆/);
  const guarded=buildRulebook({...options,gymGuard:true});
  assert.equal(section(guarded,'viridian').steps.at(-1)[0].zh,'道馆护卫');
  assert.equal(section(guarded,'response').copy.en.includes('rescue'),true);
  const paired=buildRulebook({...options,rocketPartners:true});
  assert.equal(section(paired,'viridian').steps.at(-1)[0].en,'Jessie and James');
  assert.match(section(paired,'victory').steps.at(-1)[1].en,/Both partners win/);
  assert.match(section(base,'victory').steps.at(-1)[1].en,/sole survivor/);
  assert.equal(section(buildRulebook({gymGuard:true,contentPack:HOENN_PACK}),'viridian'),undefined);
  assert.equal(section(buildRulebook({weatherLab:true}),'turn').copy,undefined);
});


test('Rulebook describes the selected Infiltrator choice, combined capacity and independent victory',()=>{
  const book=buildRulebook({identityScenario:VIRIDIAN_GYM,rocketInfiltration:true,rocketPartners:true});
  assert.match(section(book,'setup').copy.en,/Start with 6/);
  assert.match(section(book,'viridian').steps.at(-1)[1].en,/round 2/);
  assert.match(section(book,'viridian').steps.at(-1)[1].en,/Resolve any forecast first/);
  assert.match(section(book,'victory').steps[1][1].en,/sole survivor/);
  assert.equal(section(buildRulebook({identityScenario:VIRIDIAN_GYM}),'viridian').steps.length,1);
});
