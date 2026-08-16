import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../lib/db.js";
import MembershipPlan from "../models/MembershipPlan.js";
import Package from "../models/Package.js";
import Trainer from "../models/Trainer.js";
import Class from "../models/Class.js";
import Product from "../models/Product.js";
import Course from "../models/Course.js";

function unsplash(id, w = 1200, q = 80) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

const PLANS = [
  {
    name: "Equipment Access",
    tagline: "Gym floor only",
    durationMonths: 1,
    price: 29,
    includesClasses: false,
    order: 1,
  },
  {
    name: "Monthly",
    tagline: "Access + classes",
    durationMonths: 1,
    price: 59,
    includesClasses: true,
    order: 2,
  },
  {
    name: "6-Month",
    tagline: "Best for consistency",
    durationMonths: 6,
    price: 294,
    includesClasses: true,
    featured: true,
    order: 3,
  },
  {
    name: "Yearly",
    tagline: "Full commitment savings",
    durationMonths: 12,
    price: 468,
    includesClasses: true,
    order: 4,
  },
];

const PACKAGES = [
  {
    name: "Foundation",
    description: "Start building consistent habits with extra support.",
    features: ["priority_classes", "progress_tracking", "extra_facilities"],
    durationMonths: 1,
    price: 89,
    image: unsplash("photo-1607962837359-5e7e89f86776"),
    order: 1,
  },
  {
    name: "Performance",
    description: "Personal coaching and nutrition guidance to accelerate results.",
    features: [
      "personal_trainer",
      "nutrition_guidance",
      "weekly_check_ins",
      "priority_classes",
      "progress_tracking",
    ],
    durationMonths: 1,
    price: 179,
    image: unsplash("photo-1648542036561-e1d66a5ae2b1"),
    order: 2,
  },
  {
    name: "Elite",
    description: "The complete experience — full coaching, nutrition, and daily support.",
    features: [
      "personal_trainer",
      "nutrition_guidance",
      "custom_workout_plan",
      "daily_sessions",
      "food_and_drinks",
      "progress_tracking",
      "weekly_check_ins",
      "extra_facilities",
      "priority_classes",
      "personal_care",
    ],
    durationMonths: 1,
    price: 349,
    image: unsplash("photo-1605296867304-46d5465a13f1"),
    order: 3,
  },
];

const TRAINERS = [
  {
    name: "Marcus Reid",
    specialization: "Strength & Conditioning",
    experienceYears: 9,
    certifications: ["CSCS", "USAW-L1"],
    rating: 4.9,
    bio: "Marcus builds strength programs around real-life movement, not just numbers on a bar.",
    photoUrl: unsplash("photo-1648542036561-e1d66a5ae2b1", 900),
    order: 1,
  },
  {
    name: "Elena Cruz",
    specialization: "Nutrition & Fat Loss",
    experienceYears: 6,
    certifications: ["Precision Nutrition L1", "NASM-CPT"],
    rating: 5.0,
    bio: "Elena pairs sustainable nutrition coaching with training plans that fit real schedules.",
    photoUrl: unsplash("photo-1738523686534-7055df5858d6", 900),
    order: 2,
  },
  {
    name: "Jordan Park",
    specialization: "Olympic Lifting",
    experienceYears: 11,
    certifications: ["USAW-L2", "CF-L2"],
    rating: 4.8,
    bio: "Jordan has coached lifters from first snatch to regional podiums.",
    photoUrl: unsplash("photo-1738523687459-963f3fb56522", 900),
    order: 3,
  },
  {
    name: "Aisha Bello",
    specialization: "Mobility & Recovery",
    experienceYears: 7,
    certifications: ["FRC", "NASM-CES"],
    rating: 4.9,
    bio: "Aisha keeps athletes training longer by fixing the movement issues that cause setbacks.",
    photoUrl: unsplash("photo-1704223523381-bb976da90793", 900),
    order: 4,
  },
];

const CLASSES = [
  {
    name: "Morning HIIT",
    description: "High-intensity interval training to kickstart your day.",
    coach: "Marcus Reid",
    schedule: "Mon/Wed/Fri 6:00 AM",
    difficulty: "intermediate",
    durationMinutes: 45,
    price: 0,
    image: unsplash("photo-1607962837359-5e7e89f86776", 1600),
    order: 1,
  },
  {
    name: "Beginner Strength Basics",
    description: "Learn proper squat, hinge, push, and pull mechanics.",
    coach: "Jordan Park",
    schedule: "Tue/Thu 5:30 PM",
    difficulty: "beginner",
    durationMinutes: 60,
    price: 0,
    image: unsplash("photo-1591258370814-01609b341790", 1600),
    order: 2,
  },
  {
    name: "Olympic Lifting Clinic",
    description: "Technical coaching on the snatch and clean & jerk.",
    coach: "Jordan Park",
    schedule: "Sat 10:00 AM",
    difficulty: "advanced",
    durationMinutes: 75,
    price: 25,
    image: unsplash("photo-1554284126-aa88f22d8b74", 1600),
    order: 3,
  },
  {
    name: "Mobility & Recovery Flow",
    description: "Guided mobility work to move better and recover faster.",
    coach: "Aisha Bello",
    schedule: "Sun 9:00 AM",
    difficulty: "beginner",
    durationMinutes: 40,
    price: 0,
    image: unsplash("photo-1517130038641-a774d04afb3c", 1600),
    order: 4,
  },
  {
    name: "Elite Conditioning",
    description: "A high-output, coach-led metabolic conditioning session.",
    coach: "Marcus Reid",
    schedule: "Wed 7:00 PM",
    difficulty: "advanced",
    durationMinutes: 50,
    price: 20,
    image: unsplash("photo-1526506118085-60ce8714f8c5", 1600),
    order: 5,
  },
];

