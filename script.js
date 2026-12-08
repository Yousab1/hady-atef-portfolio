document.addEventListener('DOMContentLoaded', () => {
  // 1. Concept Render vs CAD Wireframe Switcher
  const archCanvas = document.getElementById('archCanvas');
  const toggleButtons = document.querySelectorAll('.toggle-btn');

  toggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.dataset.view;
      if (mode === 'cad') {
        archCanvas.classList.add('cad-mode');
      } else {
        archCanvas.classList.remove('cad-mode');
      }
    });
  });

  // 2. Copy Contact Info to Clipboard with Toast Feedback
  const toast = document.getElementById('toast');
  let toastTimeout;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast(text);
      }
    });
  });

  // 3. Project Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectBoards = document.querySelectorAll('.project-board');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.dataset.filter;

      projectBoards.forEach((board) => {
        if (category === 'all' || board.dataset.category === category) {
          board.classList.remove('hidden-board');
        } else {
          board.classList.add('hidden-board');
        }
      });
    });
  });

  // 4. Interactive Material Finishes Swatch Selector
  const swatches = document.querySelectorAll('.swatch');
  const selectedMaterialLabel = document.getElementById('selectedMaterial');

  swatches.forEach((swatch) => {
    swatch.addEventListener('click', () => {
      swatches.forEach((s) => s.classList.remove('active'));
      swatch.classList.add('active');
      selectedMaterialLabel.textContent = swatch.dataset.material;
    });
  });

  // 5. Project Detail Sheet Modal
  const modal = document.getElementById('projectModal');
  const closeModalBtn = document.getElementById('closeModal');
  const modalCode = document.getElementById('modalCode');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalBody = document.getElementById('modalBody');

  const projectSheets = {
    school: {
      code: 'PROJECT SHEET 01 • EXTERIOR ARCHITECTURE',
      title: 'Sama Misr School Development',
      subtitle: 'Freelance Exterior Design & Architectural Development',
      body: `
        <p><strong>Scope of Work:</strong> Comprehensive architectural development for an educational facility, balancing functional circulation with institutional identity.</p>
        <ul>
          <li>Produced 2D architectural drawings, elevations, and stair core sections using AutoCAD &amp; Revit.</li>
          <li>Built full 3D exterior massing in SketchUp / 3D Max and rendered daylight perspectives via Lumion.</li>
          <li>Prepared structured architectural presentation boards in Adobe Photoshop.</li>
        </ul>
      `
    },
    interior: {
      code: 'PROJECT SHEET 02 • INTERIOR ARCHITECTURE',
      title: 'Residential Interior Design (90m²)',
      subtitle: 'Modern Neoclassic Residential Project',
      body: `
        <p><strong>Scope of Work:</strong> Complete spatial reconfiguration and interior finishing package for a 90m² apartment.</p>
        <ul>
          <li><strong>Space Optimization:</strong> Maximized flow and visual openness across the open-plan living, dining, and kitchen zones.</li>
          <li><strong>Layered Lighting:</strong> Integrated concealed warm cove lighting, recessed spots, and focal pendant fixtures.</li>
          <li><strong>Materiality:</strong> Curated wood paneling, veined marble surfaces, and Mother of Pearl neutral tones accented with Mystic Navy.</li>
        </ul>
      `
    }
  };

  document.querySelectorAll('[data-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = projectSheets[btn.dataset.project];
      if (!data) return;
      modalCode.textContent = data.code;
      modalTitle.textContent = data.title;
      modalSubtitle.textContent = data.subtitle;
      modalBody.innerHTML = data.body;
      modal.hidden = false;
    });
  });

  closeModalBtn.addEventListener('click', () => {
    modal.hidden = true;
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.hidden = true;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) {
      modal.hidden = true;
    }
  });
});
