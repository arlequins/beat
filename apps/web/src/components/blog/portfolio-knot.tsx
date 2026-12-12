"use client";

import { useEffect, useRef } from "react";

export function PortfolioKnot() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let disposed = false;
    let release = () => {};
    async function mount(surface: HTMLCanvasElement) {
      const T = await import("three");
      if (disposed) return;
      const context = surface.getContext("webgl2", {
        alpha: true,
        antialias: true,
      });
      if (!context) return;
      const renderer = new T.WebGLRenderer({
        canvas: surface,
        context,
        alpha: true,
      });
      renderer.setSize(660, 660, false);
      const scene = new T.Scene();
      const camera = new T.OrthographicCamera(
        -2.25,
        2.25,
        2.25,
        -2.25,
        0.1,
        20,
      );
      camera.position.z = 6;
      const knot = new T.Group();
      const path = new T.TorusKnotGeometry(1, 0.32, 160, 24, 2, 3);
      const enamel = new T.MeshStandardMaterial({
        color: 0x07586b,
        roughness: 0.34,
        metalness: 0.25,
      });
      knot.add(new T.Mesh(path, enamel));
      const ribs = new T.InstancedMesh(
        new T.TorusGeometry(0.326, 0.009, 6, 48),
        new T.MeshBasicMaterial({ color: 0x71eddb }),
        80,
      );
      const ring = new T.Object3D();
      const vertex = new T.Vector3();
      for (let i = 0; i < 80; i++) {
        ring.position.set(0, 0, 0);
        for (let j = 0; j < 24; j++)
          ring.position.add(
            vertex.fromBufferAttribute(
              path.getAttribute("position"),
              50 * i + j,
            ),
          );
        ring.position.divideScalar(24);
        ring.lookAt(
          vertex
            .fromBufferAttribute(path.getAttribute("position"), 50 * i)
            .sub(ring.position)
            .cross(
              new T.Vector3()
                .fromBufferAttribute(path.getAttribute("position"), 50 * i + 6)
                .sub(ring.position),
            )
            .add(ring.position),
        );
        ring.updateMatrix();
        ribs.setMatrixAt(i, ring.matrix);
      }
      knot.add(ribs);
      const light = new T.DirectionalLight(0xffffff, 3);
      light.position.set(3, 5, 4);
      const rim = new T.DirectionalLight(0xff6546, 5);
      rim.position.set(-4, -2, 0);
      scene.add(knot, light, rim, new T.AmbientLight(0xffffff, 1.15));
      const motion = matchMedia("(prefers-reduced-motion: reduce)");
      const draw = (x = 0, y = 0) => {
        knot.rotation.set(0.42 + y, -0.28 + x, -0.32);
        renderer.render(scene, camera);
      };
      const reset = () => draw();
      const move = (event: PointerEvent) => {
        if (motion.matches || event.pointerType !== "mouse") return;
        const box = surface.getBoundingClientRect();
        draw(
          (event.clientX - box.left) / box.width - 0.5,
          (event.clientY - box.top) / box.height - 0.5,
        );
      };
      surface.addEventListener("pointermove", move);
      surface.addEventListener("pointerleave", reset);
      motion.addEventListener("change", reset);
      release = () => {
        surface.removeEventListener("pointermove", move);
        surface.removeEventListener("pointerleave", reset);
        motion.removeEventListener("change", reset);
        ribs.dispose();
        ribs.geometry.dispose();
        ribs.material.dispose();
        path.dispose();
        enamel.dispose();
        renderer.dispose();
      };
      draw();
    }
    void mount(canvas).catch(() => {
      canvas.hidden = true;
    });
    return () => {
      disposed = true;
      release();
    };
  }, []);
  return <canvas ref={ref} className="portfolio-knot" />;
}
