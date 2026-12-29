// Skill focus labels describe what a lesson practises; they are not proficiency scores.
export const SKILL_LABELS = Object.freeze({
  pronunciation: { fa: 'تلفظ', en: 'Pronunciation' },
  listening: { fa: 'شنیدن', en: 'Listening' },
  reading: { fa: 'خواندن', en: 'Reading' },
  writing: { fa: 'نوشتن', en: 'Writing' },
  vocabulary: { fa: 'واژگان', en: 'Vocabulary' },
  grammar: { fa: 'ساختار زبان', en: 'Grammar' },
  speaking: { fa: 'مکالمه', en: 'Speaking' },
});

const LESSON_SKILLS = Object.freeze({
  'pre-a1-alphabet-sounds': ['pronunciation', 'listening', 'reading', 'vocabulary'],
  'pre-a1-letter-sounds': ['pronunciation', 'listening', 'reading', 'writing', 'vocabulary'],
  'pre-a1-greetings': ['listening', 'speaking', 'vocabulary', 'pronunciation'],
  'pre-a1-introductions': ['speaking', 'listening', 'writing', 'vocabulary'],
  'pre-a1-pronouns-to-be': ['grammar', 'reading', 'writing', 'speaking'],
  'a1-sentence-basics': ['grammar', 'reading', 'writing', 'vocabulary'],
  'a1-present-simple': ['grammar', 'listening', 'speaking', 'writing'],
  'a1-negatives-questions': ['grammar', 'listening', 'speaking', 'writing'],
  'a1-objects-and-things': ['vocabulary', 'reading', 'listening', 'speaking'],
  'a1-family-and-possessives': ['vocabulary', 'grammar', 'reading', 'writing'],
  'a1-home-and-places': ['vocabulary', 'reading', 'speaking', 'writing'],
});

export function getLessonSkillFocus(lessonId) {
  return (LESSON_SKILLS[lessonId] || []).map((key) => ({ key, ...SKILL_LABELS[key] }));
}

export function getMappedLessonIds() {
  return Object.keys(LESSON_SKILLS);
}
