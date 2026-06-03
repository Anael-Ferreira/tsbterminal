// js/db.js - Gerenciador do Banco de Dados Local (Atualizado e Blindado)

const DB_NAME = 'TokyoSteelBlood_DB';

// Inicializa o banco garantindo que todas as 'gavetas' existam
function initDB() {
    let db = localStorage.getItem(DB_NAME);
    
    // Se o banco não existir, cria ele com todas as gavetas base
    if (!db) {
        db = {
            characters: [],
            factions: [],
            powers: [],
            lore: [] // <- A gaveta que estava faltando!
        };
        localStorage.setItem(DB_NAME, JSON.stringify(db));
    } else {
        // Se o banco for antigo e não tiver a gaveta 'lore', ele cria ela sem apagar os outros dados
        let parsedDB = JSON.parse(db);
        if (!parsedDB.lore) {
            parsedDB.lore = [];
            localStorage.setItem(DB_NAME, JSON.stringify(parsedDB));
        }
    }
}

function getCollection(collection) {
    initDB();
    const db = JSON.parse(localStorage.getItem(DB_NAME));
    return db[collection] || [];
}

function saveItem(collection, item) {
    initDB();
    const db = JSON.parse(localStorage.getItem(DB_NAME));
    
    // Trava de segurança suprema que resolve o erro do "findIndex"
    if (!db[collection]) {
        db[collection] = [];
    }

    const index = db[collection].findIndex(i => i.id === item.id);
    if (index !== -1) {
        // Atualiza se já existir
        db[collection][index] = item;
    } else {
        // Cria um novo se não existir (garantindo que tenha um ID)
        if (!item.id) item.id = Date.now().toString(); 
        db[collection].push(item);
    }
    
    localStorage.setItem(DB_NAME, JSON.stringify(db));
}

function deleteItem(collection, id) {
    initDB();
    const db = JSON.parse(localStorage.getItem(DB_NAME));
    if (db[collection]) {
        db[collection] = db[collection].filter(i => i.id !== id);
        localStorage.setItem(DB_NAME, JSON.stringify(db));
    }
}

// Roda a inicialização para verificar a saúde do banco de dados
initDB();