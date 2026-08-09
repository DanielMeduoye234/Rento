import { Injectable, ElementRef, NgZone } from '@angular/core';
import * as THREE from 'three';
import { HouseProperty, RoomNode, SEEDED_HOUSES } from '@rento/shared';

export interface HouseSceneOptions {
  enableTerrain?: boolean;
  materialShell?: string;
  lightingPreset?: string;
  explodedView?: boolean;
  onRoomSelect?: (roomId: string) => void;
}

@Injectable({
  providedIn: 'root'
})
export class ThreeEngineService {
  private isBrowser: boolean;

  constructor(private ngZone: NgZone) {
    this.isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';
  }

  public isWebGLAvailable(): boolean {
    if (!this.isBrowser) return false;
    try {
      const canvas = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    } catch {
      return false;
    }
  }

  public createHouseScene(
    container: HTMLElement,
    house: HouseProperty,
    initialRoomId: string = 'r_foyer',
    options: HouseSceneOptions = {}
  ) {
    if (!this.isBrowser || !this.isWebGLAvailable()) {
      return null;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = null;
    scene.fog = null;

    // Camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    
    // Find active room node
    let activeRoom = house.rooms.find(r => r.id === initialRoomId) || house.rooms[0];
    
    const currentCamPos = new THREE.Vector3(activeRoom.cameraPos.x, activeRoom.cameraPos.y, activeRoom.cameraPos.z);
    const currentCamTarget = new THREE.Vector3(activeRoom.cameraTarget.x, activeRoom.cameraTarget.y, activeRoom.cameraTarget.z);
    
    camera.position.copy(currentCamPos);
    camera.lookAt(currentCamTarget);

    // Target vectors for smooth interpolation
    const targetCamPos = currentCamPos.clone();
    const targetCamLookAt = currentCamTarget.clone();
    const actualCamLookAt = currentCamTarget.clone();
    const pointerOffset = new THREE.Vector2();
    const targetCameraPosition = new THREE.Vector3();

    // WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.setAttribute('tabindex', '-1');

    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.2);
    sunLight.position.set(12, 25, 12);
    sunLight.castShadow = true;
    scene.add(sunLight);

    const roomPointLight = new THREE.PointLight(0xffffff, 3.0, 20);
    roomPointLight.position.set(0, 4, 0);
    scene.add(roomPointLight);

    // House 3D Architecture Group
    const houseGroup = new THREE.Group();
    scene.add(houseGroup);

    // Color theme based on category
    let primaryColor = 0x38bdf8; // default sky blue
    let emissiveColor = 0x0284c7;

    if (house.category === 'cliffside-villa') {
      primaryColor = 0x38bdf8; // Pacific ocean cyan
      emissiveColor = 0x0284c7;
    } else if (house.category === 'glass-sanctuary') {
      primaryColor = 0x34d399; // Alpine aurora mint
      emissiveColor = 0x059669;
    } else if (house.category === 'desert-oasis') {
      primaryColor = 0xfbbf24; // Solar amber / desert gold
      emissiveColor = 0xd97706;
    } else if (house.category === 'overwater-sanctuary') {
      primaryColor = 0x22d3ee; // Turquoise lagoon cyan
      emissiveColor = 0x0891b2;
    } else if (house.category === 'sky-penthouse') {
      primaryColor = 0xc084fc; // Twilight violet / gold
      emissiveColor = 0x9333ea;
    }

    // 1. Category Environment Base / Foundation
    let waterMesh: THREE.Mesh | null = null;

    if (house.category === 'overwater-sanctuary') {
      // Overwater Lagoon Water Plane
      const oceanGeo = new THREE.PlaneGeometry(60, 60);
      const oceanMat = new THREE.MeshStandardMaterial({
        color: 0x0891b2,
        roughness: 0.1,
        metalness: 0.9,
        transparent: true,
        opacity: 0.25
      });
      waterMesh = new THREE.Mesh(oceanGeo, oceanMat);
      waterMesh.rotation.x = -Math.PI / 2;
      waterMesh.position.y = -1.5;
      houseGroup.add(waterMesh);

      // Teak Stilts Pilings
      for (let x = -10; x <= 10; x += 5) {
        for (let z = -10; z <= 10; z += 5) {
          const stiltGeo = new THREE.CylinderGeometry(0.15, 0.15, 3, 8);
          const stiltMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
          const stilt = new THREE.Mesh(stiltGeo, stiltMat);
          stilt.position.set(x, -1.5, z);
          houseGroup.add(stilt);
        }
      }
    } else if (house.category === 'sky-penthouse') {
      // Skyscraper Structural Core & Crown Columns
      const towerGeo = new THREE.BoxGeometry(30, 2, 30);
      const towerMat = new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.5, transparent: true, opacity: 0.1 });
      const tower = new THREE.Mesh(towerGeo, towerMat);
      tower.position.y = -1.0;
      houseGroup.add(tower);
    } else if (house.category === 'desert-oasis') {
      // Desert Monolith Sandstone Blocks
      for (const pos of [{x: -8, z: -6}, {x: 8, z: 6}, {x: -9, z: 5}, {x: 9, z: -7}]) {
        const monolithGeo = new THREE.DodecahedronGeometry(2.5 + Math.random(), 1);
        const monolithMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.9, transparent: true, opacity: 0.15 });
        const monolith = new THREE.Mesh(monolithGeo, monolithMat);
        monolith.position.set(pos.x, 0, pos.z);
        houseGroup.add(monolith);
      }
    } else {
      // General Architectural Foundation Slab
      const slabGeo = new THREE.BoxGeometry(32, 0.4, 32);
      const slabMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, transparent: true, opacity: 0.04 });
      const slab = new THREE.Mesh(slabGeo, slabMat);
      slab.position.y = -0.5;
      houseGroup.add(slab);
    }

    // 2. Dynamic Room Volumes for Every Room in house.rooms
    const roomMeshesMap = new Map<string, THREE.Mesh>();

    for (const room of house.rooms) {
      let roomGeo: THREE.BufferGeometry;
      const isDome = room.type === 'skydeck' || (house.category === 'glass-sanctuary' && (room.type as string) === 'living');

      if (isDome) {
        roomGeo = new THREE.SphereGeometry(4, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2);
      } else if (room.type === 'foyer') {
        roomGeo = new THREE.BoxGeometry(5, 3.5, 5);
      } else if (room.type === 'living') {
        roomGeo = new THREE.BoxGeometry(8, 4.5, 7);
      } else if (room.type === 'master-suite') {
        roomGeo = new THREE.BoxGeometry(6.5, 4, 6);
      } else if (room.type === 'sauna') {
        roomGeo = new THREE.CylinderGeometry(3, 3, 3.5, 16);
      } else if (room.type === 'pool') {
        roomGeo = new THREE.BoxGeometry(8, 0.4, 7);
      } else {
        roomGeo = new THREE.BoxGeometry(5.5, 3.8, 5.5);
      }

      const isCurrentActive = room.id === activeRoom.id;
      const roomMat = new THREE.MeshPhysicalMaterial({
        color: isCurrentActive ? primaryColor : 0xffffff,
        emissive: isCurrentActive ? primaryColor : 0x000000,
        emissiveIntensity: isCurrentActive ? 0.4 : 0,
        transmission: 0.9,
        transparent: true,
        opacity: isCurrentActive ? 0.25 : 0.08,
        wireframe: true
      });

      const roomMesh = new THREE.Mesh(roomGeo, roomMat);
      roomMesh.position.set(room.cameraPos.x, room.cameraPos.y - 1.2, room.cameraPos.z);
      roomMesh.userData = { roomId: room.id, roomName: room.name };
      houseGroup.add(roomMesh);
      roomMeshesMap.set(room.id, roomMesh);

      // Room Center Beacon Light
      const beaconLight = new THREE.PointLight(primaryColor, isCurrentActive ? 2.5 : 0.5, 12);
      beaconLight.position.set(room.cameraPos.x, room.cameraPos.y, room.cameraPos.z);
      houseGroup.add(beaconLight);
    }

    // 3. 3D Connecting Flow Passage Tubes Between Rooms
    const passageGroup = new THREE.Group();
    scene.add(passageGroup);

    const visitedPassages = new Set<string>();
    for (const r of house.rooms) {
      for (const hs of r.hotspots) {
        const passageKey = [r.id, hs.targetRoomId].sort().join('--');
        if (visitedPassages.has(passageKey)) continue;
        visitedPassages.add(passageKey);

        const targetRoom = house.rooms.find(target => target.id === hs.targetRoomId);
        if (!targetRoom) continue;

        const startVec = new THREE.Vector3(r.cameraPos.x, r.cameraPos.y - 0.5, r.cameraPos.z);
        const endVec = new THREE.Vector3(targetRoom.cameraPos.x, targetRoom.cameraPos.y - 0.5, targetRoom.cameraPos.z);

        const distance = startVec.distanceTo(endVec);
        if (distance < 0.1) continue;

        const tubeGeo = new THREE.CylinderGeometry(0.08, 0.08, distance, 8);
        const tubeMat = new THREE.MeshStandardMaterial({
          color: primaryColor,
          emissive: emissiveColor,
          emissiveIntensity: 0.6,
          transparent: true,
          opacity: 0.6
        });
        const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);

        // Position and orient tube along vector connecting rooms
        const midPoint = new THREE.Vector3().addVectors(startVec, endVec).multiplyScalar(0.5);
        tubeMesh.position.copy(midPoint);
        tubeMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3().subVectors(endVec, startVec).normalize());

        passageGroup.add(tubeMesh);
      }
    }

    // Hotspot Portals Group
    const hotspotsGroup = new THREE.Group();
    scene.add(hotspotsGroup);

    const rebuildHotspots = (room: RoomNode) => {
      // Clear old hotspots
      while (hotspotsGroup.children.length > 0) {
        hotspotsGroup.remove(hotspotsGroup.children[0]);
      }

      // Update room volume highlighting
      roomMeshesMap.forEach((mesh, rId) => {
        const active = rId === room.id;
        const mat = mesh.material as THREE.MeshPhysicalMaterial;
        mat.color.setHex(active ? primaryColor : 0xffffff);
        mat.emissive.setHex(active ? primaryColor : 0x000000);
        mat.emissiveIntensity = active ? 0.45 : 0;
        mat.opacity = active ? 0.28 : 0.08;
      });

      for (const hs of room.hotspots) {
        const ringGeo = new THREE.TorusGeometry(0.6, 0.09, 16, 32);
        const ringMat = new THREE.MeshStandardMaterial({
          color: primaryColor,
          emissive: primaryColor,
          emissiveIntensity: 0.9,
          roughness: 0.2
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.position.set(hs.pos.x, hs.pos.y, hs.pos.z);
        ringMesh.userData = { targetRoomId: hs.targetRoomId, label: hs.label };
        hotspotsGroup.add(ringMesh);
      }
    };

    rebuildHotspots(activeRoom);

    // Raycaster for clicking 3D hotspots
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onCanvasClick = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects([...hotspotsGroup.children, ...houseGroup.children]);

      if (intersects.length > 0) {
        const clickedObj = intersects[0].object;
        const targetRoomId = clickedObj.userData['targetRoomId'] || clickedObj.userData['roomId'];
        if (targetRoomId && options.onRoomSelect) {
          options.onRoomSelect(targetRoomId);
        }
      }
    };

    renderer.domElement.addEventListener('click', onCanvasClick);

    const onPointerMove = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects([...hotspotsGroup.children, ...houseGroup.children]);
      const isInteractive = intersects.some(i => i.object.userData['targetRoomId'] || i.object.userData['roomId']);
      renderer.domElement.style.cursor = isInteractive ? 'pointer' : 'move';
      if (event.pointerType !== 'mouse') return;
      pointerOffset.set(
        THREE.MathUtils.clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5),
        THREE.MathUtils.clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5)
      );
    };

    const onPointerLeave = () => {
      pointerOffset.set(0, 0);
      renderer.domElement.style.cursor = 'move';
    };
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      this.ngZone.runOutsideAngular(() => {
        const elapsedTime = clock.getElapsedTime();

        // Smooth camera glide interpolation (LERP)
        targetCameraPosition.copy(targetCamPos).add(new THREE.Vector3(pointerOffset.x * 0.55, -pointerOffset.y * 0.32, 0));
        camera.position.lerp(targetCameraPosition, 0.05);
        actualCamLookAt.lerp(targetCamLookAt, 0.05);
        camera.lookAt(actualCamLookAt);

        // Water wave animation
        if (waterMesh) {
          waterMesh.position.y = -1.5 + Math.sin(elapsedTime * 2) * 0.04;
        }

        // Rotate hotspots
        hotspotsGroup.children.forEach(h => {
          h.rotation.y = elapsedTime * 2;
        });

        renderer.render(scene, camera);
        animationFrameId = requestAnimationFrame(animate);
      });
    };

    animate();

    // Resize Handler
    const onWindowResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', onWindowResize);
    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onWindowResize) : null;
    resizeObserver?.observe(container);

    return {
      scene,
      camera,
      renderer,
      transitionToRoom: (roomId: string) => {
        const room = house.rooms.find(r => r.id === roomId);
        if (room) {
          activeRoom = room;
          targetCamPos.set(room.cameraPos.x, room.cameraPos.y, room.cameraPos.z);
          targetCamLookAt.set(room.cameraTarget.x, room.cameraTarget.y, room.cameraTarget.z);
          rebuildHotspots(room);
        }
      },
      destroy: () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('resize', onWindowResize);
        resizeObserver?.disconnect();
        renderer.domElement.removeEventListener('click', onCanvasClick);
        renderer.domElement.removeEventListener('pointermove', onPointerMove);
        renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
        scene.traverse(object => {
          if (!(object instanceof THREE.Mesh)) return;
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach(material => material.dispose());
        });
        renderer.dispose();
        renderer.forceContextLoss();
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }

  // Pod scene helper accepting specific house property
  public createPodScene(container: HTMLElement, options: any = {}, house?: HouseProperty) {
    const h = house || SEEDED_HOUSES[0];
    return this.createHouseScene(container, h, h.rooms[0]?.id || 'r_foyer', options);
  }
}
