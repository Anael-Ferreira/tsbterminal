// modules/map.js - Versão JSON Otimizada com Auto-Sync e SVG Preservado

const MapModule = {
    // Memória dinâmica que substituirá o antigo banco de dados fixo
    regionDatabase: {},

    render: async function(container) {
        // Renderiza a tela de carregamento tático do satélite
        container.innerHTML = `<p style="color: var(--terminal-green); font-family: monospace; text-align: center; margin-top: 50px; animation: blink 1s infinite;">> ESTABELECENDO LINK COM SATÉLITE MILITAR // CONECTANDO MAPEAMENTO VETORIAL...</p>`;

        // Sincroniza os dados do arquivo JSON externo com o banco de dados local
        await this.syncWithServer();
        
        // Pega as regiões salvas no banco
        const regionsArray = getCollection('regions');
        
        // Reconstrói o objeto de consulta rápida para os eventos de Hover e Clique
        this.regionDatabase = {};
        regionsArray.forEach(r => {
            this.regionDatabase[r.id] = r;
        });

        // Renderiza o SEU mapa SVG original com os polígonos idênticos
        container.innerHTML = `
            <h2>MAPA TÁTICO DE TERRITÓRIOS</h2>
            <p>Passe o mouse para escaneamento rápido ou clique em um setor para o relatório completo de inteligência.</p>
            
            <div class="map-container">
                <div class="map-svg-wrapper">
                    <svg viewBox="0 0 500 500" class="map-svg" xmlns="http://www.w3.org/2000/svg">
                        <polygon id="hokkaido" class="region" points="360,40 440,30 460,80 400,130 350,110 330,70" onclick="MapModule.selectRegion('hokkaido')" />
                        <polygon id="tohoku" class="region" points="330,130 390,140 370,230 300,210" onclick="MapModule.selectRegion('tohoku')" />
                        <polygon id="kanto" class="region" points="300,210 370,230 340,290 280,270" onclick="MapModule.selectRegion('kanto')" />
                        <polygon id="chubu" class="region" points="230,190 300,210 280,270 210,250" onclick="MapModule.selectRegion('chubu')" />
                        <polygon id="kansai" class="region" points="170,230 210,250 190,310 150,290" onclick="MapModule.selectRegion('kansai')" />
                        <polygon id="chugoku" class="region" points="80,250 170,230 150,290 60,310" onclick="MapModule.selectRegion('chugoku')" />
                        <polygon id="shikoku" class="region" points="100,320 160,300 150,350 90,360" onclick="MapModule.selectRegion('shikoku')" />
                        <polygon id="kyushu" class="region" points="20,300 70,320 60,410 10,380" onclick="MapModule.selectRegion('kyushu')" />
                    </svg>
                </div>
                
                <div class="region-info-panel" id="region-info-display">
                    <h3>NENHUM SETOR SELECIONADO</h3>
                    <p style="color: var(--steel-gray); font-style: italic;">Aguardando rastreamento de entrada do operador...</p>
                </div>
            </div>

            <div id="map-tooltip" class="map-tooltip"></div>
        `;

        // Ativa os seus efeitos visuais de mouse passados por cima
        this.setupHoverEffects(container);
    },

    setupHoverEffects: function(container) {
        const svgRegions = container.querySelectorAll('.region');
        const tooltip = container.querySelector('#map-tooltip');

        svgRegions.forEach(region => {
            region.addEventListener('mousemove', (e) => {
                const data = this.regionDatabase[region.id];
                if (!data) return; // Proteção contra falha se o ID não existir no JSON
                
                tooltip.innerHTML = `
                    <strong>${data.name.toUpperCase()}</strong>
                    <span><strong>DOMÍNIO:</strong> ${data.org.toUpperCase()}</span>
                    <span><strong>STATUS:</strong> ${data.status.toUpperCase()}</span>
                `;
                
                tooltip.style.left = (e.clientX + 15) + 'px';
                tooltip.style.top = (e.clientY + 15) + 'px';
                tooltip.style.opacity = '1';
            });

            region.addEventListener('mouseleave', () => {
                tooltip.style.opacity = '0';
            });
        });
    },

    selectRegion: function(regionId) {
        // Remove a classe ativa dos setores antigos e adiciona no atual
        document.querySelectorAll('.region').forEach(el => el.classList.remove('active'));
        const activeRegion = document.getElementById(regionId);
        if (activeRegion) activeRegion.classList.add('active');
        
        const data = this.regionDatabase[regionId];
        if (!data) return;
        
        let conflictClass = 'info-value';
        if (data.conflict === 'Crítico' || data.conflict === 'Extremo') conflictClass += ' critical';
        else if (data.conflict === 'Alto') conflictClass += ' alert';

        const panel = document.getElementById('region-info-display');
        panel.innerHTML = `
            <h3>SETOR: ${data.name.toUpperCase()}</h3>
            <div class="info-row"><span class="info-label">DOMÍNIO / ORGANIZAÇÃO:</span><span class="info-value">${data.org}</span></div>
            <div class="info-row"><span class="info-label">LÍDER LOCAL:</span><span class="info-value">${data.leader}</span></div>
            <div class="info-row"><span class="info-label">STATUS DA REGIÃO:</span><span class="info-value">${data.status}</span></div>
            <div class="info-row"><span class="info-label">NÍVEL DE CONFLITO:</span><span class="${conflictClass}">${data.conflict.toUpperCase()}</span></div>
            <div class="info-row" style="margin-top: 20px;">
                <span class="info-label">NOTAS DA INTELIGÊNCIA CONTRA ANOMALIAS:</span>
                <p style="color: var(--text-main); font-size: 0.9rem; line-height: 1.4; margin-top:5px;">${data.info}</p>
            </div>
        `;
    },

    syncWithServer: async function() {
        try {
            // O truque Hacker do Relógio buster de cache para celulares
            const urlBuster = './data/map.json?t=' + new Date().getTime();
            const response = await fetch(urlBuster);
            const items = await response.json();
            
            // Grava ou atualiza a gaveta de regiões de forma estática
            items.forEach(r => saveItem('regions', r));
        } catch (error) { 
            console.log("Modo Offline: Utilizando mapa tático local cacheado."); 
        }
    }
};