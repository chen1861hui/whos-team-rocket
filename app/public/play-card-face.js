import { tourTools, hoennTools, tourItems, tourEvents, hoennItems, hoennEvents, hoennDelayedEvents, coordinatedCommand, emergencyRetreat } from './expansion-content.js';

const commands = {
  command: ['rusted-sword', 'Use a command move.', '发动需要指挥的招式。'],
  dodge: ['rusted-shield', 'Dodge when asked to respond.', '需要响应时打出，闪避攻击。'],
};

for (const [card,art] of [[coordinatedCommand,'coordinated-command'],[emergencyRetreat,'emergency-retreat']]) {
  commands[card.variant] = [art,card.description.en,card.description.zh];
}
const detailedRules = {
  command: [
    'During Play, use this card to pay for one of your active Pokémon’s command moves. That move supplies the targets, damage and effects. You can also play this card when an effect specifically asks you to respond with Take this!',
    '出牌阶段可用这张牌发动自己出战的一项指挥招式。目标、伤害和效果按所选招式结算。其他效果要求用「接招吧！」响应时，也可打出此牌。',
  ],
  dodge: [
    'Play when an attack or effect asks you for Dodge! It usually cancels the current settlement against your Pokémon. Some effects require two Dodges or reduce damage instead. Follow the response prompt.',
    '在招式或事件要求你打出「快躲开！」时响应。通常抵消当前对自己宝可梦的一次结算。部分效果需要两次躲闪，或将闪避改为减伤，以响应窗口提示为准。',
  ],
  'articuno-protection': [
    'Play in the protection window to cancel one event’s effect on the current target or clear a status just applied to that target. For Berry Harvest, another Articuno’s Protection may counter the previous one before the target’s effect resolves.',
    '在「急冻鸟的庇护」响应窗口打出，抵消事件对当前一个目标的效果，或解除该目标刚获得的特殊状态。树果大丰收结算时，可以用另一张庇护反制上一张。',
  ],
};
const toolUsage = [
  'During Play, choose one effect. Using it spends the entire card.',
  '出牌阶段从两项效果中选一项，使用会消耗整张牌。',
];
const eventUsage = [
  'Play this card during your Play phase.',
  '在自己的出牌阶段使用此牌。',
];
const itemUsage = [
  'During Play, equip this to your active or reserve partner. Replace any previous item. Its effect applies while the holder is active.',
  '出牌阶段给自己的出战或后备携带。原持有物进入弃牌堆，携带者在出战时才会生效。',
];
const tools = {
  'potion-full-heal': [['potion', 'full-heal'], 'Heal 2 HP or cure status.', '回复 2 点体力，或解除特殊状态。'],
  'potion-revive': [['potion', 'revive'], 'Heal 2 HP or revive at 2 HP.', '回复 2 点体力，或以 2 点体力复活。'],
  'rare-candy-nugget': [['rare-candy', 'nugget'], 'Raise a level or let a trainer draw 2.', '升 1 级，或令一名训练家摸 2 张牌。'],
  'defense-speed': [['x-defense', 'x-speed'], 'Give an active Pokémon Defense or Speed.', '给一只出战宝可梦防御或速度强化。'],
  'power-speed': [['x-attack', 'x-speed'], 'Give an active Pokémon Power or Speed.', '给一只出战宝可梦力量或速度强化。'],
};

const events = {
  'mewtwo-threat': ['mewtwo', 'Each other active takes 2 damage unless its trainer Dodges.', '其他出战宝可梦受到 2 点伤害，除非训练家打出快躲开。'],
  'mew-blessing': ['mew', 'Heal 2 HP or gain a level. At full HP, only level up. At Lv. 3, only heal if injured.', '回复 2 点体力或升 1 级。满体力只能升级；Lv.3 仅在受伤时回复。'],
  'rival-challenge': ['rival.svg', 'Trade commands with a rival. First to pass takes 2 base damage.', '与对手轮流打出「接招吧！」，先放弃的一方受到2点基础伤害。'],
  'berry-harvest': ['oran-berry', 'Each trainer takes one card from a shared reveal.', '每名训练家从公开的牌中选取 1 张。'],
  'farfetchd-prank': ['farfetchd', 'Discard a hand card, held item or boost marker.', '弃置一张对手手牌、一件持有物或一枚强化。'],
  'moltres-trial': ['moltres', 'Each other active takes 2 damage unless its trainer plays a command.', '其他出战宝可梦受到 2 点伤害，除非训练家打出接招吧。'],
  'zapdos-punishment': ['zapdos', 'Judge for each active. Thunderstorm deals its level in damage.', '各自判定，雷雨时受到等同自身等级的伤害。'],
  'articuno-protection': ['articuno', 'React to cancel an event on one target or cure a new status.', '响应时抵消事件对一个目标的效果，或解除新状态。'],
  'jigglypuff-performance': ['jigglypuff', 'Judge. The target sleeps unless it’s a thunderstorm.', '目标判定，若不是雷雨则陷入睡眠。'],
  'mr-mime-trick': ['mr-mime', 'Take a hand card or held item from a target in range.', '从范围内的目标取得一张手牌或一件持有物。'],
};

