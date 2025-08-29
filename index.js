// Blob morph animation for hero section
document.addEventListener("DOMContentLoaded", () => {
  const blob = document.querySelector(".hero-blob-bg path");
  if (!blob) return;

  // Array of blob shapes (d attribute values)
  const shapes = [
    // Original
    "M46.1,-56.3C56.9,-46,60.7,-28.7,66.1,-9.9C71.5,8.9,78.4,29.1,71.4,41.1C64.3,53.2,43.3,57.1,25,60.1C6.6,63.2,-8.9,65.3,-22.1,60.6C-35.3,55.8,-46,44.3,-52.9,31.1C-59.9,17.9,-63.1,3.1,-60.8,-10.8C-58.5,-24.8,-50.6,-37.9,-39.6,-48.1C-28.5,-58.4,-14.3,-65.7,1.7,-67.8C17.7,-69.8,35.4,-66.5,46.1,-56.3Z",
    // Variant 1
    "M38.1,-54.2C49.2,-44.1,59.7,-34.2,65.2,-21.7C70.7,-9.2,71.2,6,66.2,19.7C61.2,33.4,50.7,45.6,37.2,54.7C23.7,63.8,7.2,69.7,-8.2,71.2C-23.6,72.7,-37.9,69.8,-48.2,60.2C-58.5,50.6,-64.8,34.2,-66.2,18.2C-67.6,2.2,-64.1,-13.4,-57.2,-27.2C-50.3,-41,-39.9,-53,-26.2,-61.2C-12.5,-69.4,4.4,-73.8,20.2,-70.7C36,-67.6,51.1,-57.2,38.1,-54.2Z",
    // Variant 2
    "M41.2,-60.3C54.7,-51.2,66.2,-41.2,70.7,-28.7C75.2,-16.2,72.7,-1.2,67.2,13.2C61.7,27.6,53.2,41.3,41.2,51.2C29.2,61.1,14.6,67.2,0.2,67C-14.2,66.8,-28.4,60.3,-39.2,50.2C-50,40.1,-57.4,26.4,-61.2,12.2C-65,-2,-65.2,-16.7,-59.7,-29.2C-54.2,-41.7,-43,-52,-29.2,-60.2C-15.4,-68.4,0.9,-74.6,16.2,-73.2C31.5,-71.8,46.7,-62.4,41.2,-60.3Z",
    // Variant 3
    "M53.1,-49.2C63.7,-39.1,65.7,-20.6,66.2,-2.2C66.7,16.2,65.7,34.4,56.2,46.2C46.7,58,28.7,63.4,12.2,62.2C-4.3,61,-19.3,53.2,-32.2,43.2C-45.1,33.2,-55.8,21,-61.2,6.2C-66.6,-8.6,-66.7,-25.2,-59.2,-37.2C-51.7,-49.2,-36.7,-56.6,-21.2,-59.2C-5.7,-61.8,10.3,-59.4,26.2,-56.2C42.1,-53,58,-48.3,53.1,-49.2Z",
  ];

  let current = 0;
  let next = 1;
  let progress = 0;
  const duration = 2500; // ms per morph
  let lastTime = null;

  // Interpolate between two path strings
  function morphPaths(pathA, pathB, t) {
    // For simplicity, use discrete switching (SVG path morphing is complex)
    // For smooth morphing, use libraries like flubber or anime.js
    return t < 0.5 ? pathA : pathB;
  }

  function animateBlob(time) {
    if (!lastTime) lastTime = time;
    const dt = time - lastTime;
    progress += dt / duration;
    if (progress >= 1) {
      progress = 0;
      current = next;
      next = (next + 1) % shapes.length;
    }
    blob.setAttribute("d", morphPaths(shapes[current], shapes[next], progress));
    lastTime = time;
    requestAnimationFrame(animateBlob);
  }

  requestAnimationFrame(animateBlob);
});
