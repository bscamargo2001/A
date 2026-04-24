import React, { useRef, useEffect } from 'react';
import { GLView } from 'expo-gl';
import { Renderer } from 'expo-three';
import * as THREE from 'three';

export default function Mapa3D({ posicion, semillas }) {

  const requestRef = useRef(null);

  const posicionRef = useRef(posicion);
  const semillasRef = useRef(semillas);

  useEffect(() => {
    posicionRef.current = posicion;
  }, [posicion]);

  useEffect(() => {
    semillasRef.current = semillas;
  }, [semillas]);

  const onContextCreate = async (gl) => {

    const { drawingBufferWidth: width, drawingBufferHeight: height } = gl;

    const renderer = new Renderer({ gl });
    renderer.setSize(width, height);
    renderer.setClearColor(0xbfd1e5, 1);

    const scene = new THREE.Scene();

    /* ===== CÁMARA ===== */
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);

    /* ===== LUCES ===== */
    const ambient = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xffffff, 1);
    sun.position.set(10, 20, 10);
    scene.add(sun);

    /* ===== SUELO ===== */
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20),
      new THREE.MeshStandardMaterial({ color: 0x6b8e23 }) // verde tipo cultivo
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    const grid = new THREE.GridHelper(20, 10, 0x333333, 0x888888);
    grid.position.y = 0.01;
    scene.add(grid);

    /* ===== CARRITO ===== */
    const carrito = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.8, 1.2),
      new THREE.MeshStandardMaterial({ color: 0x2c3e50 })
    );
    carrito.position.set(0, 0.4, 0);
    scene.add(carrito);

    let lastPosition = { x: 0, z: 0 };

    /* ===== RASTRO ===== */
    const rastro = [];

    const crearRastro = (x, z) => {
      if (rastro.length > 150) return;

      const punto = new THREE.Mesh(
        new THREE.CircleGeometry(0.1, 8),
        new THREE.MeshBasicMaterial({ color: 0x3e2723 })
      );

      punto.rotation.x = -Math.PI / 2;
      punto.position.set(x, 0.02, z);

      scene.add(punto);
      rastro.push(punto);
    };

    /* ===== PLANTAS REALISTAS ===== */
    const plantas = [];
    const semillasDibujadas = new Set();

    const crearPlanta = (x, z) => {

      const grupo = new THREE.Group();

      // 🌱 tallo
      const tallo = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 1),
        new THREE.MeshStandardMaterial({ color: 0x2e7d32 })
      );

      // 🌿 hoja izquierda
      const hoja1 = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.5, 0.2),
        new THREE.MeshStandardMaterial({ color: 0x4caf50 })
      );
      hoja1.position.set(-0.2, 0.3, 0);
      hoja1.rotation.z = 0.5;

      // 🌿 hoja derecha
      const hoja2 = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.5, 0.2),
        new THREE.MeshStandardMaterial({ color: 0x4caf50 })
      );
      hoja2.position.set(0.2, 0.3, 0);
      hoja2.rotation.z = -0.5;

      grupo.add(tallo);
      grupo.add(hoja1);
      grupo.add(hoja2);

      grupo.position.set(x, 0, z);
      grupo.scale.set(0.1, 0.1, 0.1);

      scene.add(grupo);

      plantas.push({
        mesh: grupo,
        escala: 0.1
      });
    };

    /* ===== LOOP ===== */
    const render = () => {

      requestRef.current = requestAnimationFrame(render);

      const targetX = posicionRef.current.x - 5;
      const targetZ = posicionRef.current.y - 5;

      /* ===== MOVIMIENTO SUAVE ===== */
      carrito.position.x += (targetX - carrito.position.x) * 0.1;
      carrito.position.z += (targetZ - carrito.position.z) * 0.1;

      /* ===== ROTACIÓN ===== */
      const dx = carrito.position.x - lastPosition.x;
      const dz = carrito.position.z - lastPosition.z;

      if (Math.abs(dx) > 0.01 || Math.abs(dz) > 0.01) {
        const angle = Math.atan2(dx, dz);
        carrito.rotation.y = angle;
      }

      lastPosition = {
        x: carrito.position.x,
        z: carrito.position.z
      };

      /* ===== CÁMARA QUE SIGUE ===== */
      camera.position.x = carrito.position.x + 5;
      camera.position.y = 6;
      camera.position.z = carrito.position.z + 5;

      camera.lookAt(carrito.position);

      /* ===== RASTRO ===== */
      crearRastro(carrito.position.x, carrito.position.z);

      /* ===== CREAR PLANTAS ===== */
      semillasRef.current.forEach(s => {
        const key = `${s.x}-${s.y}`;

        if (!semillasDibujadas.has(key)) {
          crearPlanta(s.x - 5, s.y - 5);
          semillasDibujadas.add(key);
        }
      });

      /* ===== CRECIMIENTO ===== */
      plantas.forEach(p => {
        if (p.escala < 1) {
          p.escala += 0.01;
          p.mesh.scale.set(p.escala, p.escala, p.escala);
        }
      });

      renderer.render(scene, camera);
      gl.endFrameEXP();
    };

    render();
  };

  return (
    <GLView
      style={{ width: '100%', height: '100%' }}
      onContextCreate={onContextCreate}
    />
  );
}