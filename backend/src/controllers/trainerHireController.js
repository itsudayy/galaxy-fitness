import mongoose from "mongoose";
import TrainerHire from "../models/TrainerHire.js";
import Trainer from "../models/Trainer.js";

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

/* ---------------------------- Member side ---------------------------- */

export async function createHireRequest(req, res, next) {
  try {
    const { trainerId } = req.body;
    if (!isValidId(trainerId)) {
      return res.status(400).json({ message: "Invalid trainer id." });
    }

    const trainer = await Trainer.findOne({ _id: trainerId, active: true });
    if (!trainer) return res.status(404).json({ message: "Trainer not found." });

    // Redundant with the schema's partial unique index, but checking first
    // lets us return a clear 409 instead of a raw duplicate-key error.
    const existing = await TrainerHire.findOne({
      memberId: req.user._id,
      trainerId,
      status: { $in: ["pending", "accepted"] },
    });
    if (existing) {
      return res.status(409).json({
        message: `You already have a ${existing.status} request with this trainer.`,
      });
    }

    const hire = await TrainerHire.create({ memberId: req.user._id, trainerId });
    res.status(201).json(hire);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "You already have an active request with this trainer." });
    }
    next(err);
  }
}

export async function getMyHireRequests(req, res, next) {
  try {
    const requests = await TrainerHire.find({ memberId: req.user._id })
      .populate("trainerId", "name specialization photoUrl rating")
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    next(err);
  }
}

/* ---------------------------- Trainer side ---------------------------- */

async function getOwnTrainerProfile(req) {
  return Trainer.findOne({ userId: req.user._id });
}

export async function getMyTrainees(req, res, next) {
  try {
    const trainerProfile = await getOwnTrainerProfile(req);
    if (!trainerProfile) {
      return res
        .status(404)
        .json({ message: "No trainer profile is linked to your account yet. Contact an admin." });
    }

    const requests = await TrainerHire.find({ trainerId: trainerProfile._id })
      .populate("memberId", "name email")
      .sort({ createdAt: -1 });

    res.json({
      trainerProfile,
      requests,
      activeTraineeCount: requests.filter((r) => r.status === "accepted").length,
    });
  } catch (err) {
    next(err);
  }
}

export async function respondToHireRequest(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!isValidId(id)) return res.status(400).json({ message: "Invalid request id." });
    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({ message: "status must be 'accepted' or 'rejected'." });
    }

    const trainerProfile = await getOwnTrainerProfile(req);
    if (!trainerProfile) {
      return res
        .status(404)
        .json({ message: "No trainer profile is linked to your account yet. Contact an admin." });
    }

    const hire = await TrainerHire.findById(id);
    if (!hire) return res.status(404).json({ message: "Request not found." });

    // Ownership check: this request must belong to THIS trainer's profile —
    // a trainer can never touch another trainer's requests, regardless of
    // what id is passed in the URL.
    if (hire.trainerId.toString() !== trainerProfile._id.toString()) {
      return res.status(403).json({ message: "This request doesn't belong to you." });
    }

    if (hire.status !== "pending") {
      return res.status(400).json({ message: `This request was already ${hire.status}.` });
    }

    hire.status = status;
    hire.respondedAt = new Date();
    await hire.save();

    res.json(hire);
  } catch (err) {
    next(err);
  }
}
