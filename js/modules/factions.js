// modules/factions.js - Integração JSON com Auto-Sync Global e Prevenção de Clones

const FactionsModule = {
    render: async function(container) {
        container.innerHTML = `<p style="color: var(--terminal-green); font-family: monospace; text-align: center; margin-top: 50px; animation: blink 1s infinite;">> ESTABELECENDO CONEXÃO COM DOSSIÊS GLOBAIS...</p>`;

        // 1. Sincroniza em tempo real burlando o cache e limpando lixo da memória
        await this.syncWithServer();

        // 2. Puxa os dados atualizados (agora limpos e sem duplicatas)
        // Usa a leitura direta do localStorage para garantir fidelidade
        let factions = JSON.parse(localStorage.getItem('factions') || '[]');

        let html = `
            <h2>ARQUIVO DE FACÇÕES E ORGANIZAÇÕES</h2>
            <p>Registros oficiais de grupos governamentais, sindicatos de extermínio, yakuza arcana e clãs feiticeiros ancestrais.</p>
            <div class="dossier-list">
        `;

        factions.forEach(fac => {
            const statusClass = fac.status.toLowerCase() === 'ativa' ? 'status-ativa' : 
                               (fac.status.toLowerCase() === 'destruída' || fac.status.toLowerCase() === 'quase extinta' ? 'status-destruida' : '');

            const alliesHtml = fac.allies.split(',').map(ally => ally.trim() ? `<span class="relation-tag tag-ally">${ally.trim()}</span>` : '').join('');
            const enemiesHtml = fac.enemies.split(',').map(enemy => enemy.trim() ? `<span class="relation-tag tag-enemy">${enemy.trim()}</span>` : '').join('');

            html += `
                <div class="dossier-card ${statusClass}">
                    <div class="dossier-header">
                        <h3>${fac.name}</h3>
                        <span class="badge-tipo">${fac.type.toUpperCase()}</span>
                    </div>
                    <div class="dossier-body">
                        <div class="dossier-column">
                            <div class="dossier-info-group"><label>LIDERANÇA / COMANDO:</label><p>${fac.leader}</p></div>
                            <div class="dossier-info-group"><label>ÁREA DE ATUAÇÃO:</label><p>${fac.area}</p></div>
                            <div class="dossier-info-group"><label>STATUS OPERACIONAL:</label><p style="color: ${fac.status === 'Ativa' ? '#00ff41' : '#da0000'}; font-weight: bold;">${fac.status.toUpperCase()}</p></div>
                        </div>
                        <div class="dossier-column">
                            <div class="dossier-info-group"><label>HISTÓRICO E DIRETRIZES (LORE):</label><p>${fac.lore}</p></div>
                        </div>
                        <div class="dossier-relations">
                            <div class="relation-box"><label style="color: var(--steel-gray); font-size: 0.8rem; margin-bottom: 5px; display: block;">ALIADOS / CONTRATANTES:</label>${alliesHtml || '<span style="color: #4b5563; font-size: 0.8rem;">NENHUM REGISTRO</span>'}</div>
                            <div class="relation-box"><label style="color: var(--steel-gray); font-size: 0.8rem; margin-bottom: 5px; display: block;">ALVOS / INIMIGOS:</label>${enemiesHtml || '<span style="color: #4b5563; font-size: 0.8rem;">NENHUM REGISTRO</span>'}</div>
                        </div>
                    </div>
                </div>
            `;
        });

        html += `</div>`;
        container.innerHTML = html;
    },

    syncWithServer: async function() {
        try {
            const urlBuster = './data/factions.json?t=' + new Date().getTime();
            const response = await fetch(urlBuster);
            const items = await response.json();
            
            // A MÁGICA DE CORREÇÃO: Em vez de somar itens usando "saveItem", 
            // nós esmagamos o banco de dados local inteiro com a versão limpa do servidor.
            // Isso aniquila todas as duplicatas instantaneamente.
            localStorage.setItem('factions', JSON.stringify(items));
            
        } catch (error) { 
            console.log("Modo Offline: Usando dados locais de Facções."); 
        }
    }
};