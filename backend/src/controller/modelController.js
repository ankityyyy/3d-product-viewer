
import path from "path";
import fs from "fs";

export const uploadModel = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      message: "Please upload a GLB or GLTF model",
    });
  }

  const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

  return res.status(201).json({
    message: "3D model uploaded successfully",
    url: fileUrl,
    filename: req.file.filename,
  });
};
