// modules/characters.js - Versão 2.1 com Rotação 3D, Atributos, Status Capturado e Correção de Cache

const CharactersModule = {
    render: async function(container, orgFilter = 'Todos', statusFilter = 'Todos') {
        container.innerHTML = `<p style="color: var(--terminal-green); font-family: monospace; text-align: center; margin-top: 50px; animation: blink 1s infinite;">> ACESSANDO REGISTROS BIOMÉTRICOS 3D...</p>`;

        // 1. Sincroniza e limpa a memória
        await this.syncWithServer();
        
        // 2. Puxa os dados atualizados limpos e sem duplicatas
        let characters = JSON.parse(localStorage.getItem('characters') || '[]');

        const oficalOrgs = [
            'Comissão de Segurança Pública', 'Kamunabi', 'JAA (Associação Japonesa de Assassinos)',
            'A Ordem (ORDER)', 'Grupo do X (Slur)', 'Hishaku', 'Clã Rokuhira', 'Clã Sazanami',
            'Tou', 'Clã Soga', 'Clã Mikaboshi', 'Clã Kyonagi', 'Clã Masumi', 'Caçadores Independentes', 'Desconhecido'
        ];
        
        // --- ADICIONADO O STATUS "CAPTURADO" NA LISTA DO FILTRO ---
        const officialStatuses = ['Ativo', 'Eliminado', 'Desaparecido', 'Capturado'];

        let allOrgs = [...oficalOrgs];
        characters.forEach(c => {
            if (c.organization) {
                const splitOrgs = c.organization.split(',').map(o => o.trim());
                allOrgs = allOrgs.concat(splitOrgs);
            }
        });
        
        const uniqueOrgs = ['Todos', ...new Set(allOrgs)];
        const uniqueStatuses = ['Todos', ...new Set([...officialStatuses, ...characters.map(c => c.status)])];

        const filteredChars = characters.filter(c => {
            const charOrgs = c.organization ? c.organization.split(',').map(o => o.trim()) : [];
            const matchOrg = (orgFilter === 'Todos') || charOrgs.includes(orgFilter);
            const matchStatus = (statusFilter === 'Todos') || (c.status === statusFilter);
            return matchOrg && matchStatus;
        });

        let html = `
            <h2>BANCO DE DADOS DE ALVOS REGISTRADOS</h2>
            <p>Clique no cartão para alternar entre dados biométricos e atributos de combate.</p>
            
            <div class="filter-bar">
                <div class="filter-group">
                    <label>FILTRAR POR CLÃ / ORGANIZAÇÃO:</label>
                    <select id="filter-org" onchange="CharactersModule.applyFilters()">
                        ${uniqueOrgs.map(org => `<option value="${org}" ${org === orgFilter ? 'selected' : ''}>${org.toUpperCase()}</option>`).join('')}
                    </select>
                </div>
                <div class="filter-group">
                    <label>FILTRAR POR STATUS ATUAL:</label>
                    <select id="filter-status" onchange="CharactersModule.applyFilters()">
                        ${uniqueStatuses.map(status => `<option value="${status}" ${status === statusFilter ? 'selected' : ''}>${status.toUpperCase()}</option>`).join('')}
                    </select>
                </div>
            </div>
            <div class="characters-container">
        `;

        filteredChars.forEach(char => {
            const statusClass = `status-${char.status.toLowerCase()}`;
            const photoUrl = char.image || 'https://placehold.co/200x250/111115/4b5563?text=SEM+FOTO';
            const isEliminated = char.status.toLowerCase() === 'eliminado' || char.status.toLowerCase() === 'desaparecido';
            const imgClass = isEliminated ? 'char-photo glitch-img' : 'char-photo';
            
            // --- ADICIONADA A COR DO STATUS "CAPTURADO" ---
            let statusColor = '#ffcc00'; 
            if (char.status.toLowerCase() === 'ativo') statusColor = 'var(--terminal-green)';
            if (char.status.toLowerCase() === 'eliminado') statusColor = 'var(--blood-red)';
            if (char.status.toLowerCase() === 'desaparecido') statusColor = '#00e5ff'; 
            if (char.status.toLowerCase() === 'capturado') statusColor = '#b100ff'; 

            const charOrgsArray = char.organization ? char.organization.split(',').map(o => o.trim()) : ['DESCONHECIDO'];
            const orgBadges = charOrgsArray.map(org => 
                `<span class="org-badge">${org.toUpperCase()}</span>`
            ).join('');

            const stats = char.stats || { "FOR": "10", "DES": "10", "RES": "10", "POT": "10", "VON": "10" };

            html += `
                <div class="char-card-3d" onclick="this.classList.toggle('flipped')">
                    <div class="char-card-inner">
                        
                        <div class="char-card-front ${statusClass}">
                            <div class="char-photo-container">
                                <img src="${photoUrl}" alt="${char.name}" class="${imgClass}">
                            </div>
                            <div class="char-info">
                                <div class="char-name">${char.name}</div>
                                <div class="org-tags-container">${orgBadges}</div>
                                <div class="char-data-group"><label>TÉCNICA / HABILIDADE:</label><p>${char.skills}</p></div>
                                <div class="char-data-group"><label>STATUS ATUAL:</label><p style="color: ${statusColor}; font-weight: bold;">${char.status.toUpperCase()}</p></div>
                                <div class="tactical-bars">
                                    <div class="stat-bar"><span class="stat-label">VIT</span><div class="stat-track"><div class="stat-fill hp" style="width: ${char.vit || 100}%;"></div></div></div>
                                    <div class="stat-bar"><span class="stat-label">ENG</span><div class="stat-track"><div class="stat-fill ep" style="width: ${char.eng || 100}%;"></div></div></div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="char-card-back">
                            <div class="matrix-header">SISTEMA DE PARÂMETROS DE COMBATE</div>
                            <div class="char-name" style="margin-bottom: 20px; text-align: center;">${char.name}</div>
                            
                            <div class="rpg-stats-grid">
                                ${Object.entries(stats).map(([statName, val]) => `
                                    <div class="rpg-stat-box">
                                        <div class="rpg-stat-name">${statName}</div>
                                        <div class="rpg-stat-value">${val}</div>
                                    </div>
                                `).join('')}
                            </div>
                            
                            <div class="radar-footer">[ REQUISITO TÁTICO OPERACIONAL MÍNIMO ATENDIDO ]</div>
                        </div>

                    </div>
                </div>
            `;
        });
        
        html += `</div>`;
        container.innerHTML = html;
    },

    applyFilters: function() {
        const org = document.getElementById('filter-org').value;
        const status = document.getElementById('filter-status').value;
        const contentArea = document.getElementById('content-area');
        this.render(contentArea, org, status);
    },

    syncWithServer: async function() {
        try {
            const urlBuster = './data/characters.json?t=' + new Date().getTime();
            const response = await fetch(urlBuster);
            const items = await response.json();
            
            // --- APLICADA A CORREÇÃO DE DUPLICAÇÃO DE DADOS AQUI TAMBÉM ---
            localStorage.setItem('characters', JSON.stringify(items));
            
        } catch (error) { 
            console.log("Modo Offline: Usando dados biométricos locais."); 
        }
    }
};