import mongoose from "mongoose";

const workInHospitalSchema = new mongoose.Schema({
  type: mongoose.Schema.Types.ObjectId,
  ref: "Hospital",
});

const doctorSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    salary: {
      type: String,
      required: true,
    },
    qualification: {
      type: String,
      required: true,
    },
    experienceOfYear: {
      type: Number,
      default: 0,
    },
    workInHospitals: [workInHospitalSchema],
  },
  { timestamps: true }
);

export const DoctorModel = mongoose.model("Doctor", doctorSchema);
