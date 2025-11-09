import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    regNo: { type: String, unique: true },

    // Multi-valued branch field
    branches: [
      {
        type: String,
        enum: [
          "AGRICULTURE",
          "BTECH",
          "BCA",
          "MCA",
          "MBA",
          "LAW",
          "BBA",
          "PLUS_TWO",
          "VETERINARY",
          "BSC_MATHEMATICS",
          "BSC_PHYSICS",
          "BSC_CHEMISTRY",
        ],
      },
    ],

    passOutYear: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Student", StudentSchema);
