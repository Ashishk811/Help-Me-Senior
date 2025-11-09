import cloudinary from "../config/cloudinary.js";
import Year from "../models/Year.js";
import User from "../models/User.js";

export const uploadImages = async (req, res) => {
  try {
    const { branch, subject, subjectCode, year, updateUserImage } = req.body;
    const files = req.files || [];

    if (!files.length) {
      return res.status(400).json({ error: "No images uploaded" });
    }

    
    const uploads = await Promise.all(
      files.map((file) =>
        cloudinary.uploader.upload(file.path, { resource_type: "image" })
      )
    );

    const urls = uploads.map((u) => u.secure_url);

    
    let yearDoc = await Year.findOne({
      branch,
      subject,
      subjectCode,
      year,
    });

    if (yearDoc) {
      
      yearDoc.documents.push(...urls);
      await yearDoc.save();
    } else {
      
      yearDoc = await Year.create({
        branch,
        subject,
        subjectCode,
        year,
        documents: urls,
        uploadedBy: req.user.sub,
        uploaderName: req.user.name,
      });
    }

    // Update user image if requested
    if (updateUserImage === "true" && urls.length > 0) {
      await User.findByIdAndUpdate(req.user.sub, {
        image: urls[0],
      });
    }

    return res.status(200).json({
      message: "Images uploaded successfully",
      added: urls.length,
      urls,
      document: yearDoc,
    });
  } catch (e) {
    return res.status(500).json({ error: "Failed to upload images" });
  }
};


export const getPapers = async (req, res) => {
  try {
    const { branch, year, minYear, subject, subjectCode } = req.query;
    if (!branch && !year) {
      return res
        .status(400)
        .json({ error: "Branch and year parameters are required" });
    }

    const q = {};
    q.branch = branch;
    q.year = Number(year);
    if (subject) q.subject = subject;
    if (subjectCode) q.subjectCode = subjectCode;

    const docs = await Year.find(q).sort({ year: -1 });
    res.json(docs);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch papers" });
  }
};
