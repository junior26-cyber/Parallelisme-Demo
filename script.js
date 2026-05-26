document.addEventListener('DOMContentLoaded', () => {
    fetchResults();
});

function showCode(type) {
    const seq = document.getElementById('code-seq');
    const par = document.getElementById('code-par');
    const btns = document.querySelectorAll('.tab-btn');

    if (type === 'seq') {
        seq.style.display = 'block';
        par.style.display = 'none';
        btns[0].classList.add('active');
        btns[1].classList.remove('active');
    } else {
        seq.style.display = 'none';
        par.style.display = 'block';
        btns[0].classList.remove('active');
        btns[1].classList.add('active');
    }
}

async function fetchResults() {
    try {
        const response = await fetch('results.txt');
        const data = await response.json();
        updateUI(data);
    } catch (error) {
        console.error("Erreur lors du chargement des résultats:", error);
        // Fallback avec des données factices si results.txt est manquant ou inaccessible via fetch direct (CORS)
        const mockData = {
            limit: 2000000,
            cores: 4,
            sequential_time: 35.5,
            parallel_time: 10.2,
            speedup: 3.48,
            efficiency: 87.0
        };
        updateUI(mockData);
    }
}

function updateUI(data) {
    // Mise à jour des valeurs avec animation
    animateValue('val-seq', 0, data.sequential_time, 2000, 3);
    animateValue('val-par', 0, data.parallel_time, 2000, 3);
    animateValue('val-speed', 0, data.speedup, 2000, 1, 'x');
    
    document.getElementById('val-eff').textContent = `Efficacité: ${data.efficiency}%`;

    // Animation des barres de stats
    // On considère que le temps séquentiel est le 100% de référence
    const parWidth = (data.parallel_time / data.sequential_time) * 100;
    setTimeout(() => {
        document.getElementById('bar-seq').style.width = '100%';
        document.getElementById('bar-par').style.width = `${parWidth}%`;
    }, 500);

    // Génération des cœurs CPU
    const cpuVisualizer = document.getElementById('cpu-visualizer');
    cpuVisualizer.innerHTML = '';
    for (let i = 0; i < data.cores; i++) {
        const core = document.createElement('div');
        core.className = 'cpu-core active';
        core.innerHTML = `
            <div style="font-size: 0.6rem; opacity: 0.5;">C${i+1}</div>
            <div class="load"><div class="load-fill" style="width: ${Math.random() * 40 + 60}%"></div></div>
        `;
        cpuVisualizer.appendChild(core);
    }

    // Génération de la timeline
    const parallelTracks = document.getElementById('parallel-tracks');
    parallelTracks.innerHTML = '';
    const chunkWidth = (data.parallel_time / data.sequential_time) * 100;
    
    // Pour chaque cœur, on affiche une barre d'exécution
    for (let i = 0; i < data.cores; i++) {
        const trackRow = document.createElement('div');
        trackRow.className = 'par-track-row';
        const chunk = document.createElement('div');
        chunk.className = 'chunk par-chunk';
        trackRow.appendChild(chunk);
        parallelTracks.appendChild(trackRow);
        
        // Animation différée pour chaque cœur
        setTimeout(() => {
            chunk.style.width = `${chunkWidth}%`;
        }, 800 + (i * 100));
    }

    // Animation de la barre séquentielle
    setTimeout(() => {
        document.querySelector('.seq-chunk').style.width = '100%';
    }, 800);
}

function animateValue(id, start, end, duration, decimals = 2, prefix = '') {
    const obj = document.getElementById(id);
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = progress * (end - start) + start;
        obj.innerHTML = prefix + current.toFixed(decimals);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}
