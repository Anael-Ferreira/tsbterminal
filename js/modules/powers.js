// modules/powers.js - Integração JSON com Auto-Sync Global e Prevenção de Clones

const PowersModule = {
    render: async function(container) {
        container.innerHTML = `<p style="color: var(--terminal-green); font-family: monospace; text-align: center; margin-top: 50px; animation: blink 1s infinite;">> LENDO REGISTROS DE ARMAMENTO E ANOMALIAS...</p>`;

        // 1. Sincroniza em tempo real burlando o cache e limpando o lixo da memória
        await this.syncWithServer();

        // 2. Puxa os dados atualizados direto da raiz, garantindo que não haja clones
        let powers = JSON.parse(localStorage.getItem('powers') || '[]');

        const demons = powers.filter(p => p.type === 'Contrato Demoníaco');
        const blades = powers.filter(p => p.type === 'Lâmina Encantada');
        const assassins = powers.filter(p => p.type === 'Armamento Assassino');
        const sorcery = powers.filter(p => p.type === 'Feitiçaria de Nível Especial');

        let html = `
            <h2>REGISTRO DE ARMAS E ANOMALIAS</h2>
            <p>Aviso: O uso não autorizado de Lâminas Forjadas, Armamento Restrito ou a quebra de Contratos Demoníacos resulta em execução sumária.</p>
            <div class="powers-container">
        `;

        // SEÇÃO 1: CONTRATOS DEMONÍACOS
        html += `
            <div class="power-section">
                <h3 class="power-section-title title-demons">/// CONTRATOS DEMONÍACOS ATIVOS</h3>
                <div class="power-grid">
        `;
        demons.forEach(demon => { html += this.generateCardHTML(demon, 'card-demon', 'REGRA DE SACRIFÍCIO', 'HABILIDADE CONCEDIDA:', 'CUSTO / SACRIFÍCIO EQUIVALENTE:'); });
        html += `</div></div>`;

        // SEÇÃO 2: LÂMINAS ENCANTADAS
        html += `
            <div class="power-section">
                <h3 class="power-section-title title-blades">/// LÂMINAS ENCANTADAS (YOTO)</h3>
                <div class="power-grid">
        `;
        blades.forEach(blade => { html += this.generateCardHTML(blade, 'card-blade', 'VÍNCULO VITALÍCIO (DATENSEKI)', 'MANIFESTAÇÃO DE GEN\'RYOKU:', 'NATUREZA DO VÍNCULO:'); });
        html += `</div></div>`;

        // SEÇÃO 3: ARMAMENTO ASSASSINO
        html += `
            <div class="power-section">
                <h3 class="power-section-title title-assassins">/// ARMAMENTO DE EXTERMÍNIO DA ORDEM</h3>
                <div class="power-grid">
        `;
        assassins.forEach(weapon => { html += this.generateCardHTML(weapon, 'card-assassin', 'FERRAMENTA DE NÍVEL ESPECIAL', 'MECÂNICA DE COMBATE:', 'REQUISITO DE PROFICIÊNCIA:'); });
        html += `</div></div>`;

        // SEÇÃO 4: FEITIÇARIA DE NÍVEL ESPECIAL
        html += `
            <div class="power-section">
                <h3 class="power-section-title title-sorcery">/// ENTIDADES E FEITIÇARIA DE GRAU ESPECIAL</h3>
                <div class="power-grid">
        `;
        sorcery.forEach(sorc => { html += this.generateCardHTML(sorc, 'card-sorcery', 'PROPRIEDADE DA MANIFESTAÇÃO', 'MANIFESTAÇÃO DO PODER:', 'EXIGÊNCIA DE CONTROLE / EFEITO COLATERAL:'); });
        html += `</div></div></div>`;

        container.innerHTML = html;
    },

    generateCardHTML: function(item, cardClass, badgeText, descLabel, costLabel) {
        return `
            <div class="power-card ${cardClass}">
                <div class="power-header">
                    <span class="power-name">${item.name}</span>
                    <span class="power-badge">${badgeText}</span>
                </div>
                <div class="power-info">
                    <label>${descLabel}</label>
                    <p style="margin-top: 5px;">${item.description}</p>
                </div>
                <div class="power-info">
                    <label>PORTADOR/USUÁRIO:</label>
                    <p>${item.wielders}</p>
                </div>
                <div class="power-cost-box">
                    <label>${costLabel}</label>
                    <p style="margin-top: 5px;">${item.cost}</p>
                </div>
            </div>
        `;
    },

    syncWithServer: async function() {
        try {
            const urlBuster = './data/powers.json?t=' + new Date().getTime();
            const response = await fetch(urlBuster);
            const items = await response.json();
            
            // A MÁGICA: Em vez de somar, nós substituímos tudo pela versão limpa do servidor.
            localStorage.setItem('powers', JSON.stringify(items));
            
        } catch (error) { 
            console.log("Modo Offline: Usando dados locais de Poderes."); 
        }
    }
};