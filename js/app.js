// js/app.js - Atualizado com SoundSystem, Rotas v2.0 e Terminal Oculto Oficial (PC e Mobile)

// =========================================
// 1. MOTOR DE ÁUDIO SINTÉTICO (SFX)
// =========================================
const SoundSystem = {
    ctx: new (window.AudioContext || window.webkitAudioContext)(),
    
    playBeep: function(frequency, type, duration, volume) {
        if (this.ctx.state === 'suspended') this.ctx.resume(); // Destrava o áudio no navegador
        const oscillator = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();
        
        oscillator.type = type; // 'sine', 'square', 'sawtooth', 'triangle'
        oscillator.frequency.setValueAtTime(frequency, this.ctx.currentTime);
        
        gainNode.gain.setValueAtTime(volume, this.ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
        
        oscillator.connect(gainNode);
        gainNode.connect(this.ctx.destination);
        
        oscillator.start();
        oscillator.stop(this.ctx.currentTime + duration);
    },
    
    hover: () => SoundSystem.playBeep(600, 'sine', 0.05, 0.05),
    click: () => SoundSystem.playBeep(1200, 'square', 0.1, 0.08),
    error: () => SoundSystem.playBeep(150, 'sawtooth', 0.3, 0.1)
};

// Memória tática para evitar spam de áudio no mouseover
let lastHoveredElement = null; 

document.addEventListener('mouseover', function(e) {
    const targetElement = e.target.closest('button, select, .char-card, .char-card-3d, .dossier-card, .power-card');
    
    if (targetElement) {
        if (lastHoveredElement !== targetElement) {
            SoundSystem.hover();
            lastHoveredElement = targetElement;
        }
    } else {
        lastHoveredElement = null;
    }
});

document.addEventListener('click', function(e) {
    if (e.target.tagName === 'BUTTON' || e.target.tagName === 'SELECT' || e.target.classList.contains('nav-btn')) {
        SoundSystem.click();
    }
});


// =========================================
// 2. ORQUESTRADOR DE NAVEGAÇÃO (ROTAS)
// =========================================
const contentArea = document.getElementById('content-area');

const app = {
    changeView: function(viewName) {
        contentArea.innerHTML = ''; // Limpa a área
        
        switch(viewName) {
            case 'home':
                contentArea.innerHTML = `
                    <div class="dashboard-wrapper">
                        <div class="dashboard-header">
                            <h2>SISTEMA DE INTELIGÊNCIA // TSB-OS</h2>
                            <span class="status-blinking">STATUS: ONLINE / CONEXÃO SEGURA</span>
                        </div>

                        <div class="dashboard-grid">
                            <div class="dash-widget widget-main">
                                <h3>BEM-VINDO, OPERADOR</h3>
                                <p>Acesso concedido aos arquivos confidenciais do universo de <strong>Tokyo Steel Blood</strong>.</p>
                                <p>Este terminal contém registros oficiais do Governo Japonês detalhando a guerra do submundo entre a Yakuza Arcana, o sindicato de assassinos JAA, ameaças demoníacas de Classe Ômega e o armamento da Ordem.</p>
                                <div class="alert-box">
                                    <strong>DIRETRIZ DE SEGURANÇA:</strong> O vazamento de dados, nomes de portadores de Lâminas Encantadas ou localização de Entidades deste terminal é considerado traição à nação. Punível com execução sumária pela Kamunabi ou pela Ordem.
                                </div>
                            </div>

                            <div class="dash-widget widget-stats">
                                <h3>VISÃO GERAL DE AMEAÇAS</h3>
                                <ul class="stats-list">
                                    <li><span>NÍVEL DE AMEAÇA NACIONAL:</span> <span class="text-critical">CRÍTICO</span></li>
                                    <li><span>YOTOS (LÂMINAS) DESAPARECIDAS:</span> <span class="text-alert">5 REGISTRADAS</span></li>
                                    <li><span>MAIOR AUTORIDADE OPERACIONAL:</span> <span>GABINETE CENTRAL</span></li>
                                    <li><span>STATUS DO TERRITÓRIO (KANTO):</span> <span class="text-critical">LEI MARCIAL</span></li>
                                </ul>
                            </div>

                            <div class="dash-widget widget-links">
                                <h3>ACESSOS RÁPIDOS</h3>
                                <div class="quick-links">
                                    <button onclick="app.changeView('map')">>> MONITORAMENTO TÁTICO (MAPA)</button>
                                    <button onclick="app.changeView('characters')">>> BANCO DE DADOS (ALVOS)</button>
                                    <button onclick="app.changeView('powers')">>> ANOMALIAS / ARMAMENTO</button>
                                    <button onclick="app.changeView('factions')">>> DOSSIÊS DE ORGANIZAÇÕES</button>
                                    <button onclick="app.changeView('bounties')">>> QUADRO DE CAÇADAS (JAA)</button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                break;
                
            case 'map':
                MapModule.render(contentArea);
                break;
            case 'characters':
                CharactersModule.render(contentArea);
                break;
            case 'factions':
                FactionsModule.render(contentArea);
                break;
            case 'powers':
                PowersModule.render(contentArea);
                break;
            case 'lore':
                LoreModule.render(contentArea);
                break;
            case 'bounties':
                BountiesModule.render(contentArea);
                break;
                
            default:
                contentArea.innerHTML = '<h2>[ ERRO 404 ] - MÓDULO NÃO ENCONTRADO</h2>';
        }
    }
};

window.onload = () => app.changeView('home');


// =========================================
// 3. TERMINAL HACKER OCULTO (JSON INTEGRADO)
// =========================================
const TerminalHacker = {
    commandsDb: {}, // O banco de dados vai ficar salvo aqui

    init: async function() {
        // 1. Puxa os comandos do JSON antes de criar a interface
        try {
            const response = await fetch('./data/commands.json?t=' + new Date().getTime());
            this.commandsDb = await response.json();
        } catch (error) {
            console.error("[ERRO SISTÊMICO]: Falha ao carregar banco de dados de comandos secretos.");
        }

        // 2. Constrói o HTML do Terminal
        const termDiv = document.createElement('div');
        termDiv.id = 'secret-terminal-overlay';
        termDiv.innerHTML = `
            <div class="terminal-inside" style="background:#020203; border-bottom:2px solid var(--terminal-green); padding:20px; font-family:'Share Tech Mono', monospace; color:var(--terminal-green); position:fixed; top:-300px; left:0; width:100%; height:200px; z-index:100000; transition: top 0.4s cubic-bezier(0, 1, 0.5, 1); box-shadow: 0 10px 30px rgba(0,255,65,0.2); box-sizing:border-box;">
                <div style="font-size:0.8rem; color:var(--steel-gray); margin-bottom:10px; font-weight:bold;">> DECRYPT-OS v2.0 // MODO DE ADMINISTRAÇÃO PRIVADO</div>
                <div id="terminal-log" style="height:100px; overflow-y:auto; font-size:0.9rem; margin-bottom:10px; white-space:pre-line;">Aguardando entrada de credenciais autorizadas...</div>
                <div style="display:flex; gap:10px; align-items:center;">
                    <span>></span>
                    <input type="text" id="terminal-input" placeholder="Digite o comando..." style="background:#000; border:1px solid var(--terminal-green); color:var(--terminal-green); padding:5px 10px; font-family:monospace; flex:1; outline:none; font-size: 16px;">
                </div>
            </div>
        `;
        document.body.appendChild(termDiv);

        const toggleTerminal = () => {
            const term = document.querySelector('.terminal-inside');
            if (term.style.top === '0px') {
                term.style.top = '-300px'; 
            } else {
                term.style.top = '0px';    
                setTimeout(() => document.getElementById('terminal-input').focus(), 100);
            }
        };

        // Atalhos de ativação
        window.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.code === 'KeyX') {
                e.preventDefault();
                toggleTerminal();
            }
        });

        const secretTapZone = document.createElement('div');
        secretTapZone.style.cssText = 'position:fixed; top:0; right:0; width:70px; height:70px; z-index:999999; background:transparent; cursor:default;';
        document.body.appendChild(secretTapZone);

        let tapCount = 0;
        let tapTimer;
        secretTapZone.addEventListener('click', () => {
            tapCount++;
            clearTimeout(tapTimer);
            if (tapCount === 3) {
                toggleTerminal();
                tapCount = 0; 
            }
            tapTimer = setTimeout(() => { tapCount = 0; }, 1000);
        });

        // Cérebro de Comandos atualizado para ler o JSON
        document.getElementById('terminal-input').addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const input = e.target.value.trim().toLowerCase(); // Transforma tudo em minúscula para não dar erro
                const log = document.getElementById('terminal-log');
                
                if (!input) return;

                // Regras fixas do sistema (Limpar e Sair)
                if (input === 'clear') {
                    log.innerHTML = '';
                    e.target.value = '';
                    return;
                }
                if (input === 'exit' || input === 'sair' || input === 'saida') {
                    toggleTerminal();
                    e.target.value = '';
                    return;
                }

                log.innerHTML += `\n> ${input}`;

                // --- BUSCA NO BANCO DE DADOS (JSON) ---
                // Verifica se a palavra digitada existe como "chave" no nosso objeto commandsDb
                if (this.commandsDb[input]) {
                    log.innerHTML += `\n${this.commandsDb[input]}`;
                } else {
                    log.innerHTML += `\n<span style="color:var(--blood-red)">[ ERRO ]: Comando inválido ou credenciais insuficientes. O IP deste terminal foi registrado.</span>`;
                    SoundSystem.error();
                }

                e.target.value = '';
                log.scrollTop = log.scrollHeight; // Rola para o final
            }
        });
    }
};

TerminalHacker.init();