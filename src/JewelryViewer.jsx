import { useEffect } from "react";

export default function JewelryViewer() {
  useEffect(() => {
    // Dynamically load iJewel script
    const script = document.createElement("script");
    script.src = "https://cdn.ijewel3d.com/viewer/v2/ijewel-viewer.min.js";
    script.async = true;
    script.onload = () => {
      const model = "/earring.glb";
      new window.ijewelViewer.Viewer(
        document.getElementById("viewer-root"),
        { modelUrl: model },
        { showCard: false }
      );

      window.addEventListener("webgi-viewer-ready", (ev) => {
        console.log("Viewer ready");
      });
    };
    document.body.appendChild(script);
  }, []);

  return (
    <div
      id="viewer-root"
      style={{
        width: "100%",
        height: "600px",
        borderRadius: "12px",
        overflow: "hidden",
      }}
    />
  );
}
