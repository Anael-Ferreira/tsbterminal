// modules/lore.js - Integração JSON com Auto-Sync Global

const LoreModule = {
    render: async function(container) {
        container.innerHTML = `<p style="color: var(--terminal-green); font-family: monospace; text-align: center; margin-top: 50px; animation: blink 1s infinite;">> DESCRIPTOGRAFANDO ARQUIVO HISTÓRICO CLASSE S...</p>`;

        await this.syncWithServer();
        let events = getCollection('lore');

        let html = `
            <h2>ARQUIVO HISTÓRICO // CRONOLOGIA DE EVENTOS</h2>
            <p>Registro classificado. As datas precisas foram ofuscadas por protocolos de segurança. Nível de Acesso: Classe S.</p>
            <div class="lore-container">
                <div class="timeline">
        `;

        events.forEach(ev => {
            const cssClass = ev.type === 'critical' ? 'event-critical' : '';
            const badgeClass = ev.type === 'critical' ? 'class-omega' : '';
            
            html += `
                <div class="timeline-event ${cssClass}">
                    <div class="timeline-marker"></div>
                    <div class="timeline-date">${ev.date}</div>
                    <div class="timeline-content">
                        <h3>${ev.title}</h3>
                        <span class="badge-class ${badgeClass}">${ev.classification}</span>
                        <p>${ev.description}</p>
                    </div>
                </div>
            `;
        });

        html += `
                </div>
            </div>
        `;
        
        container.innerHTML = html;
    },

    syncWithServer: async function() {
        try {
            const urlBuster = './data/lore.json?t=' + new Date().getTime();
            const response = await fetch(urlBuster);
            const items = await response.json();
            items.forEach(ev => saveItem('lore', ev));
        } catch (error) { 
            console.log("Modo Offline: Usando dados locais de Lore."); 
        }
    }
};