import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import livingSpace from '../../assets/images/living-space-v2.webp';
import oliveBranch from '../../assets/images/olive-branch-v2.webp';
import { setMotionPaused, useMotionPaused, useSystemMotionDisabled } from './useMotionDisabled.js';

// The photograph remains visible before WebGL loads and if a device cannot render it.
export function NatureScene() {
  const containerRef = useRef(null);
  const engineRef = useRef(null);
  const motionDisabled = useSystemMotionDisabled();
  const userPaused = useMotionPaused();
  const [roomUnavailable, setRoomUnavailable] = useState(false);
  const paused = userPaused || motionDisabled;
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
    engineRef.current?.sync();
  }, [paused]);

  useEffect(() => {
    const host = containerRef.current;
    let cancelled = false;
    let renderer;
    let frame = 0;
    let observer;
    let resizeObserver;
    let cleanupEvents;
    const resources = [];
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (motionDisabled || roomUnavailable || !reduceMotion) return undefined;

    const timer = window.setTimeout(async () => {
      try {
        const THREE = await import('three');
        if (cancelled) return;
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.domElement.setAttribute('aria-hidden', 'true');
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 20);
        camera.position.z = 4;
        const loader = new THREE.TextureLoader();
        const [roomTexture, leafTexture] = await Promise.all([loader.loadAsync(livingSpace), loader.loadAsync(oliveBranch)]);
        resources.push(roomTexture, leafTexture);
        if (cancelled) { resources.forEach((resource) => resource.dispose()); renderer.dispose(); return; }
        for (const texture of [roomTexture, leafTexture]) texture.colorSpace = THREE.SRGBColorSpace;
        const roomGeometry = new THREE.PlaneGeometry(1.5, 1);
        const leafGeometry = new THREE.PlaneGeometry(1.5, 1);
        const roomMaterial = new THREE.MeshBasicMaterial({ map: roomTexture });
        const leafMaterial = new THREE.MeshBasicMaterial({ map: leafTexture, transparent: true, depthWrite: false });
        resources.push(roomGeometry, leafGeometry, roomMaterial, leafMaterial);
        const room = new THREE.Mesh(roomGeometry, roomMaterial);
        const leaf = new THREE.Mesh(leafGeometry, leafMaterial);
        leaf.position.z = 0.8;
        scene.add(room, leaf);
        let leafX = 0;
        let leafY = 0;
        const resize = () => {
          const width = host.clientWidth;
          const height = host.clientHeight;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
          const visibleHeight = 2 * Math.tan(THREE.MathUtils.degToRad(17.5)) * 4;
          const scale = Math.max(visibleHeight, visibleHeight * camera.aspect / 1.5) * 1.07;
          room.scale.setScalar(scale);
          leaf.scale.setScalar(scale * 0.46);
          leafX = -visibleHeight * camera.aspect * 0.4;
          leafY = -visibleHeight * 0.31;
          leaf.position.set(leafX, leafY, 0.8);
          renderer.render(scene, camera);
        };
        let visible = true;
        let previousFrame = 0;
        let time = 0;
        const pointer = { x: 0, y: 0 };
        const tick = (now) => {
          if (cancelled || pausedRef.current || !visible || document.hidden || reduceMotion.matches) { frame = 0; return; }
          frame = requestAnimationFrame(tick);
          if (now - previousFrame < 33) return;
          const delta = previousFrame ? Math.min((now - previousFrame) / 1000, 0.08) : 0;
          previousFrame = now;
          time += delta;
          camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.12 + Math.sin(time * 0.65) * 0.075, 4, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.06 + Math.sin(time * 0.48) * 0.025, 4, delta);
          camera.position.z = 4 + Math.sin(time * 0.52) * 0.075;
          camera.lookAt(0, 0, 0);
          room.position.x = Math.sin(time * 0.65) * 0.055;
          room.rotation.y = Math.sin(time * 0.52) * 0.012;
          leaf.position.x = leafX + Math.sin(time * 0.75) * 0.04;
          leaf.position.y = leafY + Math.sin(time * 0.85) * 0.045;
          leaf.rotation.z = Math.sin(time * 0.65) * 0.035;
          renderer.render(scene, camera);
        };
        const sync = () => {
          cancelAnimationFrame(frame);
          frame = 0;
          previousFrame = 0;
          if (!pausedRef.current && visible && !document.hidden && !reduceMotion.matches) frame = requestAnimationFrame(tick);
        };
        const onPointer = (event) => {
          if (event.pointerType !== 'mouse') return;
          const rect = host.getBoundingClientRect();
          pointer.x = (event.clientX - rect.left) / rect.width - 0.5;
          pointer.y = (event.clientY - rect.top) / rect.height - 0.5;
        };
        const resetPointer = () => { pointer.x = 0; pointer.y = 0; };
        observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0.01 });
        observer.observe(host);
        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(host);
        host.addEventListener('pointermove', onPointer, { passive: true });
        host.addEventListener('pointerleave', resetPointer);
        document.addEventListener('visibilitychange', sync);
        reduceMotion.addEventListener('change', sync);
        cleanupEvents = () => {
          host.removeEventListener('pointermove', onPointer);
          host.removeEventListener('pointerleave', resetPointer);
          document.removeEventListener('visibilitychange', sync);
          reduceMotion.removeEventListener('change', sync);
        };
        resize();
        host.appendChild(renderer.domElement);
        host.classList.add('nature-scene__visual--webgl');
        engineRef.current = { sync };
        sync();
      } catch {
        renderer?.dispose();
        host.classList.remove('nature-scene__visual--webgl');
        // A static image is the intended fallback, including WebGL context failure.
      }
    }, 600);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      observer?.disconnect();
      resizeObserver?.disconnect();
      cleanupEvents?.();
      engineRef.current = null;
      resources.forEach((resource) => resource.dispose());
      renderer?.domElement.remove();
      host.classList.remove('nature-scene__visual--webgl');
      renderer?.dispose();
    };
  }, [motionDisabled, roomUnavailable]);

  return (
    <div className={`nature-scene${paused ? ' nature-scene--paused' : ''}`}>
      <div ref={containerRef} className={`nature-scene__visual${roomUnavailable ? ' nature-scene__visual--unavailable' : ''}`}>
        {!roomUnavailable && <img className="nature-scene__room" src={livingSpace} alt="A sunlit modern living space with a green sofa, natural materials, and abundant plants" width="1440" height="960" fetchPriority="high" onError={() => setRoomUnavailable(true)} />}
      </div>
      <span className="scene-note scene-note--top">Room to be yourself</span>
      <span className="scene-note scene-note--bottom"><span className="scene-note__dot" />Care at your pace</span>
      {!roomUnavailable && <button className="motion-control" type="button" aria-pressed={paused} disabled={motionDisabled} onClick={() => setMotionPaused(!userPaused)}>
        {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        {motionDisabled ? 'Motion reduced' : paused ? 'Play motion' : 'Pause motion'}
      </button>}
      <span className="scene-caption">A feeling of home</span>
    </div>
  );
}
