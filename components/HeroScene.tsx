"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Objek 3D kecil untuk hero: ikosahedron kawat + satu cincin tipis.
 * - Berhenti saat keluar layar (IntersectionObserver) dan saat prefers-reduced-motion.
 * - Tanpa postprocessing, tanpa tekstur, tanpa model eksternal.
 * - Kalau WebGL tidak tersedia, tampil kotak dengan keterangan teks.
 */
export default function HeroScene({ aria }: { aria: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = wrap.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      setFailed(true);
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearAlpha(0);
    // Ukuran CSS dari stylesheet, drawing buffer dari setSize(). Tanpa ini canvas
    // memakai ukuran buffer sebagai ukuran layout dan melebarkan grid di layar sempit.
    const cvs = renderer.domElement;
    cvs.style.display = "block";
    cvs.style.width = "100%";
    cvs.style.height = "100%";
    host.appendChild(cvs);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 6);

    // Warna diambil dari token CSS supaya tema tetap satu sumber.
    const token = (name: string, fallback: string) =>
      getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
    const accent = new THREE.Color(token("--color-accent", "#ff5a1f"));
    const dim = new THREE.Color(token("--color-separator", "#2a302c"));

    const group = new THREE.Group();
    scene.add(group);

    const ico = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.75, 1)),
      new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.9 }),
    );
    group.add(ico);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.15, 2.2, 96),
      new THREE.MeshBasicMaterial({ color: dim, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }),
    );
    ring.rotation.x = Math.PI / 2.6;
    group.add(ring);

    const ring2 = new THREE.Mesh(
      new THREE.RingGeometry(2.45, 2.47, 96),
      new THREE.MeshBasicMaterial({ color: accent, side: THREE.DoubleSide, transparent: true, opacity: 0.35 }),
    );
    ring2.rotation.x = Math.PI / 1.9;
    ring2.rotation.y = 0.5;
    group.add(ring2);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(host);

    let visible = true;
    let raf = 0;
    let last = performance.now();
    let rot = 0;

    const draw = () => {
      group.rotation.y = rot;
      group.rotation.x = Math.sin(rot * 0.7) * 0.18;
      host.dataset.rot = rot.toFixed(3);
      renderer.render(scene, camera);
    };

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      rot += dt * 0.22;
      draw();
      raf = requestAnimationFrame(loop);
    };

    draw();

    if (!reduced) {
      raf = requestAnimationFrame((t) => {
        last = t;
        loop(t);
      });
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        } else if (visible && !raf && !reduced) {
          raf = requestAnimationFrame((t) => {
            last = t;
            loop(t);
          });
        }
      },
      { threshold: 0.05 },
    );
    io.observe(host);

    const onVisibility = () => {
      if (document.hidden && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!document.hidden && !raf && !reduced && visible) {
        raf = requestAnimationFrame((t) => {
          last = t;
          loop(t);
        });
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      io.disconnect();
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
      group.traverse((obj) => {
        const mesh = obj as THREE.Mesh | THREE.LineSegments;
        mesh.geometry?.dispose();
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(material)) material.forEach((m) => m.dispose());
        else material?.dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <figure className="m-0 min-w-0">
      <div
        ref={wrap}
        aria-hidden="true"
        className="aspect-[4/3] w-full min-w-0 overflow-hidden border border-separator bg-surface/40"
      >
        {failed && (
          <div className="flex h-full items-center justify-center p-6 text-center font-mono text-[11px] tracking-[0.08em] text-text-muted uppercase">
            WebGL tidak tersedia di peramban ini
          </div>
        )}
      </div>
      <figcaption className="mt-3 font-mono text-[11px] leading-relaxed tracking-[0.06em] text-text-muted uppercase">
        {aria}
      </figcaption>
    </figure>
  );
}