import mongoose from "mongoose";
import Class from "../models/Class.js";
import ClassEnrollment from "../models/ClassEnrollment.js";

export async function getClasses(req, res, next) {
  try {
    const classes = await Class.find({ active: true }).sort({ order: 1 });
    res.json(classes);
  } catch (err) {
    next(err);
  }
}

export async function enrollInClass(req, res, next) {
  try {
    const { classId } = req.body;
    if (!mongoose.Types.ObjectId.isValid(classId)) {
      return res.status(400).json({ message: "Invalid class id." });
    }

    const cls = await Class.findOne({ _id: classId, active: true });
    if (!cls) return res.status(404).json({ message: "Class not found." });

    // Only free classes can be enrolled in for real — paid classes need the
    // payment integration that doesn't exist yet. The frontend already keeps
    // the paid "Enroll" button inert, but the API enforces it independently.
    if (cls.price > 0) {
      return res.status(400).json({
        message: "This is a paid class — enrollment will open once payments are supported.",
      });
    }

    const existing = await ClassEnrollment.findOne({ memberId: req.user._id, classId });
    if (existing) {
      return res.status(409).json({ message: "You're already enrolled in this class." });
    }

    const enrollment = await ClassEnrollment.create({ memberId: req.user._id, classId });
    res.status(201).json(enrollment);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "You're already enrolled in this class." });
    }
    next(err);
  }
}

export async function getMyEnrollments(req, res, next) {
  try {
    const enrollments = await ClassEnrollment.find({ memberId: req.user._id })
      .populate("classId")
      .sort({ createdAt: -1 });
    res.json(enrollments);
  } catch (err) {
    next(err);
  }
}
