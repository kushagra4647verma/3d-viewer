import Glbviewer from "./glb";
import JewelryViewer from "./JewelryViewer";
function App() {
  // return <Glbviewer modelUrl="/earring.glb" />;
  return (
    <iframe
      title="earring"
      frameborder="0"
      mozallowfullscreen="true"
      webkitallowfullscreen="true"
      xr-spatial-tracking
      execution-while-out-of-viewport
      execution-while-not-rendered
      web-share
      allow="camera; autoplay; fullscreen; xr-spatial-tracking; web-share"
      width="1280px"
      height="720px"
      src="https://ijewel.design/embedded?slug=6f0781e"
    ></iframe>
  );
}

export default App;