const items = {
  'rocky-helmet': ['rocky-helmet', 'After taking damage, deal 1 back to the source.', '受到伤害后，回敬伤害来源 1 点伤害。'],
  leftovers: ['leftovers', 'The holder heals 1 HP at your turn end.', '你的回合结束时，携带者回复 1 点体力。'],
  'poison-barb': ['poison-barb', 'After taking damage, poison the source.', '受到伤害后，令伤害来源中毒。'],
  'bright-powder': ['bright-powder', 'When asked to Dodge, judge. Sunny weather counts as Dodge.', '需要快躲开时可判定，晴天视为快躲开。'],
  'kings-rock': ['kings-rock', 'Damaging moves make the target flinch.', '招式造成伤害后，令目标畏缩。'],
  'flame-orb': ['flame-orb', 'After dealing damage, judge. Sunny weather burns the target.', '造成伤害后判定，晴天令目标灼伤。'],
  'life-orb': ['life-orb', 'Add 1 damage at the cost of 1 HP after settlement.', '可令伤害加 1，结算后自身失去 1 点体力。'],
  'blunder-policy': ['blunder-policy', 'Discard 2 cards to resolve a dodged move.', '可弃 2 张手牌，使被快躲开抵消的招式生效。'],
  'muscle-band': ['muscle-band', 'Use 2 hand cards as one command.', '可将 2 张手牌当 1 张接招吧使用。'],
  'light-ball': ['light-ball', 'Discard the item during Play to paralyze a Pokémon.', '出牌时可弃置此物，使一只宝可梦麻痹。'],
  'quick-claw': ['quick-claw', 'Ignore distance. Use sunny commands at opponents’ turn start.', '无视距离，对手回合开始时可使用晴天接招吧。'],
};

for (const tool of [...tourTools, ...hoennTools]) {
  const icons = { 'tour-medicine-power':['super-potion','x-attack'], 'tour-gear-dex':['town-map','poke-radar'],
    'tour-switch-incense':['escape-rope','odd-incense'], 'tour-recycle-berry':['ether','cheri-berry'],
    'hoenn-berry-umbrella':['lum-berry','utility-umbrella'] };
  tools[tool.toolType] = [icons[tool.toolType], tool.choices.map(choice=>choice.description.en).join(' / '), tool.choices.map(choice=>choice.description.zh).join(' / ')];
}
for (const item of [...tourItems, ...hoennItems]) {
  const icon = {'tour-protect':'tm-normal','tour-scarf':'choice-scarf','tour-eject':'eject-button','tour-red-card':'red-card','heat-rock':'heat-rock','damp-rock':'damp-rock','icy-rock':'icy-rock','smooth-rock':'smooth-rock','light-clay':'light-clay','power-herb':'power-herb'}[item.itemType];
  items[item.itemType] = [icon,item.description.en,item.description.zh];
}
for (const [id,event] of Object.entries({...tourEvents,...hoennEvents})) {
  const icon = {'tour-supply':'nugget','tour-search':'rival.svg','tour-clinic':'potion','tour-gift':'rare-candy','hoenn-sun':'sunny-day','hoenn-rain':'rain-dance','hoenn-hail':'hail','hoenn-sand':'sandstorm','hoenn-raikou':'raikou-thunder','hoenn-roadblock':'snorlax-roadblock','hoenn-future-sight':'future-sight','hoenn-air-lock':'air-lock'}[id];
  events[id] = [icon,event.description.en,event.description.zh];
}
const artFiles = art => [art].flat().map(name => name.endsWith('.svg') ? name : `${name}.png`);

export const playCardArtFiles = [...new Set([commands, tools, events, items]
  .flatMap(group => Object.values(group).flatMap(([art]) => artFiles(art))))];

const categoryNames = {
  command: ['Command', '指挥'],
  dodge: ['Response', '响应'],
  tool: ['Tool · choose one', '道具 · 二选一'],
  event: ['Event', '事件'],
  'held-item': ['Held item', '持有物'],
};

export function playCardFace(card, language) {
  const responseEvent = card.eventType==='articuno-protection'||hoennEvents[card.eventType]?.response;
  const labels = hoennDelayedEvents[card.eventType] ? ['Delayed event', '延时事件']
    : responseEvent ? ['Response event', '响应事件'] : categoryNames[card.kind];
  const face = card.kind === 'tool' ? tools[card.toolType]
    : card.kind === 'event' ? events[card.eventType]
    : card.kind === 'held-item' ? items[card.itemType]
    : commands[card.variant] || commands[card.kind];
  if (!face) return {art:[], category:labels?.[language === 'zh' ? 1 : 0]};
  const [art, english, chinese] = face;
  const index = language==='zh' ? 1 : 0;
  const brief = index ? chinese : english;
  const detail = detailedRules[card.variant ?? card.eventType ?? card.kind]?.[index] ?? brief;
  const usage = (card.kind==='tool' ? toolUsage : card.kind==='held-item' ? itemUsage
    : card.kind==='event'&&!responseEvent ? eventUsage : null)?.[index];
  return {art:artFiles(art), category:labels[index], brief, detail, usage};
}
