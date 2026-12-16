const viewer = document.getElementById('viewer');
const resetBtn = document.getElementById('reset-camera');

const initialOrbit = viewer.getAttribute('camera-orbit') || 'auto auto auto';
const initialTarget = viewer.getAttribute('camera-target') || 'auto auto auto';
const initialFov = viewer.getAttribute('field-of-view') || 'auto';

resetBtn.addEventListener('click', () => {
  viewer.cameraOrbit = initialOrbit;
  viewer.cameraTarget = initialTarget;
  viewer.fieldOfView = initialFov;
  viewer.resetTurntableRotation();
});