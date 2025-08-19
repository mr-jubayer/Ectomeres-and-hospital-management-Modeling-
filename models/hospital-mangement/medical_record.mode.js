import mongoose from "mongoose";

const medicalRecordSchema = mongoose.Schema({}, { timestamps: true });

export const MedicalRecordModel = mongoose.model(
  "MedicalRecord",
  medicalRecordSchema
);
