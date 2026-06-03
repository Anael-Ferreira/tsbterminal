// mapData.js - Banco de dados estático das regiões do Japão

const regionDatabase = {
    hokkaido: { 
        name: "HOKKAIDO", 
        org: "Clã Mikaboshi", 
        leader: "Chefe do Clã Mikaboshi", 
        status: "VIGILÂNCIA RITUALÍSTICA", 
        conflict: "Baixo", 
        info: "Território gélido governado pelo segundo dos Grandes Clãs. O governo central evita interferir. Utilizam rituais brutais de sacrifício nas montanhas nevadas para conter demônios de nível especial antes que cheguem ao sul." 
    },
    tohoku: { 
        name: "TOHOKU", 
        org: "Clã Soga", 
        leader: "???", 
        status: "TRADIÇÃO INDEPENDENTE", 
        conflict: "Médio", 
        info: "Uma região que serve de ponte entre os costumes ancestrais da feitiçaria e a sociedade moderna. O Clã Soga domina o norte com suas próprias leis, reprimindo o uso ilegal de Gen'ryoku e agindo de forma totalmente independente." 
    },
    kanto: { 
        name: "KANTO (TÓQUIO)", 
        org: "Segurança Pública, Kamunabi & JAA", 
        leader: "Gabinete Central", 
        status: "LEI MARCIAL", 
        conflict: "Crítico", 
        info: "O epicentro do país. A Segurança Pública (caça a demônios), a Kamunabi (ameaças arcanas) e a JAA operam aqui. É o palco de confrontos catastróficos diários envolvendo a Ordem, Demônios Primordiais e o Hishaku." 
    },
    chubu: { 
        name: "CHUBU", 
        org: "Mercenários", 
        leader: "Descentralizado", 
        status: "ZONA NEUTRA", 
        conflict: "Médio", 
        info: "Polo industrial e território de armistício não-oficial. Maior concentração de caçadores independentes. A Kamunabi patrulha a área constantemente em busca de sobreviventes do Clã Rokuhira e pistas das Yotos roubadas." 
    },
    kansai: { 
        name: "KANSAI (KYOTO/OSAKA)", 
        org: "Clã Sazanami & Clã Kyonagi", 
        leader: "Kyora Sazanami", 
        status: "DOMÍNIO DA YAKUZA", 
        conflict: "Alto", 
        info: "O submundo dita as leis. Sede do gigantesco Leilão Rakuzaichi protegido pela força de choque Tou. A Kamunabi tenta se infiltrar constantemente para desmantelar a venda de Lâminas Encantadas e anomalias." 
    },
    chugoku: { 
        name: "CHUGOKU", 
        org: "Clã Masumi (Suporte Kamunabi)", 
        leader: "Chefe do Clã Masumi", 
        status: "SUPRESSÃO MÁGICA", 
        conflict: "Baixo", 
        info: "Reduto do quarto Grande Clã. Operam como conselheiros táticos da Kamunabi, mantendo uma rede de barreiras invisíveis na região para detectar a entrada de assassinos do Grupo do X ou agentes do Hishaku." 
    },
    shikoku: { 
        name: "SHIKOKU", 
        org: "Grupo do X (Slur)", 
        leader: "Uzuki", 
        status: "QUARENTENA TERRORISTA", 
        conflict: "Extremo", 
        info: "A ilha inteira caiu sob o controle de assassinos rebeldes e desertores. A JAA e a Ordem tentam repetidas infiltrações para assassinar Uzuki, transformando a região em uma fortaleza anárquica e impenetrável." 
    },
    kyushu: { 
        name: "KYUSHU", 
        org: "Hishaku", 
        leader: "Yura", 
        status: "INFILTRAÇÃO OCULTA", 
        conflict: "Alto", 
        info: "Oficialmente uma zona comercial ativa, mas as docas e o submundo foram silenciosamente corrompidos pelo culto Hishaku. Eles contrabandeiam armas e preparam rituais catastróficos, sempre fugindo do radar da Kamunabi." 
    }
};