document.addEventListener('DOMContentLoaded', () => {
    // --- SETUP ---
    const startBtn = document.getElementById('startBtn');
    const heartVisual = startBtn.querySelector('.heart-shape-visual');
    const textContainer = startBtn.querySelector('.text-container');
    const startScreen = document.getElementById('start-screen');
    const mainScene = document.getElementById('main-scene');
    const floorLine = document.querySelector('.floor-line');
    const fallingDot = document.getElementById('falling-dot');
    const treeContainer = document.getElementById('tree-container');
    const svgPaths = document.querySelectorAll('.svg-animate');
    const leavesCrown = document.getElementById('leaves-crown');
    const finalTextContent = document.getElementById('final-text-content');
    const messageLines = document.querySelectorAll('.msg-line');

    // --- FECHA (AQUÍ PONES TU FECHA) ---
    // Año, Mes (¡recuerda que Enero es 0, Septiembre es 8!), Día
    const startDate = new Date(2024, 7, 2);

    // --- SECUENCIA ---
    startBtn.addEventListener('click', () => {
        heartVisual.classList.add('vanish');
        textContainer.style.opacity = '0';

        setTimeout(() => {
            startScreen.classList.add('hidden');
            mainScene.classList.remove('hidden');
            // Forzar reflujo para reiniciar animaciones CSS si es necesario
            void mainScene.offsetWidth;
            floorLine.classList.add('show');
            fallingDot.classList.add('fall');
        }, 500);
    });

    fallingDot.addEventListener('animationend', () => {
        svgPaths.forEach(path => path.classList.add('draw'));

        setTimeout(() => {
            startLeafGeneration();
        }, 1500);

        setTimeout(() => {
            // Esta clase 'moved-right' ahora se comporta diferente en móvil gracias al CSS
            treeContainer.classList.add('moved-right');
            finalTextContent.classList.add('show');
            messageLines.forEach(line => line.classList.add('show-line'));

            startFloatingLeaves();
        }, 7000);
    });

    // --- GENERACIÓN HOJAS ÁRBOL ---
    function startLeafGeneration() {
        const colors = ['#D92525', '#FF4D4D', '#DC143C', '#FF69B4', '#FFB6C1', '#C71585', '#E91E63'];
        // Ajustamos cantidad según dispositivo (menos en móvil para rendimiento)
        const isMobile = window.innerWidth < 900;
        const totalLeaves = isMobile ? 120 : 200;
        const batchSize = isMobile ? 8 : 15;
        let leavesGenerated = 0;

        function createBatch() {
            for (let i = 0; i < batchSize; i++) {
                if (leavesGenerated >= totalLeaves) break;

                const leaf = document.createElement('div');
                leaf.classList.add('leaf');

                const angle = Math.random() * Math.PI * 2;
                // Radio basado en el tamaño actual del contenedor
                const radius = Math.sqrt(Math.random()) * (treeContainer.offsetWidth / 2 * 0.85);

                // Posición relativa (%)
                const leftPos = 50 + (Math.cos(angle) * radius / treeContainer.offsetWidth * 100);
                const topPos = 40 + (Math.sin(angle) * radius / treeContainer.offsetHeight * 100);

                leaf.style.left = `${leftPos}%`;
                leaf.style.top = `${topPos}%`;
                leaf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                leaf.style.setProperty('--start-rot', `${Math.random() * 360}deg`);
                leaf.style.setProperty('--end-rot', `${Math.random() * 360}deg`);
                leaf.style.animationDelay = `${Math.random() * 1.5}s`;

                leavesCrown.appendChild(leaf);
                leavesGenerated++;
            }

            if (leavesGenerated < totalLeaves) {
                setTimeout(createBatch, 200); // Generación un poco más fluida
            }
        }
        createBatch();
    }

    // --- HOJAS VOLANDO (VIENTO) ---
    function startFloatingLeaves() {
        const colors = ['#D92525', '#FF4D4D', '#DC143C', '#FF69B4'];

        setInterval(() => {
            const leaf = document.createElement('div');
            leaf.classList.add('leaf', 'flying');

            // Nacen en la copa del árbol
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * (treeContainer.offsetWidth / 2 * 0.7);
            const leftPos = 20 + (Math.cos(angle) * radius / treeContainer.offsetWidth * 100);
            const topPos = 15 + (Math.sin(angle) * radius / treeContainer.offsetHeight * 100);

            leaf.style.left = `${leftPos}%`;
            leaf.style.top = `${topPos}%`;
            leaf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

            leavesCrown.appendChild(leaf);

            setTimeout(() => {
                leaf.remove();
            }, 6000);

        }, 1500);
    }

    // --- CONTADOR ---
    function updateTimer() {
        const now = new Date();
        const diff = now - startDate;

        if (diff < 0) {
             document.getElementById('timer').innerText = "¡Pronto celebraremos!";
             return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        // Formato condicional: Si es móvil, quizás quieras saltos de línea, pero flexbox lo maneja bien
        document.getElementById('timer').innerText =
            `${days} días ${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`;
    }

    updateTimer();
    setInterval(updateTimer, 1000);
});