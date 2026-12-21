/* ==========================================================================
   NutriTrack — Interactive Parametric 3D Body Avatar (Three.js)
   Features: Male/Female anatomy morphing, Current vs Goal physique preview,
   orbit drag + slider rotation, 3D-projected clickable hotspot pins,
   and graceful fallback to generated studio avatar if WebGL is unavailable.
   ========================================================================== */

window.NT_UI.mountAppShell('avatar');

const state = window.NT_API.loadState();
const user = state.user;
const msList = state.measurements;
const latest = msList[msList.length - 1] || { weightKg: user.weightKg, neckCm: 38.5, chestCm: 100.4, waistCm: 80.8, hipsCm: 95.6, shouldersCm: 116.5, armsCm: 34.8, thighsCm: 55.5, calvesCm: 37.2 };
const baseline = msList[0] || latest;

const calc = window.NT_CALC.calcFullProfile({
  gender: user.gender, age: user.age, heightCm: user.heightCm, weightKg: user.weightKg,
  activityLevel: user.activityLevel, goal: user.goal,
  neckCm: latest.neckCm, waistCm: latest.waistCm, hipsCm: latest.hipsCm,
  bodyFatEstimate: user.bodyFatEstimate,
  bodyFatSource: user.bodyFatSource || 'visual'
});

let viewSex = user.gender === 'female' ? 'female' : 'male';
let viewMode = 'current'; // 'current' | 'goal'
let selectedKey = 'waistCm';

const METRICS = [
  { key: 'shouldersCm', label: 'Shoulders', unit: 'cm', pin: 1, tone: 'purple', y: 1.42, x: -0.22 },
  { key: 'chestCm', label: 'Chest', unit: 'cm', pin: 2, tone: 'teal', y: 1.32, x: 0.04 },
  { key: 'armsCm', label: 'Arms', unit: 'cm', pin: 3, tone: 'teal', y: 1.21, x: -0.28 },
  { key: 'waistCm', label: 'Waist', unit: 'cm', pin: 4, tone: 'purple', y: 1.07, x: 0.0 },
  { key: 'hipsCm', label: 'Hips', unit: 'cm', pin: 5, tone: 'purple', y: 0.94, x: 0.14 },
  { key: 'thighsCm', label: 'Thighs', unit: 'cm', pin: 6, tone: 'teal', y: 0.72, x: -0.1 },
  { key: 'calvesCm', label: 'Calves', unit: 'cm' },
  { key: 'neckCm', label: 'Neck', unit: 'cm' },
  { key: 'weightKg', label: 'Weight', unit: 'kg' },
  { key: 'heightCm', label: 'Height', unit: 'cm', fixed: user.heightCm },
  { key: 'bmi', label: 'BMI', unit: '', fixed: calc.bmi },
  { key: 'bodyFat', label: 'Body Fat', unit: '%', fixed: calc.bodyFatPct }
];

function getMetricValue(m, mode = viewMode) {
  if (m.fixed !== undefined) {
    if (m.key === 'bodyFat' && mode === 'goal') return window.NT_CALC.round(Math.max(10, m.fixed - 3.6), 1);
    if (m.key === 'bmi' && mode === 'goal') return window.NT_CALC.calcBMI(user.targetWeightKg, user.heightCm);
    return m.fixed;
  }
  const cur = Number(latest[m.key] || (m.key === 'weightKg' ? user.weightKg : 0));
  if (mode === 'goal') {
    if (m.key === 'waistCm') return window.NT_CALC.round(cur - 4.8, 1);
    if (m.key === 'hipsCm') return window.NT_CALC.round(cur - 2.6, 1);
    if (m.key === 'chestCm') return window.NT_CALC.round(cur + 1.4, 1);
    if (m.key === 'shouldersCm') return window.NT_CALC.round(cur + 1.8, 1);
    if (m.key === 'armsCm') return window.NT_CALC.round(cur + 1.0, 1);
    if (m.key === 'weightKg') return user.targetWeightKg;
  }
  return cur;
}

