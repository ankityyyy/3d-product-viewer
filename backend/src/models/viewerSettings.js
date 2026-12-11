
import mongoose from "mongoose";

const viewerSettingsSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      unique: true,
    },
    backgroundColor: {
      type: String,
      default: "#ffffff",
    },
    wireframe: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const ViewerSettings = mongoose.model(
  "ViewerSettings",
  viewerSettingsSchema
);

export default ViewerSettings;
