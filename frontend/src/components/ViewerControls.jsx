
import React from "react";

const PRESET_COLORS = [
  "#f4f4f0",
  "#ffffff",
  "#e2e8f0",
  "#dbeafe",
  "#1e293b",
];

const PRODUCT_COLORS = [
  "#c0c0c0",
  "#ef4444",
  "#2563eb",
  "#16a34a",
  "#111827",
  "#ffffff",
];

export default function ViewerControls({
  background,
  setBackground,
  modelColor,
  setModelColor,
  wireframe,
  setWireframe,
  onUpload,
  onSave,
  savedConfigs = [],
  onApplyConfig,
  statusMessage = "",
}) {
  return (
    <aside className="controls-panel">

      <div className="panel-header">
        <h3>Product Inspector</h3>
        <p>Customize your 3D product.</p>
      </div>

      <div className="control-card">
        <span className="section-label">3D Asset</span>

        <label className="upload-btn">
          <strong>Upload 3D Model</strong>
          <span>Choose GLB or GLTF file</span>

          <input
            type="file"
            accept=".glb,.gltf,model/gltf-binary,model/gltf+json"
            onChange={onUpload}
          />
        </label>
      </div>

      <div className="control-card">
        <span className="section-label">Product Appearance</span>

        <div className="color-row">
          <span>Product Color</span>

          <div className="color-picker-wrap">
            <input
              type="color"
              value={modelColor}
              onChange={(e) => setModelColor(e.target.value)}
            />

            <span>{modelColor.toUpperCase()}</span>
          </div>
        </div>

        <div className="swatch-row">
          {PRODUCT_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              className={`swatch-btn ${
                modelColor.toLowerCase() === color
                  ? "active"
                  : ""
              }`}
              style={{ backgroundColor: color }}
              onClick={() => setModelColor(color)}
              title={color}
            />
          ))}
        </div>
      </div>

      <div className="control-card">
        <span className="section-label">Scene Appearance</span>

        <div className="color-row">
          <span>Background</span>

          <div className="color-picker-wrap">
            <input
              type="color"
              value={background}
              onChange={(e) => setBackground(e.target.value)}
            />

            <span>{background.toUpperCase()}</span>
          </div>
        </div>

        <div className="swatch-row">
          {PRESET_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              className={`swatch-btn ${
                background.toLowerCase() === color
                  ? "active"
                  : ""
              }`}
              style={{ backgroundColor: color }}
              onClick={() => setBackground(color)}
              title={color}
            />
          ))}
        </div>

        <div className="toggle-row">
          <div>
            <strong>Wireframe Mode</strong>
            <p>Inspect mesh topology</p>
          </div>

          <label className="switch">
            <input
              type="checkbox"
              checked={wireframe}
              onChange={(e) => setWireframe(e.target.checked)}
            />

            <span className="slider" />
          </label>
        </div>
      </div>

      <div className="control-card">
        <span className="section-label">Save Configuration</span>

        <button
          type="button"
          onClick={onSave}
          className="primary-btn"
        >
          Save Settings
        </button>

        {statusMessage && (
          <p className="status-text">{statusMessage}</p>
        )}

        {savedConfigs.length > 0 && (
          <div className="preset-list">
            {savedConfigs.map((cfg, idx) => (
              <button
                key={cfg._id || idx}
                type="button"
                onClick={() => onApplyConfig?.(cfg)}
                className="preset-item"
              >
                <span className="preset-meta">
                  <span
                    className="preset-dot"
                    style={{
                      backgroundColor:
                        cfg.backgroundColor || "#f4f4f0",
                    }}
                  />

                  <span>
                    {cfg.backgroundColor || "#f4f4f0"}
                    {" · "}
                    {cfg.wireframe ? "Wireframe" : "Solid"}
                  </span>
                </span>

                <span>Load</span>
              </button>
            ))}
          </div>
        )}
      </div>

    </aside>
  );
}