function renderSidePanels() {
  document.getElementById('avatarModeBadge').textContent = viewMode === 'goal' ? 'Goal Preview' : 'Current';

  document.getElementById('msTileGrid').innerHTML = METRICS.map((m) => {
    const val = getMetricValue(m);
    return `
      <button type="button" class="ms-tile ${m.key === selectedKey ? 'active' : ''}" data-ms-key="${m.key}">
        <div class="flex justify-between items-center">
          <span class="text-xs text-muted">${m.label}</span>
          ${m.pin ? `<span class="badge badge-${m.tone === 'teal' ? 'teal' : 'primary'}" style="padding:1px 6px;font-size:10px;">${m.pin}</span>` : ''}
        </div>
        <div class="fw-700 num mt-1" style="font-size:1.05rem;">${val}${m.unit ? ' ' + m.unit : ''}</div>
      </button>
    `;
  }).join('');

  document.querySelectorAll('[data-ms-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedKey = btn.dataset.msKey;
      renderSidePanels();
      updateCallout();
      updateHotspotUI();
    });
  });

  // Comparison table
  document.getElementById('compareDates').textContent = `${baseline.date} → ${latest.date}`;
  const rows = [
    { key: 'weightKg', label: 'Weight', unit: 'kg', goodNeg: true },
    { key: 'waistCm', label: 'Waist', unit: 'cm', goodNeg: true },
    { key: 'chestCm', label: 'Chest', unit: 'cm', goodNeg: false },
    { key: 'armsCm', label: 'Arms', unit: 'cm', goodNeg: false },
    { key: 'shouldersCm', label: 'Shoulders', unit: 'cm', goodNeg: false }
  ];
  document.getElementById('compareBody').innerHTML = rows.map((r) => {
    const b = Number(baseline[r.key] || 0);
    const c = Number(latest[r.key] || 0);
    const d = window.NT_CALC.round(c - b, 1);
    const positive = r.goodNeg ? d <= 0 : d >= 0;
    return `
      <tr>
        <td class="fw-600">${r.label}</td>
        <td class="num text-muted">${b} ${r.unit}</td>
        <td class="num fw-600">${c} ${r.unit}</td>
        <td><span class="badge ${positive ? 'badge-success-solid' : 'badge-warning'}">${d > 0 ? '+' : ''}${d} ${r.unit}</span></td>
      </tr>
    `;
  }).join('');

  // Timeline
  document.getElementById('timelineList').innerHTML = [...msList].reverse().slice(0, 4).map((entry) => `
    <div class="timeline-item">
      <div>
        <div class="text-xs fw-600 text-primary">${entry.date} — ${entry.weightKg} kg</div>
        <div class="text-xs text-muted mt-1">${window.NT_UI.escapeHTML(entry.notes || 'Measurement recorded')} • Waist ${entry.waistCm || '—'} cm</div>
      </div>
    </div>
  `).join('');

  updateCallout();
}

function updateCallout() {
  const m = METRICS.find((x) => x.key === selectedKey) || METRICS[3];
  const cur = getMetricValue(m, 'current');
  const base = Number(baseline[m.key] || cur);
  const target = getMetricValue(m, 'goal');
  const callout = document.getElementById('avatarCallout');
  const delta = viewMode === 'goal' ? window.NT_CALC.round(target - cur, 1) : window.NT_CALC.round(cur - base, 1);
  callout.innerHTML = `
    <div class="text-xs" style="color:#a6b0c3;">${viewMode === 'goal' ? 'Goal' : 'Selected'}: ${m.label}</div>
    <div class="flex items-center justify-between gap-3 mt-1">
      <span class="fw-700 num" style="font-size:1.1rem;">${viewMode === 'goal' ? target : cur}${m.unit ? ' ' + m.unit : ''}</span>
      <span class="badge badge-success-solid">${delta > 0 ? '+' : ''}${delta}${m.unit}</span>
    </div>
  `;
}

// Render interactive hotspot pins container
const hotspotHost = document.getElementById('avatarHotspots');
let pinCoords = {}; // Updated by Three.js projection or fallback percent coords

