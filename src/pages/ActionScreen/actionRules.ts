/**
 * Player-facing rules summaries, based on the Daggerheart SRD 1.0.
 * Daggerheart © Critical Role, used under the Darrington Press Community Gaming License.
 */

export type ActionCategory = 'rolls' | 'teamwork' | 'combat' | 'downtime';

export interface RuleBlock {
  heading?: string;
  text?: string;
  items?: string[];
  /** Two-column rows, e.g. outcome → effect */
  table?: [string, string][];
}

export interface ActionRule {
  id: string;
  title: string;
  icon: string;
  summary: string;
  category: ActionCategory;
  blocks: RuleBlock[];
  tip?: string;
}

export const categoryLabels: Record<ActionCategory, string> = {
  rolls: 'Rolls',
  teamwork: 'Teamwork',
  combat: 'Combat',
  downtime: 'Downtime',
};

export const actionRules: ActionRule[] = [
  // ---------------------------------------------------------------- Rolls
  {
    id: 'action-roll',
    title: 'Action Roll',
    icon: '🎲',
    summary: 'Something risky where the outcome matters',
    category: 'rolls',
    blocks: [
      {
        heading: 'How to roll',
        items: [
          'Roll the Duality Dice: 2d12, one Hope die and one Fear die.',
          'Add the trait the GM asks for, plus any bonuses.',
          'Declare Experiences or extra dice before you roll.',
          'Meet or beat the Difficulty to succeed.',
        ],
      },
      {
        heading: 'Outcomes',
        table: [
          ['Dice match', 'Critical success: you succeed with a bonus, gain 1 Hope and clear 1 Stress.'],
          ['Success with Hope', 'You succeed and gain 1 Hope.'],
          ['Success with Fear', 'You succeed with a cost or complication. The GM gains 1 Fear.'],
          ['Failure with Hope', 'Minor consequence. You gain 1 Hope, and the spotlight swings to the GM.'],
          ['Failure with Fear', 'Major consequence. The GM gains 1 Fear and takes the spotlight.'],
        ],
      },
    ],
    tip: 'Use the dice roller: it shows "with Hope", "with Fear" or a critical for you.',
  },
  {
    id: 'hope-experiences',
    title: 'Spending Hope',
    icon: '🕯️',
    summary: 'Experiences, helping and class features',
    category: 'rolls',
    blocks: [
      {
        text: 'You start with 2 Hope, can hold up to 6, and keep it between sessions.',
      },
      {
        heading: 'Ways to spend it',
        table: [
          ['1 Hope', 'Use an Experience: add its modifier to a roll. You can use several, 1 Hope each.'],
          ['1 Hope', 'Help an Ally: roll an advantage die (d6) for their roll.'],
          ['3 Hope', 'Start a Tag Team roll (once per session).'],
          ['Usually 3', 'Activate your class Hope feature.'],
        ],
      },
    ],
  },
  {
    id: 'advantage',
    title: 'Advantage & Disadvantage',
    icon: '⚖️',
    summary: 'Add or subtract a d6',
    category: 'rolls',
    blocks: [
      {
        items: [
          'Advantage: roll a d6 and add it to your total.',
          'Disadvantage: roll a d6 and subtract it.',
          'An advantage die and a disadvantage die cancel each other out.',
          'If several allies help you, only the highest advantage die counts.',
        ],
      },
    ],
  },
  {
    id: 'reaction-roll',
    title: 'Reaction Roll',
    icon: '🛡️',
    summary: 'Dodge, resist or brace against an effect',
    category: 'rolls',
    blocks: [
      {
        items: [
          'Rolled like an action roll, against the Difficulty the GM sets.',
          'It does not generate Hope or Fear and does not trigger a GM move.',
          'Allies cannot use Help an Ally on it.',
          'On a critical, you ignore the effect completely, but you do not gain Hope or clear Stress.',
        ],
      },
    ],
  },
  {
    id: 'spellcast-roll',
    title: 'Spellcast Roll',
    icon: '✨',
    summary: 'When a spell or feature asks for it',
    category: 'rolls',
    blocks: [
      {
        items: [
          'A trait roll using your subclass Spellcast trait.',
          'Only roll it when a feature tells you to.',
          'If the spell can damage a target, it also counts as an attack roll.',
        ],
      },
    ],
  },

  // ------------------------------------------------------------- Teamwork
  {
    id: 'help-ally',
    title: 'Help an Ally',
    icon: '🫱',
    summary: 'Spend 1 Hope to boost a friend',
    category: 'teamwork',
    blocks: [
      {
        items: [
          'Spend 1 Hope and describe how you help.',
          'Roll a d6 advantage die and give it to the acting player.',
          'Several PCs can help, but only the highest die counts.',
          'Not allowed on reaction rolls.',
        ],
      },
    ],
  },
  {
    id: 'group-action',
    title: 'Group Action',
    icon: '🤝',
    summary: 'The whole party tackles one task',
    category: 'teamwork',
    blocks: [
      {
        items: [
          'Pick a leader, who makes the action roll.',
          'Everyone else makes a reaction roll and describes how they help.',
          'The leader gets +1 for each success and -1 for each failure.',
        ],
      },
    ],
    tip: 'Example: forcing open a heavy door while under attack.',
  },
  {
    id: 'tag-team',
    title: 'Tag Team Roll',
    icon: '⚡',
    summary: '3 Hope, once per session: a combo move',
    category: 'teamwork',
    blocks: [
      {
        items: [
          'Spend 3 Hope and describe a combined move with another PC.',
          'You both make action rolls, then pick one result for both of you.',
          'With Hope: everyone involved gains 1 Hope.',
          'With Fear: the GM gains 1 Fear for each PC involved.',
          'On an attack, you both roll damage and add it together as one hit.',
        ],
      },
    ],
  },

  // --------------------------------------------------------------- Combat
  {
    id: 'attack',
    title: 'Attack & Damage',
    icon: '⚔️',
    summary: 'Hit a target, then roll damage',
    category: 'combat',
    blocks: [
      {
        heading: 'To hit',
        items: [
          "Make an action roll with your weapon's trait.",
          "Beat the target's Difficulty to hit.",
        ],
      },
      {
        heading: 'Damage',
        items: [
          'Roll as many weapon dice as your Proficiency, then add the weapon modifier once.',
          'Example: Proficiency 2 with a d8+1 weapon rolls 2d8+1.',
          'Unarmed attacks deal Proficiency × d4.',
          'Critical: roll damage normally, then add the highest possible result of the dice.',
        ],
      },
    ],
  },
  {
    id: 'taking-damage',
    title: 'Taking Damage',
    icon: '💔',
    summary: 'Compare damage to your thresholds',
    category: 'combat',
    blocks: [
      {
        heading: 'Mark HP',
        table: [
          ['Below Major', 'Mark 1 HP'],
          ['Major or more', 'Mark 2 HP'],
          ['Severe or more', 'Mark 3 HP'],
          ['2× Severe (optional rule)', 'Mark 4 HP'],
        ],
      },
      {
        heading: 'Armor',
        items: [
          'Before marking HP, you can mark 1 Armor Slot to drop the damage one threshold (for example Severe to Major).',
          'Direct damage cannot be reduced by armor.',
          'Your thresholds are your armor thresholds plus your level.',
        ],
      },
      {
        heading: 'Last HP',
        text: 'When you mark your last HP you fall and must choose a death move.',
      },
    ],
  },
  {
    id: 'stress',
    title: 'Stress & Vulnerable',
    icon: '😰',
    summary: 'What happens when Stress fills up',
    category: 'combat',
    blocks: [
      {
        items: [
          'You start with 6 Stress slots, up to 12 as you level.',
          'Mark Stress when a feature or the GM says so.',
          'When you mark your last Stress you are Vulnerable: rolls against you have advantage until you clear at least 1.',
          'If you must mark Stress and can’t, mark 1 HP instead.',
          'You can’t use a move that costs Stress when it is full.',
        ],
      },
    ],
  },
  {
    id: 'move',
    title: 'Movement & Range',
    icon: '🏃',
    summary: 'How far you can go in a turn',
    category: 'combat',
    blocks: [
      {
        items: [
          'As part of an action, you can move anywhere within Close range.',
          'Going farther, or from Far or Very Far into Melee, needs an Agility roll.',
        ],
      },
      {
        heading: 'Ranges',
        table: [
          ['Melee', 'Within arm’s reach, a few feet'],
          ['Very Close', 'About 5–10 ft'],
          ['Close', 'About 10–30 ft'],
          ['Far', 'About 30–100 ft'],
          ['Very Far', 'About 100–300 ft'],
        ],
      },
    ],
  },
  {
    id: 'death-moves',
    title: 'Death Moves',
    icon: '💀',
    summary: 'Your choice when you mark your last HP',
    category: 'combat',
    blocks: [
      {
        table: [
          ['Blaze of Glory', 'Take one last action. It critically succeeds (with GM approval), then your character dies.'],
          ['Avoid Death', 'You fall unconscious and survive. Roll your Hope die: if it is equal to or less than your level, you gain a scar (cross out a Hope slot).'],
          ['Risk It All', 'Roll the Duality Dice. Hope higher: stay up and clear HP or Stress equal to the Hope die. Fear higher: you die. Match: stay up, clear nothing.'],
        ],
      },
    ],
    tip: 'While unconscious you wake when an ally clears 1 of your HP, or after a long rest.',
  },

  // ------------------------------------------------------------- Downtime
  {
    id: 'short-rest',
    title: 'Short Rest',
    icon: '☕',
    summary: 'About an hour: pick two moves',
    category: 'downtime',
    blocks: [
      {
        text: 'Pick two moves (the same one twice is fine). You can also swap domain cards between your loadout and vault for free.',
      },
      {
        table: [
          ['Tend to Wounds', 'Clear 1d4 + Tier HP for you or an ally'],
          ['Clear Stress', 'Clear 1d4 + Tier Stress'],
          ['Repair Armor', 'Clear 1d4 + Tier Armor Slots'],
          ['Prepare', 'Gain 1 Hope, or 2 each if you prepare with party members'],
        ],
      },
      {
        items: [
          'The GM gains 1d4 Fear.',
          'After three short rests in a row, the next one must be a long rest.',
          'If you are interrupted, you get no benefit.',
        ],
      },
    ],
  },
  {
    id: 'long-rest',
    title: 'Long Rest',
    icon: '🌙',
    summary: 'Several hours: pick two moves',
    category: 'downtime',
    blocks: [
      {
        text: 'Pick two moves (the same one twice is fine). You can also swap domain cards for free.',
      },
      {
        table: [
          ['Tend to All Wounds', 'Clear all HP for you or an ally'],
          ['Clear All Stress', 'Clear all Stress'],
          ['Repair All Armor', 'Clear all Armor Slots'],
          ['Prepare', 'Gain 1 Hope, or 2 each if you prepare with party members'],
          ['Work on a Project', 'Advance a long-term project (with GM approval)'],
        ],
      },
      {
        items: [
          'The GM gains 1d4 + number of PCs in Fear.',
          'If you are interrupted, you only get short rest benefits.',
        ],
      },
    ],
  },
];
