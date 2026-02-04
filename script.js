document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-journey-btn');
    const introScreen = document.getElementById('intro-screen');
    const loadingOverlay = document.getElementById('loading-overlay');
    const progressFill = document.getElementById('progress-fill');
    const loadingText = document.getElementById('loading-text');
    const impactTextScreen = document.getElementById('impact-text-screen');
    const audio = document.getElementById('truth-audio');

    if (startBtn) {
        startBtn.addEventListener('click', () => {
            
            // 1. Toca o Áudio
            if (audio) {
                audio.volume = 0.5;
                audio.play().catch(e => console.log("Audio error:", e));
            }

            // 2. Troca Tela
            introScreen.style.display = 'none';
            loadingOverlay.style.display = 'flex';

            // 3. Animação da Barra de Progresso
            let width = 0;
            const interval = setInterval(() => {
                if (width >= 100) {
                    clearInterval(interval);
                    // Quando chega em 100%, espera um pouco e mostra o texto
                    setTimeout(() => {
                        loadingOverlay.style.display = 'none';
                        impactTextScreen.style.display = 'flex';
                    }, 500);
                } else {
                    width++; 
                    progressFill.style.width = width + '%';
                    
                    // Efeito visual: muda o texto aleatoriamente
                    if(width === 30) loadingText.innerText = "DESCRIPTOGRAFANDO DADOS...";
                    if(width === 60) loadingText.innerText = "ESTABELECENDO CONEXÃO SEGURA...";
                    if(width === 90) loadingText.innerText = "BEM-VINDO AO DESPERTA...";
                }
            }, 40); // Velocidade do carregamento (quanto menor, mais rápido)
        });
    }
});