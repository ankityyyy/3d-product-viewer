
import ViewerSettings from "../models/viewerSettings.js";

export const saveViewerSettings = async (req, res) => {
  const { backgroundColor, wireframe } = req.body;

  // Get the logged-in user's ID
  const userId = req.user._id || req.user.id;

  if (
    typeof backgroundColor !== "string" ||
    !/^#[0-9A-Fa-f]{6}$/.test(backgroundColor)
  ) {
    return res.status(400).json({
      success: false, 
      message: "Valid background color is required",
    });
  }

  if (typeof wireframe !== "boolean") {
    return res.status(400).json({
      success: false,
      message: "Wireframe must be true or false",
    });
  }

  const settings = await ViewerSettings.findOneAndUpdate(
    { user: userId },
    {
      $set: {
        backgroundColor,
        wireframe,
      },
    },
    {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    }
  );

  return res.status(200).json({
    success: true,
    message: "Viewer settings saved successfully",
    settings,
  });
};

export const getViewerSettings = async (req, res) => {
  const userId = req.user._id || req.user.id;

  let settings = await ViewerSettings.findOne({ user: userId });

  // Return default settings if the user has not saved any yet
  if (!settings) {
    settings = {
      backgroundColor: "#ffffff",
      wireframe: false,
    };
  }

  return res.status(200).json({
    success: true,
    settings,
  });
};