const PRODUCTS = [
  {
    name: "Performance Tee",
    category: "shirts",
    price: 28,
    imageUrl: unsplash("photo-1547919307-1ecb10702e6f", 900),
    description: "Breathable training tee.",
    order: 1,
  },
  {
    name: "Training Shorts",
    category: "shorts",
    price: 34,
    imageUrl: unsplash("photo-1591311630200-ffa9120a540f", 900),
    description: "Lightweight shorts built for movement.",
    order: 2,
  },
  {
    name: "Lifting Belt",
    category: "belts",
    price: 59,
    imageUrl: unsplash("photo-1584735935682-2f2b69dff9d2", 900),
    description: "Support for heavy compound lifts.",
    order: 3,
  },
  {
    name: "Gym Duffel Bag",
    category: "bags",
    price: 65,
    imageUrl: unsplash("photo-1603665409265-bdc00027c217", 900),
    description: "Durable bag with shoe compartment.",
    order: 4,
  },
  {
    name: "Insulated Water Bottle",
    category: "bottles",
    price: 22,
    imageUrl: unsplash("photo-1526506118085-60ce8714f8c5", 900),
    description: "Keeps water cold through a full session.",
    order: 5,
  },
  {
    name: "Grip Pads",
    category: "grips",
    price: 18,
    imageUrl: unsplash("photo-1605296867304-46d5465a13f1", 900),
    description: "Protect your hands on pulling movements.",
    order: 6,
  },
];

const COURSES = [
  {
    slug: "level-1",
    level: 1,
    title: "Foundations Certificate",
    description:
      "A hands-on introduction to the movements, concepts, and methodology behind effective coaching. Built for anyone who wants a real grounding in how to train — themselves or others — the right way.",
    instructor: "Marcus Reid",
    duration: "1 day",
    format: "In-person",
    whatYoullLearn: [
      "Foundational movements: squat, hinge, press, pull",
      "Core fitness concepts and training methodology",
      "Nutrition principles for everyday training",
      "How to structure a safe, effective training session",
    ],
    price: 249,
    image: unsplash("photo-1591258370814-01609b341790"),
    order: 1,
  },
  {
    slug: "level-2",
    level: 2,
    title: "Coaching Certificate",
    description:
      "Refine how you coach. Receive feedback on how you teach, see, and correct movement in real time, and leave with the skills to make every athlete in front of you better.",
    instructor: "Jordan Park",
    duration: "2 days",
    format: "Hybrid — 1 day in-person + online",
    whatYoullLearn: [
      "Advanced coaching techniques for real-time correction",
      "How to teach and coach athletes of any level",
      "Giving and receiving coaching feedback",
      "Strategies for improving athlete performance long-term",
    ],
    price: 449,
    image: unsplash("photo-1554284126-aa88f22d8b74"),
    order: 2,
  },
];

async function seed() {
  await connectDB();

  for (const plan of PLANS) {
    await MembershipPlan.findOneAndUpdate({ name: plan.name }, plan, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }
  console.log(`Seeded ${PLANS.length} membership plans`);

  for (const pkg of PACKAGES) {
    await Package.findOneAndUpdate({ name: pkg.name }, pkg, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }
  console.log(`Seeded ${PACKAGES.length} packages`);

  for (const trainer of TRAINERS) {
    await Trainer.findOneAndUpdate({ name: trainer.name }, trainer, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }
  console.log(`Seeded ${TRAINERS.length} trainers`);

  for (const cls of CLASSES) {
    await Class.findOneAndUpdate({ name: cls.name }, cls, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }
  console.log(`Seeded ${CLASSES.length} classes`);

  for (const product of PRODUCTS) {
    await Product.findOneAndUpdate({ name: product.name }, product, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }
  console.log(`Seeded ${PRODUCTS.length} products`);

  for (const course of COURSES) {
    await Course.findOneAndUpdate({ slug: course.slug }, course, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });
  }
  console.log(`Seeded ${COURSES.length} courses`);

  await mongoose.disconnect();
  console.log("Seed complete");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
