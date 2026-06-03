// admin.js - Controle do Painel Administrativo

document.addEventListener('DOMContentLoaded', () => {
    // Carrega as listas na tela assim que o painel abre
    loadCharacterList();
    loadFactionList();

// =============== CONTROLE DE PERSONAGENS ===============
    const charForm = document.getElementById('form-character');
    charForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const character = {
            id: document.getElementById('char-id').value,
            name: document.getElementById('char-name').value,
            image: document.getElementById('char-image').value,
            organization: document.getElementById('char-org').value,
            skills: document.getElementById('char-skills').value,
            vit: document.getElementById('char-vit').value || 100, // Salva o valor ou 100 por padrão
            eng: document.getElementById('char-eng').value || 100, // Salva o valor ou 100 por padrão
            status: document.getElementById('char-status').value
        };
        saveItem('characters', character);
        charForm.reset();
        document.getElementById('char-id').value = '';
        loadCharacterList();
        alert('Alvo salvo no banco de dados!');
    });

    // =============== CONTROLE DE FACÇÕES ===============
    const facForm = document.getElementById('form-faction');
    facForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const faction = {
            id: document.getElementById('fac-id').value,
            name: document.getElementById('fac-name').value,
            type: document.getElementById('fac-type').value,
            leader: document.getElementById('fac-leader').value,
            area: document.getElementById('fac-area').value,
            status: document.getElementById('fac-status').value,
            allies: document.getElementById('fac-allies').value,
            enemies: document.getElementById('fac-enemies').value,
            lore: document.getElementById('fac-lore').value
        };
        saveItem('factions', faction);
        facForm.reset();
        document.getElementById('fac-id').value = '';
        loadFactionList();
        alert('Facção salva no banco de dados!');
    });
});

// Alternar entre as abas do painel
function showAdminSection(sectionId) {
    document.querySelectorAll('.admin-section').forEach(el => el.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
}

// =============== FUNÇÕES DE PERSONAGENS ===============
function loadCharacterList() {
    const listContainer = document.getElementById('admin-char-list');
    const characters = getCollection('characters');
    
    let html = '<h3>ALVOS REGISTRADOS</h3>';
    characters.forEach(char => {
        html += `
            <div class="admin-list-item">
                <div class="admin-list-item-info">
                    <strong>${char.name}</strong> 
                    <span>[${char.organization}] - Status: ${char.status}</span>
                </div>
                <div class="admin-list-actions">
                    <button class="btn-edit" onclick="editCharacter('${char.id}')">EDITAR</button>
                    <button class="btn-delete" onclick="removeCharacter('${char.id}')">EXCLUIR</button>
                </div>
            </div>
        `;
    });
    listContainer.innerHTML = html;
}

function editCharacter(id) {
    const char = getCollection('characters').find(c => c.id === id);
    if (char) {
        document.getElementById('char-id').value = char.id;
        document.getElementById('char-name').value = char.name;
        document.getElementById('char-image').value = char.image || '';
        document.getElementById('char-org').value = char.organization;
        document.getElementById('char-skills').value = char.skills;
        document.getElementById('char-vit').value = char.vit || 100; // Puxa a VIT
        document.getElementById('char-eng').value = char.eng || 100; // Puxa a ENG
        document.getElementById('char-status').value = char.status;
        window.scrollTo(0, 0);
    }
}

function removeCharacter(id) {
    if (confirm('ATENÇÃO: Deseja expurgar este alvo permanentemente dos arquivos?')) {
        deleteItem('characters', id);
        loadCharacterList();
    }
}

// =============== FUNÇÕES DE FACÇÕES ===============
function loadFactionList() {
    const listContainer = document.getElementById('admin-fac-list');
    const factions = getCollection('factions');
    
    let html = '<h3>ORGANIZAÇÕES REGISTRADAS</h3>';
    factions.forEach(fac => {
        html += `
            <div class="admin-list-item">
                <div class="admin-list-item-info">
                    <strong>${fac.name}</strong> 
                    <span>[${fac.type}] - Líder: ${fac.leader}</span>
                </div>
                <div class="admin-list-actions">
                    <button class="btn-edit" onclick="editFaction('${fac.id}')">EDITAR</button>
                    <button class="btn-delete" onclick="removeFaction('${fac.id}')">EXCLUIR</button>
                </div>
            </div>
        `;
    });
    listContainer.innerHTML = html;
}

function editFaction(id) {
    const fac = getCollection('factions').find(f => f.id === id);
    if (fac) {
        document.getElementById('fac-id').value = fac.id;
        document.getElementById('fac-name').value = fac.name;
        document.getElementById('fac-type').value = fac.type;
        document.getElementById('fac-leader').value = fac.leader;
        document.getElementById('fac-area').value = fac.area;
        document.getElementById('fac-status').value = fac.status;
        document.getElementById('fac-allies').value = fac.allies;
        document.getElementById('fac-enemies').value = fac.enemies;
        document.getElementById('fac-lore').value = fac.lore;
        window.scrollTo(0, 0);
    }
}

function removeFaction(id) {
    if (confirm('ATENÇÃO: Deseja apagar esta organização permanentemente dos arquivos?')) {
        deleteItem('factions', id);
        loadFactionList();
    }
}