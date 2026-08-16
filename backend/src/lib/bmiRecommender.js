export function computeBmi(heightCm, weightKg) {
  const heightM = heightCm / 100;
  return Math.round((weightKg / (heightM * heightM)) * 10) / 10;
}

export function bmiCategory(bmi) {
  if (bmi < 18.5) return "underweight";
  if (bmi < 25) return "normal";
  if (bmi < 30) return "overweight";
  return "obese";
}

const BMI_SCORE = { underweight: 2, normal: 0, overweight: 1, obese: 2 };
const LEVEL_SCORE = { beginner: 2, intermediate: 1, advanced: 0 };
const GOAL_SCORE = {
  lose_weight: 1,
  build_muscle: 1,
  improve_endurance: 0.5,
  general_fitness: 0,
};
export const MAX_NEED_SCORE = 5; // 2 (bmi) + 2 (level) + 1 (goal)

export function scoreNeed({ bmiCat, fitnessLevel, fitnessGoal }) {
  return (
    (BMI_SCORE[bmiCat] ?? 0) + (LEVEL_SCORE[fitnessLevel] ?? 0) + (GOAL_SCORE[fitnessGoal] ?? 0)
  );
}

// Packages aren't hardcoded — admin can add/edit/delete them — so we rank
// whatever is in the catalog by support level (feature count) and place the
// user's need score proportionally along that ranked list.
export function recommendPackage(packages, assessment) {
  if (!packages || packages.length === 0) return { package: null, score: 0 };

  const sorted = [...packages].sort(
    (a, b) => a.features.length - b.features.length || a.price - b.price
  );
  const score = scoreNeed(assessment);
  const idx = Math.min(
    sorted.length - 1,
    Math.round((score / MAX_NEED_SCORE) * (sorted.length - 1))
  );
  return { package: sorted[idx], score };
}

const BMI_REASON = {
  underweight: "your BMI suggests structured nutrition support could help you build healthy mass",
  normal: "your BMI is in a healthy range, so we've weighted your goal and experience level more heavily",
  overweight: "your BMI suggests added coaching and nutrition guidance could help you the most",
  obese: "your BMI suggests a fuller support package with nutrition and hands-on coaching would help most",
};

const LEVEL_REASON = {
  beginner: "as someone just starting out, more hands-on coaching tends to build lasting habits",
  intermediate: "with some experience already, targeted guidance can help you push further",
  advanced: "with your experience level, we've kept the focus on what adds the most value for you",
};

const GOAL_REASON = {
  lose_weight: "and since your goal is weight loss, nutrition guidance is especially valuable",
  build_muscle: "and since your goal is building muscle, personal coaching and custom plans help most",
  improve_endurance: "and since your goal is endurance, consistent structured sessions matter most",
  general_fitness: "and for general fitness, this gives you a well-rounded starting point",
};

export function buildReason({ bmiCat, fitnessLevel, fitnessGoal, recommended }) {
  if (!recommended) {
    return "We don't have any packages to recommend yet — check back soon, or browse our membership plans directly.";
  }
  return `Based on your assessment, ${BMI_REASON[bmiCat]}. Also, ${LEVEL_REASON[fitnessLevel]}, ${GOAL_REASON[fitnessGoal]}. We'd suggest the "${recommended.name}" package — but you're welcome to browse and choose whatever fits you best.`;
}
