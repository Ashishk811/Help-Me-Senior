import mongoose from "mongoose";

const YearSchema = new mongoose.Schema(
  {
    // Multi-valued branches field with enum validation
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

    subject: String,
    subjectCode: String,
    year: Number,

    // List of uploaded document URLs
    documents: [String],
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    uploaderName: String,
  },
  { timestamps: true }
);

export default mongoose.model("Year", YearSchema);
