// 四个项目页的文字（配图在 lib/stills.ts）。项目名、介绍、价格都来自 App；这里只放网页自己的说明。
// App 以后加了新项目，没配到的用 fallback。
export type ServiceCopy = {
  /** 「今天身体需要什么」四选一里的说法 */
  label: string
  tagline: string
  feel: string
  goodFor: string[]
  prepare: string[]
}

const COMMON_PREPARE = ['A space to lie down — a bed is fine.', 'Tell your lobby or front desk if they ask about visitors.', 'Paying cash? Have the exact amount ready; the app shows it before you confirm. Paid online? Nothing to prepare.']

export const SERVICE_COPY: Record<string, ServiceCopy> = {
  'swedish-massage': {
    label: 'Relax',
    tagline: 'Gentle, flowing strokes at light to medium pressure, so your whole body slowly unwinds.',
    feel: 'The classic full body massage. Your therapist works the whole body with slow, even strokes, easing you down rather than digging in.',
    goodFor: ['Unwinding after a long week', 'Your first massage at home', 'Trouble switching off before sleep', 'General tension, nothing specific'],
    prepare: COMMON_PREPARE,
  },
  'deep-tissue-massage': {
    label: 'Loosen tight muscles',
    tagline: 'Slow, firm pressure into the tight spots.',
    feel: 'A full body massage with firmer hands. Your therapist spends more time on the areas that are knotted — usually shoulders, neck and lower back — and works deeper into them. Tell them how much pressure you want; it should feel strong, not painful.',
    goodFor: ['Stiff shoulders and neck from desk work', 'A sore back after long drives or flights', 'Muscles that stay tight after workouts', 'When Swedish feels too light'],
    prepare: COMMON_PREPARE,
  },
  'thai-dry-massage': {
    label: 'Stretch, no oil',
    tagline: 'No oil. Pressing and stretching, in loose clothes.',
    feel: 'Done through your clothes, without oil. Your therapist presses along the body and moves you into gentle stretches, so you finish feeling looser and taller.',
    goodFor: ['Feeling stiff all over', 'When you would rather stay dressed', 'No time for a shower afterwards', 'Desk posture and tight hips'],
    prepare: ['Wear loose, comfortable clothes you can stretch in.', ...COMMON_PREPARE],
  },
  // 11-15 老板「App 补齐项目」：照官网补的三个（App 加上后自动出现；名字、介绍、价格读 App）
  'hot-stone-massage': {
    label: 'Warm stones',
    tagline: 'Warm stones and slow strokes ease tight muscles.',
    feel: 'A full body massage with warm, smooth stones. The gentle heat helps tight muscles soften, so it feels deep without heavy pressure.',
    goodFor: ['Tight back and shoulders', 'Feeling chilled from air-con all day', 'A slow, deeply calming evening', 'Deep relief without strong pressure'],
    prepare: COMMON_PREPARE,
  },
  'aromatherapy-massage': {
    label: 'Calm the mind',
    tagline: 'Very gentle strokes with natural essential oils.',
    feel: 'A slow, very gentle full body massage with plant-based essential oils. The light touch and calming scent help you switch off and sleep better.',
    goodFor: ['Stress and a busy mind', 'Trouble falling asleep', 'When you want the gentlest touch', 'Winding down after travel'],
    prepare: COMMON_PREPARE,
  },
  'shiatsu-massage': {
    label: 'Firm pressure, no oil',
    tagline: 'Japanese finger and palm pressure, no oil.',
    feel: 'A traditional Japanese massage done through your clothes. Your therapist presses with fingers and palms along the body, working into stubborn knots without oil.',
    goodFor: ['Stubborn knots in the neck and back', 'When you like strong pressure', 'You would rather skip oil', 'Stiffness from desk work'],
    prepare: ['Wear loose, comfortable clothes.', ...COMMON_PREPARE],
  },
}

export const FALLBACK_COPY: ServiceCopy = {
  label: '',
  tagline: 'Professional massage, at your place.',
  feel: 'Your therapist brings what is needed and works at your pace.',
  goodFor: ['Relaxing at home', 'Easing everyday tension'],
  prepare: COMMON_PREPARE,
}

export const serviceCopy = (id: string) => SERVICE_COPY[id] ?? FALLBACK_COPY
