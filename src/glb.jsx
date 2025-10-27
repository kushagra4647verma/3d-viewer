import { useEffect, useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Html } from "@react-three/drei";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

function JewelryModel({ url, color }) {
  const ref = useRef();

  useEffect(() => {
    const loader = new GLTFLoader();

    loader.load(
      url,
      (gltf) => {
        const scene = gltf.scene;
        if (!ref.current) return;
        ref.current.clear();

        scene.traverse((child) => {
          if (child.isMesh) {
            const name = child.name.toLowerCase();
            const isDiamond = name.includes("diamond");

            if (isDiamond) {
              child.material = new THREE.MeshPhysicalMaterial({
                color: 0xffffff,
                metalness: 0,
                roughness: 0.03,
                transmission: 1.0,
                ior: 2.417,
                thickness: 2.5,
                envMapIntensity: 4.5,
                specularIntensity: 1.5,
                clearcoat: 1.0,
                clearcoatRoughness: 0.02,
                attenuationColor: new THREE.Color(0xbfdfff),
                attenuationDistance: 0.25,
                flatShading: true,
              });
            } else {
              let goldColor;
              if (color === "rose") goldColor = "#B76E79";
              else if (color === "yellow") goldColor = "#FFD700";
              else goldColor = "#E5E4E2";

              child.material = new THREE.MeshStandardMaterial({
                color: new THREE.Color(goldColor),
                metalness: 1,
                roughness: 0.2,
              });
            }

            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        // ✅ Auto-scale and center model
        const box = new THREE.Box3().setFromObject(scene);
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 1.5 / maxDim; // fits nicely in view
        scene.scale.setScalar(scale);

        // Center model
        const center = new THREE.Vector3();
        box.getCenter(center);
        scene.position.sub(center);

        ref.current.add(scene);
      },
      undefined,
      (err) => console.error("Error loading GLB:", err)
    );
  }, [url, color]);

  useFrame(() => {
    if (ref.current) ref.current.rotation.y += 0.005;
  });

  return <group ref={ref} />;
}

export default function Glbviewer({ modelUrl }) {
  const [color, setColor] = useState("rose");

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        position: "relative",
        background: "#0a1833",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 3], fov: 45 }}
        shadows
        gl={{
          toneMapping: THREE.ACESFilmicToneMapping,
          outputColorSpace: THREE.SRGBColorSpace,
          toneMappingExposure: 1.2,
        }}
      >
        <ambientLight intensity={0.6} color="#d6eaff" />
        <directionalLight position={[5, 5, 5]} intensity={3} castShadow />
        <directionalLight
          position={[-5, 5, -5]}
          intensity={2}
          color="#a8cfff"
        />
        <Environment preset="apartment" background={false} />
        <Suspense fallback={<Html center>Loading Model...</Html>}>
          <JewelryModel url={modelUrl} color={color} />
        </Suspense>
        <OrbitControls enableZoom />
      </Canvas>

      <div
        style={{
          position: "absolute",
          bottom: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "10px",
          background: "rgba(250, 250, 245, 0.75)",
          backdropFilter: "blur(10px)",
          padding: "10px",
          borderRadius: "12px",
        }}
      >
        {["rose", "yellow", "white"].map((opt) => (
          <button
            key={opt}
            onClick={() => setColor(opt)}
            style={{
              padding: "6px 14px",
              borderRadius: "8px",
              fontWeight: "600",
              border: "none",
              cursor: "pointer",
              background: color === opt ? "black" : "#e0e0e0",
              color: color === opt ? "white" : "black",
              transition: "all 0.2s ease",
            }}
          >
            {opt.charAt(0).toUpperCase() + opt.slice(1)} Gold
          </button>
        ))}
      </div>
    </div>
  );
}
