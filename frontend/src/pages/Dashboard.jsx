
import React, { useState, useEffect } from "react";

import Viewer3D from "../components/Viewer3D";
import ViewerControls from "../components/ViewerControls";

import {
  uploadModel,
  saveViewerSettings,
  getViewerSettings,
} from "../services/api";

const DEFAULT_MODEL = "/default-model.glb";

export default function Dashboard() {
  const [modelUrl, setModelUrl] = useState(DEFAULT_MODEL);
  const [serverUrl, setServerUrl] = useState(DEFAULT_MODEL);

  const [modelName, setModelName] = useState(
    "Default Product Model"
  );

  const [background, setBackground] = useState("#f4f4f0");
  const [modelColor, setModelColor] = useState("#c0c0c0");
  const [wireframe, setWireframe] = useState(false);

  const [savedConfigs, setSavedConfigs] = useState([]);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function loadSettings() {
      try {
        const data = await getViewerSettings();

        if (active && Array.isArray(data)) {
          setSavedConfigs(data);
        }
      } catch (error) {
        console.error("Unable to fetch settings:", error);
      }
    }

    loadSettings();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (modelUrl.startsWith("blob:")) {
        URL.revokeObjectURL(modelUrl);
      }
    };
  }, [modelUrl]);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const extension = file.name.split(".").pop().toLowerCase();

    if (!["glb", "gltf"].includes(extension)) {
      setStatusMessage("Only GLB and GLTF files are supported.");
      e.target.value = "";
      return;
    }

    const localUrl = URL.createObjectURL(file);

    setModelUrl(localUrl);
    setModelName(file.name);
    setStatusMessage("Previewing local model...");

    try {
      const res = await uploadModel(file);

      if (res?.url) {
        const absoluteUrl = new URL(
          res.url,
          import.meta.env.VITE_API_URL || "http://localhost:5000"
        ).href;

        setServerUrl(absoluteUrl);
        setStatusMessage("Model uploaded successfully");
      } else {
        setStatusMessage("Previewing local model");
      }
    } catch (error) {
      console.error("Upload failed:", error);
      setStatusMessage("Previewing local file; server upload failed.");
    }

    e.target.value = "";
  };

  const handleSave = async () => {
    try {
      const created = await saveViewerSettings({
        modelUrl: serverUrl,
        backgroundColor: background,
        modelColor,
        wireframe,
      });

      setSavedConfigs((prev) => [
        created,
        ...prev,
      ]);

      setStatusMessage("Configuration saved successfully");
    } catch (error) {
      console.error("Save failed:", error);
      setStatusMessage("Unable to save settings. Check backend.");
    }
  };

  const handleApplyConfig = (cfg) => {
    if (cfg.backgroundColor) {
      setBackground(cfg.backgroundColor);
    }

    if (cfg.modelColor) {
      setModelColor(cfg.modelColor);
    }

    if (typeof cfg.wireframe === "boolean") {
      setWireframe(cfg.wireframe);
    }

    if (cfg.modelUrl) {
      setModelUrl(cfg.modelUrl);
      setServerUrl(cfg.modelUrl);
      setModelName("Saved Product Model");
    }

    setStatusMessage("Configuration loaded");
  };

  return (
    <>
      <header className="topbar">
        <div className="brand">
          <div className="brand-badge">3D</div>

          <div>
            <h2>Product Studio Viewer</h2>
            <p>Interactive GLB / GLTF Inspection</p>
          </div>
        </div>

        <div className="topbar-right">
          <span className="pill-stack">
            React · Three.js · MERN
          </span>
        </div>
      </header>

      <main className="dashboard-layout">
        <section className="viewer-container">

          <div className="viewer-heading">
            <div>
              <h2>{modelName}</h2>
              <p>Real-time 3D product visualization</p>
            </div>

            <span className="live-status">
              <span className="live-dot" />
              Live Viewport
            </span>
          </div>

          <div className="viewer-stage">
            <div className="viewer-canvas">
              <Viewer3D
                modelUrl={modelUrl}
                background={background}
                wireframe={wireframe}
                modelColor={modelColor}
              />
            </div>

            <div className="canvas-hints">
              <span>Left Drag: Rotate</span>
              <span>Scroll: Zoom</span>
              <span>Right Drag: Pan</span>
            </div>
          </div>
        </section>

        <ViewerControls
          background={background}
          setBackground={setBackground}
          modelColor={modelColor}
          setModelColor={setModelColor}
          wireframe={wireframe}
          setWireframe={setWireframe}
          onUpload={handleUpload}
          onSave={handleSave}
          savedConfigs={savedConfigs}
          onApplyConfig={handleApplyConfig}
          statusMessage={statusMessage}
        />
      </main>
    </>
  );
}
