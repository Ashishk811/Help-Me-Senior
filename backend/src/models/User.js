import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,
    regNo: { type: String, unique: true },

    // Multi-valued branches array with enum validation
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
    image: String,
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);
