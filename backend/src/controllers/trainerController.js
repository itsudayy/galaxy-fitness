import mongoose from "mongoose";
import Trainer from "../models/Trainer.js";
import TrainerHire from "../models/TrainerHire.js";

export async function getTrainers(req, res, next) {
  try {
    const trainers = await Trainer.find({ active: true }).sort({ order: 1 });
    res.json(trainers);
  } catch (err) {
    next(err);
  }
}

export async function getTrainerById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid trainer id." });
    }

    const trainer = await Trainer.findOne({ _id: id, active: true });
    if (!trainer) return res.status(404).json({ message: "Trainer not found." });

    // If the viewer is logged in, surface their own hiring-request status with
    // this trainer so the frontend can show "Pending" / "Your Trainer" / a
    // fresh "Request" button instead of letting them blindly resubmit.
    let myRequest = null;
    if (req.user) {
      myRequest = await TrainerHire.findOne({ memberId: req.user._id, trainerId: id }).sort({
        createdAt: -1,
      });
    }

    res.json({ ...trainer.toObject(), myRequestStatus: myRequest?.status || null });
  } catch (err) {
    next(err);
  }
}
