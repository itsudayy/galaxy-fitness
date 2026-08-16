export const FEATURE_LABELS = {
  personal_trainer: "Personal Trainer",
  nutrition_guidance: "Nutrition Guidance",
  custom_workout_plan: "Custom Workout Plans",
  daily_sessions: "Daily Sessions",
  food_and_drinks: "Food & Drinks",
  progress_tracking: "Progress Tracking",
  weekly_check_ins: "Weekly Check-Ins",
  extra_facilities: "Extra Facilities",
  priority_classes: "Priority Classes",
  personal_care: "Personal Care",
};

export function featureLabel(key) {
  return FEATURE_LABELS[key] || key;
}