function buildHotspotDOM() {
  hotspotHost.innerHTML = METRICS.filter((m) => m.pin).map((m) => `
    <button type="button" class="avatar-hotspot ${m.tone === 'teal' ? 'teal' : ''} ${m.key === selectedKey ? 'active' : ''}"
            data-pin-key="${m.key}" aria-label="Inspect ${m.label}">${m.pin}</button>
  `).join('');
  hotspotHost.querySelectorAll('[data-pin-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedKey = btn.dataset.pinKey;
      renderSidePanels();
      updateHotspotUI();
    });
  });
}

function updateHotspotUI() {
  hotspotHost.querySelectorAll('[data-pin-key]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.pinKey === selectedKey);
  });
}

function positionFallbackHotspots() {
  const map = {
    shouldersCm: [40, 25], chestCm: [52, 31], armsCm: [33, 39],
    waistCm: [50, 46], hipsCm: [57, 54], thighsCm: [44, 67]
  };
  hotspotHost.querySelectorAll('[data-pin-key]').forEach((btn) => {
    const [xp, yp] = map[btn.dataset.pinKey] || [50, 50];
    btn.style.left = `${xp}%`;
    btn.style.top = `${yp}%`;
  });
}

buildHotspotDOM();
renderSidePanels();

// ---------- Three.js Realistic Parametric Human Avatar ----------
let avatarGroup = null;
let updateBodyMorph = () => {};

