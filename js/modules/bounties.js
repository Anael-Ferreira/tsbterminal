// modules/bounties.js - Quadro de Contratos Interativo com Sistema de Estorno

const BountiesModule = {
    render: async function(container) {
        container.innerHTML = `<p style="color: var(--blood-red); font-family: monospace; text-align: center; margin-top: 50px; animation: blink 1s infinite;">> ACESSANDO SERVIDOR DE LIQUIDAÇÃO DA JAA...</p>`;

        await this.syncWithServer();
        
        const bounties = JSON.parse(localStorage.getItem('bounties') || '[]');

        let html = `
            <h2>QUADRO DE CONTRATOS // SUBMUNDO JAA</h2>
            <p>Liquidação e captura autorizada. O painel reflete o status em tempo real das caçadas.</p>
            <div class="bounties-grid" style="display:grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap:25px; margin-top:20px;">
        `;

        if (bounties.length === 0) {
            html += `
                <p style="color: var(--blood-red); grid-column: 1 / -1; text-align: center; margin-top: 40px;">
                    [ ALERTA SENSORIAL ] - NENHUM CONTRATO ATIVO ENCONTRADO.
                </p>
            `;
        }

        bounties.forEach(b => {
            const isCompleted = b.capturedBy && b.capturedBy.trim() !== "";
            
            const borderColor = isCompleted ? 'var(--steel-gray)' : 'var(--blood-red)';
            const bgColor = isCompleted ? '#050505' : '#0a0303';
            const titleColor = isCompleted ? 'var(--steel-gray)' : '#fff';
            const rewardBg = isCompleted ? '#111' : 'var(--blood-red)';
            const rewardColor = isCompleted ? 'var(--terminal-green)' : '#000';
            
            html += `
                <div class="bounty-poster" style="background:${bgColor}; border: 2px solid ${borderColor}; padding: 20px; box-shadow: 0 0 15px rgba(218,0,0, ${isCompleted ? '0.0' : '0.1'}); position:relative; opacity: ${isCompleted ? '0.7' : '1'}; transition: all 0.3s;">
                    
                    ${isCompleted ? `<div style="position:absolute; top:30%; left:5%; right:5%; text-align:center; color:var(--terminal-green); font-size:2.5rem; font-weight:bold; font-family:'Share Tech Mono', monospace; border:4px solid var(--terminal-green); padding:10px; transform:rotate(-15deg); background:rgba(0,0,0,0.8); z-index:10;">CONCLUÍDO</div>` : ''}

                    <div style="font-size:0.7rem; color:var(--steel-gray); border-bottom: 1px solid ${borderColor}; padding-bottom:5px; margin-bottom:15px; letter-spacing:1px;">ORDEM DE EXTERMÍNIO JAA</div>
                    
                    <div style="font-size:1.8rem; color:${titleColor}; font-weight:bold; text-align:center; margin-bottom:5px; letter-spacing:1px; ${isCompleted ? 'text-decoration: line-through;' : ''}">${b.target.toUpperCase()}</div>
                    <div style="color:${borderColor}; text-align:center; font-weight:bold; font-size:0.9rem; margin-bottom:20px;">[ PERFIL: ${b.condition.toUpperCase()} ]</div>
                    
                    <div style="background:#000; border:1px solid #222; padding:10px; margin-bottom:15px; font-size:0.85rem; color:#ccc; min-height:80px; line-height:1.4;">
                        ${b.details}
                    </div>
                    
                    <div style="margin-bottom:10px; font-size:0.8rem;"><span style="color:var(--steel-gray)">EMISSOR:</span> <span style="color:#aaa">${b.issuer}</span></div>
                    
                    <div style="background:${rewardBg}; color:${rewardColor}; padding:10px; text-align:center; font-weight:bold; font-size:1rem; font-family:'Share Tech Mono', monospace; margin-top:20px;">
                        ${isCompleted ? `RECOMPENSA PAGA PARA:<br><span style="font-size:1.2rem; color:#fff;">${b.capturedBy.toUpperCase()}</span>` : `RECOMPENSA: ${b.reward}`}
                    </div>

                    ${!isCompleted ? `
                        <button onclick="BountiesModule.markCompleted('${b.id}')" style="width:100%; background:transparent; border:1px dashed var(--blood-red); color:var(--blood-red); padding:10px; margin-top:15px; font-family:monospace; cursor:pointer; transition: 0.2s;" onmouseover="this.style.background='var(--blood-red)'; this.style.color='#000'" onmouseout="this.style.background='transparent'; this.style.color='var(--blood-red)'">
                            [ SINALIZAR ABATE ]
                        </button>
                    ` : `
                        <button onclick="BountiesModule.revokeCompleted('${b.id}')" style="width:100%; background:transparent; border:1px dashed var(--steel-gray); color:var(--steel-gray); padding:10px; margin-top:15px; font-family:monospace; cursor:pointer; transition: 0.2s;" onmouseover="this.style.background='var(--steel-gray)'; this.style.color='#000'" onmouseout="this.style.background='transparent'; this.style.color='var(--steel-gray)'">
                            [ ESTORNAR STATUS ]
                        </button>
                    `}
                </div>
            `;
        });

        html += `</div>`;
        container.innerHTML = html;
    },

    markCompleted: function(id) {
        const hunterName = prompt("SISTEMA JAA:\nInsira o nome do Caçador ou Equipe que concluiu este contrato:");
        if (!hunterName || hunterName.trim() === "") return;

        let localBounties = JSON.parse(localStorage.getItem('bounties') || '[]');
        let target = localBounties.find(b => b.id === id);
        
        if (target) {
            target.capturedBy = hunterName;
            localStorage.setItem('bounties', JSON.stringify(localBounties));
            if(typeof SoundSystem !== 'undefined') SoundSystem.click();
            this.render(document.getElementById('content-area'));
        }
    },

    // NOVA FUNÇÃO: Estorna o abate e volta o alvo para ativo
    revokeCompleted: function(id) {
        if(confirm("DIRETRIZ DE ADMINISTRAÇÃO:\nDeseja revogar o status de 'Concluído' deste alvo e devolvê-lo à lista de caça ativa?")) {
            let localBounties = JSON.parse(localStorage.getItem('bounties') || '[]');
            let target = localBounties.find(b => b.id === id);
            
            if (target) {
                target.capturedBy = ""; // Limpa o nome do caçador
                localStorage.setItem('bounties', JSON.stringify(localBounties));
                if(typeof SoundSystem !== 'undefined') SoundSystem.hover();
                this.render(document.getElementById('content-area'));
            }
        }
    },

    syncWithServer: async function() {
        try {
            const response = await fetch('./data/bounties.json?t=' + new Date().getTime());
            if (!response.ok) throw new Error("Arquivo não encontrado");
            const serverItems = await response.json();
            
            let localBounties = JSON.parse(localStorage.getItem('bounties') || '[]');
            
            serverItems.forEach(serverB => {
                const exists = localBounties.find(lb => lb.id === serverB.id);
                if (!exists) {
                    localBounties.push(serverB);
                }
            });
            
            localStorage.setItem('bounties', JSON.stringify(localBounties));
            
        } catch (error) { 
            console.error("Modo Offline.", error); 
        }
    }
};