import mongoose from "mongoose";
import Course from "../models/Course.js";
import CourseEnrollment from "../models/CourseEnrollment.js";

export async function getCourses(req, res, next) {
  try {
    const courses = await Course.find({ active: true }).sort({ order: 1 });
    res.json(courses);
  } catch (err) {
    next(err);
  }
}

export async function getCourseBySlug(req, res, next) {
  try {
    const course = await Course.findOne({ slug: req.params.slug, active: true });
    if (!course) return res.status(404).json({ message: "Course not found." });
    res.json(course);
  } catch (err) {
    next(err);
  }
}

export async function enrollInCourse(req, res, next) {
  try {
    const { courseId } = req.body;
    if (!mongoose.Types.ObjectId.isValid(courseId)) {
      return res.status(400).json({ message: "Invalid course id." });
    }

    const course = await Course.findOne({ _id: courseId, active: true });
    if (!course) return res.status(404).json({ message: "Course not found." });

    const existing = await CourseEnrollment.findOne({ memberId: req.user._id, courseId });
    if (existing) {
      return res.status(409).json({ message: "You're already enrolled in this course." });
    }

    const enrollment = await CourseEnrollment.create({ memberId: req.user._id, courseId });
    res.status(201).json(enrollment);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "You're already enrolled in this course." });
    }
    next(err);
  }
}

export async function completeEnrollment(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid enrollment id." });
    }

    const enrollment = await CourseEnrollment.findById(id);
    if (!enrollment) return res.status(404).json({ message: "Enrollment not found." });

    // Ownership check: members can only complete their OWN enrollment.
    if (enrollment.memberId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "This enrollment doesn't belong to you." });
    }

    if (enrollment.progress === "completed") {
      return res.status(400).json({ message: "This course is already marked complete." });
    }

    enrollment.progress = "completed";
    enrollment.completedAt = new Date();
    await enrollment.save();

    res.json(enrollment);
  } catch (err) {
    next(err);
  }
}

export async function getMyEnrollments(req, res, next) {
  try {
    const enrollments = await CourseEnrollment.find({ memberId: req.user._id })
      .populate("courseId")
      .sort({ createdAt: -1 });
    res.json(enrollments);
  } catch (err) {
    next(err);
  }
}