async function initThreeAvatar() {
  try {
    const THREE = await import('three');
    const host = document.getElementById('avatarCanvasHost');
    const width = host.clientWidth || 520;
    const height = host.clientHeight || 450;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    camera.position.set(0, 1.05, 3.35);
    camera.lookAt(0, 0.96, 0);

    // Studio Midnight Aurora Rim Lighting
    scene.add(new THREE.AmbientLight(0xdce6ff, 0.65));
    const keyLight = new THREE.DirectionalLight(0xfff1e4, 1.65);
    keyLight.position.set(2.5, 4.0, 3.0);
    scene.add(keyLight);

    const rimLeft = new THREE.DirectionalLight(0xa78bfa, 1.15);
    rimLeft.position.set(-2.8, 2.2, -1.8);
    scene.add(rimLeft);

    const rimRight = new THREE.DirectionalLight(0x62d6c5, 0.95);
    rimRight.position.set(2.8, 1.6, -2.0);
    scene.add(rimRight);

    // Pedestal ring
    const pedGeo = new THREE.CylinderGeometry(0.68, 0.74, 0.04, 48);
    const pedMat = new THREE.MeshStandardMaterial({ color: 0x1c2536, metalness: 0.45, roughness: 0.35 });
    const ped = new THREE.Mesh(pedGeo, pedMat);
    ped.position.y = -0.02;
    scene.add(ped);

    const ringGeo = new THREE.TorusGeometry(0.68, 0.009, 12, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.55 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.005;
    scene.add(ring);

    // Materials
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xc89572,
      roughness: 0.52,
      metalness: 0.05
    });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x1b1d26, roughness: 0.8 });
    const shortMat = new THREE.MeshStandardMaterial({ color: 0x141822, roughness: 0.65, metalness: 0.08 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0xa78bfa, roughness: 0.4, metalness: 0.3, emissive: 0x3b2a73, emissiveIntensity: 0.4 });

    avatarGroup = new THREE.Group();
    scene.add(avatarGroup);

    const buildBody = () => {
      while (avatarGroup.children.length) avatarGroup.remove(avatarGroup.children[0]);

      const isFem = viewSex === 'female';
      const isGoal = viewMode === 'goal';
      const presets = (window.NT_CONFIG.BODY_FAT_PRESETS && window.NT_CONFIG.BODY_FAT_PRESETS[isFem ? 'female' : 'male']) || [];
      const activePreset = presets.find((p) => p.id === user.bodyTypeId) || presets[1];
      const useVisual = (user.bodyFatSource || 'visual') === 'visual' && activePreset;
      const waistScale = isGoal ? 0.88 : (useVisual ? activePreset.waistScale : Math.max(0.84, Math.min(1.28, (latest.waistCm || 81) / 81)));
      const chestScale = isGoal ? 1.06 : (useVisual ? activePreset.chestScale : Math.max(0.88, Math.min(1.22, (latest.chestCm || 100) / 100)));
      const shoulderW = isFem ? 0.195 : (isGoal ? 0.24 : 0.228);
      const hipBase = isFem ? 0.17 : 0.142;
      const hipW = hipBase * (isGoal ? 0.95 : (useVisual ? activePreset.hipScale : 1.0));

      // Sculpted torso via LatheGeometry (smooth organic waist-to-chest curve!)
      const torsoPts = [
        new THREE.Vector2(0.01, 0.86),
        new THREE.Vector2(hipW * waistScale * 0.96, 0.89),
        new THREE.Vector2(hipW * waistScale, 0.96),
        new THREE.Vector2((isFem ? 0.118 : 0.132) * waistScale, 1.07),
        new THREE.Vector2((isFem ? 0.132 : 0.148) * chestScale, 1.21),
        new THREE.Vector2((isFem ? 0.155 : 0.188) * chestScale, 1.35),
        new THREE.Vector2(isFem ? 0.145 : 0.172, 1.43),
        new THREE.Vector2(0.068, 1.47),
        new THREE.Vector2(0.062, 1.54)
      ];
      const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoPts, 36), skinMat);
      torso.scale.set(1.06, 1, isFem ? 0.72 : 0.76);
      avatarGroup.add(torso);

      // Athletic Fitted Shorts
      const shortPts = [
        new THREE.Vector2(hipW * waistScale * 1.01, 0.86),
        new THREE.Vector2(hipW * waistScale * 1.04, 0.97),
        new THREE.Vector2((isFem ? 0.125 : 0.137) * waistScale, 1.02)
      ];
      const shorts = new THREE.Mesh(new THREE.LatheGeometry(shortPts, 32), shortMat);
      shorts.scale.set(1.07, 1, isFem ? 0.74 : 0.78);
      avatarGroup.add(shorts);

      // Waistband subtle accent
      const band = new THREE.Mesh(new THREE.TorusGeometry((isFem ? 0.125 : 0.136) * waistScale, 0.008, 10, 36), accentMat);
      band.rotation.x = Math.PI / 2;
      band.scale.set(1.07, isFem ? 0.75 : 0.78, 1);
      band.position.y = 1.015;
      avatarGroup.add(band);

      // Head & Hair
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.118, 32, 24), skinMat);
      head.scale.set(0.86, 1.06, 0.94);
      head.position.y = 1.65;
      avatarGroup.add(head);

      const hair = new THREE.Mesh(new THREE.SphereGeometry(0.122, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.54), hairMat);
      hair.scale.set(0.88, 1.04, 0.98);
      hair.position.set(0, 1.665, -0.01);
      avatarGroup.add(hair);

      // Optional fitted athletic top for Female mode
      if (isFem) {
        const topPts = [
          new THREE.Vector2(0.128 * chestScale, 1.19),
          new THREE.Vector2(0.158 * chestScale, 1.32),
          new THREE.Vector2(0.148, 1.38)
        ];
        const top = new THREE.Mesh(new THREE.LatheGeometry(topPts, 32), shortMat);
        top.scale.set(1.08, 1, 0.76);
        avatarGroup.add(top);
      }

      // Shoulders + Arms + Hands
      [-1, 1].forEach((side) => {
        const sh = new THREE.Mesh(new THREE.SphereGeometry(isFem ? 0.056 : 0.068, 22, 18), skinMat);
        sh.position.set(side * shoulderW, 1.39, 0);
        avatarGroup.add(sh);

        const upperArm = new THREE.Mesh(new THREE.CapsuleGeometry(isFem ? 0.04 : 0.048 * (isGoal ? 1.08 : 1), 0.22, 10, 18), skinMat);
        upperArm.position.set(side * (shoulderW + 0.032), 1.23, 0);
        upperArm.rotation.z = side * 0.13;
        avatarGroup.add(upperArm);

        const foreArm = new THREE.Mesh(new THREE.CapsuleGeometry(isFem ? 0.031 : 0.036, 0.21, 10, 18), skinMat);
        foreArm.position.set(side * (shoulderW + 0.062), 0.99, 0.02);
        foreArm.rotation.z = side * 0.06;
        foreArm.rotation.x = -0.1;
        avatarGroup.add(foreArm);

        const hand = new THREE.Mesh(new THREE.SphereGeometry(0.032, 14, 12), skinMat);
        hand.scale.set(0.85, 1.3, 0.65);
        hand.position.set(side * (shoulderW + 0.072), 0.84, 0.04);
        avatarGroup.add(hand);

        // Shorts leg cuff
        const legTopX = side * (isFem ? 0.095 : 0.09);
        const legShort = new THREE.Mesh(new THREE.CylinderGeometry(0.078 * waistScale, 0.072 * waistScale, 0.17, 24), shortMat);
        legShort.position.set(legTopX, 0.80, 0);
        avatarGroup.add(legShort);

        // Thigh
        const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(isFem ? 0.064 : 0.062 * waistScale, 0.27, 12, 20), skinMat);
        thigh.position.set(legTopX, 0.64, 0);
        avatarGroup.add(thigh);

        // Calf
        const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.28, 12, 18), skinMat);
        calf.position.set(legTopX + side * 0.006, 0.28, -0.01);
        avatarGroup.add(calf);

        // Foot
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.048, 0.18), skinMat);
        foot.position.set(legTopX + side * 0.008, 0.025, 0.045);
        avatarGroup.add(foot);
      });
    };

    buildBody();
    updateBodyMorph = buildBody;

    // Project 3D anchor points to hotspot overlay buttons
    const tmpVec = new THREE.Vector3();
    function projectHotspots() {
      const rect = renderer.domElement.getBoundingClientRect();
      METRICS.filter((m) => m.pin).forEach((m) => {
        const el = hotspotHost.querySelector(`[data-pin-key="${m.key}"]`);
        if (!el) return;
        tmpVec.set(m.x, m.y, 0.14);
        tmpVec.applyMatrix4(avatarGroup.matrixWorld);
        tmpVec.project(camera);
        const x = (tmpVec.x * 0.5 + 0.5) * rect.width;
        const y = (-tmpVec.y * 0.5 + 0.5) * rect.height;
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
      });
    }

    // Drag to rotate + slider sync
    let isDragging = false, lastX = 0, targetRot = 0, currentRot = 0;
    const slider = document.getElementById('rotateSlider');

    renderer.domElement.addEventListener('pointerdown', (e) => { isDragging = true; lastX = e.clientX; });
    window.addEventListener('pointerup', () => { isDragging = false; });
    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      targetRot += (e.clientX - lastX) * 0.01;
      lastX = e.clientX;
      slider.value = Math.round(((targetRot * 180) / Math.PI) % 180);
    });
    slider.addEventListener('input', () => {
      targetRot = (Number(slider.value) * Math.PI) / 180;
    });
    document.getElementById('resetViewBtn').addEventListener('click', () => {
      targetRot = 0;
      slider.value = 0;
    });

    window.addEventListener('resize', () => {
      const w = host.clientWidth || 520;
      const h = host.clientHeight || 450;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });

    function animate() {
      requestAnimationFrame(animate);
      currentRot += (targetRot - currentRot) * 0.12;
      avatarGroup.rotation.y = currentRot;
      avatarGroup.updateMatrixWorld();
      renderer.render(scene, camera);
      projectHotspots();
    }
    animate();
  } catch (err) {
    // Graceful fallback if offline or WebGL disabled
    document.getElementById('avatarFallbackImg').classList.remove('hidden');
    positionFallbackHotspots();
  }
}

// Toggle controls
document.querySelectorAll('[data-sex]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-sex]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    viewSex = btn.dataset.sex;
    updateBodyMorph();
  });
});

document.querySelectorAll('[data-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-mode]').forEach((b) => b.classList.remove('active', 'teal'));
    btn.classList.add('active', 'teal');
    viewMode = btn.dataset.mode;
    updateBodyMorph();
    renderSidePanels();
  });
});

initThreeAvatar();
