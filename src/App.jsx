import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll } from '@react-three/drei';
import Loader from './components/Loader';
import Scene from './components/Scene';
import Overlay from './components/Overlay';

export default function App() {
  return (
    <>
      <Loader />
      <div className="w-full h-screen bg-bg">
        <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 5], fov: 45 }}>
          <Suspense fallback={null}>
            <ScrollControls pages={5} damping={0.25} maxSpeed={0.5}>
              {/* 3D Scene */}
              <Scene />
              
              {/* HTML Overlay bound to scroll */}
              <Scroll html style={{ width: '100%' }}>
                <Overlay />
              </Scroll>
            </ScrollControls>
          </Suspense>
        </Canvas>
      </div>
    </>
  );
}
