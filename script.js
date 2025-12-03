let currentFontSize = 100; 
const MIN_FONT_SIZE = 80;
const MAX_FONT_SIZE = 150;
const FONT_STEP = 10;


const THEMES = {
    light: 'light-theme',
    dark: 'dark-theme',
    highContrast: 'high-contrast-theme'
};

const STORAGE_KEYS = {
    fontSize: 'edacessivel-font-size',
    theme: 'edacessivel-theme',
    contrast: 'edacessivel-high-contrast',
    spacing: 'edacessivel-spacing',
    dyslexia: 'edacessivel-dyslexia'
};


document.addEventListener('DOMContentLoaded', function() {
    initializeAccessibility();
    setupEventListeners();
    loadUserPreferences();
});


function initializeAccessibility() {
    
    if (!document.body.classList.contains('dark-theme') &&
        !document.body.classList.contains('high-contrast-theme')) {
        document.body.classList.add('light-theme');
    }
    
    
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        
        const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
        if (!savedTheme) {
            applyTheme('dark');
        }
    }
}

function setupEventListeners() {

    document.getElementById('font-increase-btn').addEventListener('click', increaseFontSize);
    document.getElementById('font-decrease-btn').addEventListener('click', decreaseFontSize);
    document.getElementById('font-reset-btn').addEventListener('click', resetFontSize);
    document.getElementById('theme-toggle-btn').addEventListener('click', toggleTheme);
    document.getElementById('contrast-toggle-btn').addEventListener('click', toggleContrast);
    document.getElementById('spacing-toggle-btn').addEventListener('click', toggleSpacing);
    document.getElementById('dyslexia-toggle-btn').addEventListener('click', toggleDyslexiaFont);

    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            updateActiveNavLink(this);
        });
    });

    
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    
    document.querySelectorAll('.course-button').forEach(button => {
        button.addEventListener('click', handleCourseEnrollment);
    });

    
    document.addEventListener('keydown', handleKeyboardShortcuts);

    
    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
            if (!localStorage.getItem(STORAGE_KEYS.theme)) {
                applyTheme(e.matches ? 'dark' : 'light');
            }
        });
    }
}


function increaseFontSize() {
    if (currentFontSize < MAX_FONT_SIZE) {
        currentFontSize += FONT_STEP;
        applyFontSize();
        saveFontSize();
        announceAccessibilityChange(`Tamanho da fonte aumentado para ${currentFontSize}%`);
    }
}

function decreaseFontSize() {
    if (currentFontSize > MIN_FONT_SIZE) {
        currentFontSize -= FONT_STEP;
        applyFontSize();
        saveFontSize();
        announceAccessibilityChange(`Tamanho da fonte diminuído para ${currentFontSize}%`);
    }
}

function resetFontSize() {
    currentFontSize = 100;
    applyFontSize();
    saveFontSize();
    announceAccessibilityChange('Tamanho da fonte redefinido para padrão');
}

function applyFontSize() {
    const percentageMultiplier = currentFontSize / 100;
    document.documentElement.style.fontSize = (16 * percentageMultiplier) + 'px';
}

function saveFontSize() {
    localStorage.setItem(STORAGE_KEYS.fontSize, currentFontSize);
}


function toggleTheme() {
    const currentTheme = getCurrentTheme();
    let newTheme;

    if (currentTheme === 'dark') {
        newTheme = 'light';
    } else if (currentTheme === 'light') {
        newTheme = 'dark';
    } else {
        newTheme = 'light';
    }

    applyTheme(newTheme);
    saveTheme(newTheme);
}

function applyTheme(themeName) {
    
    document.body.classList.remove('light-theme', 'dark-theme', 'high-contrast-theme');
    
    
    if (themeName === 'dark') {
        document.body.classList.add('dark-theme');
        updateThemeButton('🌙');
    } else if (themeName === 'high-contrast') {
        document.body.classList.add('high-contrast-theme');
        updateThemeButton('◐');
    } else {
        document.body.classList.add('light-theme');
        updateThemeButton('☀️');
    }

    const themeName_display = themeName === 'dark' ? 'Tema Escuro' : 
                              themeName === 'high-contrast' ? 'Alto Contraste' : 'Tema Claro';
    announceAccessibilityChange(`${themeName_display} ativado`);
}

function getCurrentTheme() {
    if (document.body.classList.contains('dark-theme')) {
        return 'dark';
    } else if (document.body.classList.contains('high-contrast-theme')) {
        return 'high-contrast';
    } else {
        return 'light';
    }
}

function updateThemeButton(emoji) {
    const themeBtn = document.getElementById('theme-toggle-btn');
    themeBtn.querySelector('[aria-hidden="true"]').textContent = emoji;
}

function saveTheme(themeName) {
    localStorage.setItem(STORAGE_KEYS.theme, themeName);
}


function toggleContrast() {
    const contrastBtn = document.getElementById('contrast-toggle-btn');
    const isHighContrast = document.body.classList.contains('high-contrast-theme');

    if (isHighContrast) {
        
        const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
        applyTheme(savedTheme);
        localStorage.removeItem(STORAGE_KEYS.contrast);
        contrastBtn.classList.remove('active');
        announceAccessibilityChange('Alto contraste desativado');
    } else {
        
        applyTheme('high-contrast');
        localStorage.setItem(STORAGE_KEYS.contrast, 'true');
        contrastBtn.classList.add('active');
        announceAccessibilityChange('Alto contraste ativado');
    }
}


// ... (código antes de toggleSpacing)

function toggleSpacing() {
    const spacingBtn = document.getElementById('spacing-toggle-btn');
    const hasSpacing = document.body.classList.contains('increase-spacing');

    if (hasSpacing) {
        document.body.classList.remove('increase-spacing');
        localStorage.removeItem(STORAGE_KEYS.spacing);
        if (spacingBtn) spacingBtn.classList.remove('active');
        announceAccessibilityChange('Espaçamento aumentado desativado');
    } else {
        document.body.classList.add('increase-spacing');
        localStorage.setItem(STORAGE_KEYS.spacing, 'true');
        if (spacingBtn) spacingBtn.classList.add('active');
        announceAccessibilityChange('Espaçamento aumentado ativado.');
    }
}


function toggleDyslexiaFont() {
    const dyslexiaBtn = document.getElementById('dyslexia-toggle-btn');
    const hasDyslexiaFont = document.body.classList.contains('dyslexia-font');

    if (hasDyslexiaFont) {
        document.body.classList.remove('dyslexia-font');
        localStorage.removeItem(STORAGE_KEYS.dyslexia);
        if (dyslexiaBtn) dyslexiaBtn.classList.remove('active');
        announceAccessibilityChange('Modo dislexia desativado');
    } else {
        document.body.classList.add('dyslexia-font');
        localStorage.setItem(STORAGE_KEYS.dyslexia, 'true');
        if (dyslexiaBtn) dyslexiaBtn.classList.add('active');
        announceAccessibilityChange('Modo dislexia ativado. Fonte otimizada para leitura');
    }
}


function loadUserPreferences() {
    
    const savedFontSize = localStorage.getItem(STORAGE_KEYS.fontSize);
    if (savedFontSize) {
        currentFontSize = parseInt(savedFontSize);
        applyFontSize();
    }

    
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (savedTheme) {
        applyTheme(savedTheme);
    }

    
    const savedContrast = localStorage.getItem(STORAGE_KEYS.contrast);
    if (savedContrast === 'true') {
        const contrastBtn = document.getElementById('contrast-toggle-btn');
        applyTheme('high-contrast');
        contrastBtn.classList.add('active');
    }

    
    const savedSpacing = localStorage.getItem(STORAGE_KEYS.spacing);
    if (savedSpacing === 'true') {
        const spacingBtn = document.getElementById('spacing-toggle-btn');
        document.body.classList.add('increase-spacing');
        if (spacingBtn) spacingBtn.classList.add('active');
    }
    
    const savedDyslexia = localStorage.getItem(STORAGE_KEYS.dyslexia);
    if (savedDyslexia === 'true') {
        const dyslexiaBtn = document.getElementById('dyslexia-toggle-btn');
        document.body.classList.add('dyslexia-font');
        if (dyslexiaBtn) dyslexiaBtn.classList.add('active');
    }
}


function updateActiveNavLink(clickedLink) {
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    
    clickedLink.classList.add('active');
}


window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 200 && window.pageYOffset < sectionTop + sectionHeight - 200) {
            currentSection = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === currentSection) {
            link.classList.add('active');
        }
    });
});


function handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    const feedback = document.getElementById('form-feedback');

    
    if (!name || !email || !subject || !message) {
        showFormError('Por favor, preencha todos os campos');
        return;
    }

    if (!isValidEmail(email)) {
        showFormError('Por favor, insira um e-mail válido');
        return;
    }

    
    feedback.textContent = 'Enviando mensagem...';
    feedback.classList.remove('error');
    feedback.classList.remove('success');

    setTimeout(() => {
        showFormSuccess('Mensagem enviada com sucesso! Obrigado por entrar em contato.');
        form.reset();
    }, 1500);
}

function showFormError(message) {
    const feedback = document.getElementById('form-feedback');
    feedback.textContent = '❌ ' + message;
    feedback.classList.remove('success');
    feedback.classList.add('error');
    announceAccessibilityChange('Erro: ' + message);
}

function showFormSuccess(message) {
    const feedback = document.getElementById('form-feedback');
    feedback.textContent = '✅ ' + message;
    feedback.classList.remove('error');
    feedback.classList.add('success');
    announceAccessibilityChange(message);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}


// Dados dos cursos para o modal
const cursosDetalhes = {
    informatica: {
        nome: 'Introdução à Informática',
        descricao: 'Aprenda a usar o computador do zero! Este curso cobre desde o básico até dicas práticas para o dia a dia digital, com linguagem simples e exemplos reais.',
        precos: [
            { plano: 'Mensal', valor: 'R$ 59,00' },
            { plano: 'Semestral', valor: 'R$ 299,00' },
            { plano: 'Anual', valor: 'R$ 499,00' }
        ],
        cargaHoraria: '30h',
        publico: 'Iniciantes, idosos, pessoas com pouca experiência digital',
        prerequisitos: 'Nenhum',
        beneficios: ['Certificado digital', 'Acesso a tutoriais em vídeo', 'Suporte via WhatsApp'],
        conteudo: [
            'Partes do computador e periféricos',
            'Como usar mouse, teclado e tela',
            'Navegação segura na internet',
            'E-mail, redes sociais e aplicativos úteis',
            'Dicas de segurança digital para o dia a dia',
            'Armazenamento de arquivos e organização de pastas',
            'Instalação e remoção de programas',
            'Noções de nuvem e backup',
            'Acessibilidade digital: recursos para todos',
            'Resolução de problemas comuns no computador'
        ],
        destaque: 'Ideal para quem nunca usou computador ou quer ajudar familiares a entrar no mundo digital!'
    },
    matematica: {
        nome: 'Matemática Fundamental',
        descricao: 'Domine a matemática do cotidiano! Aprenda de forma prática, com exemplos do dia a dia e exercícios interativos.',
        precos: [
            { plano: 'Mensal', valor: 'R$ 69,00' },
            { plano: 'Semestral', valor: '349,00' },
            { plano: 'Anual', valor: 'R$ 599,00' }
        ],
        cargaHoraria: '40h',
        publico: 'Estudantes do ensino fundamental, adultos',
        prerequisitos: 'Conhecimentos básicos de matemática',
        beneficios: ['Exercícios interativos', 'Material para impressão', 'Grupo de estudos'],
        conteudo: [
            'Operações básicas: adição, subtração, multiplicação e divisão',
            'Frações, decimais e números racionais',
            'Porcentagem, proporção e regra de três',
            'Juros simples e compostos',
            'Equações do 1º e 2º grau',
            'Matrizes, determinantes e sistemas lineares',
            'Geometria plana e espacial',
            'Médias, moda, mediana e estatística básica',
            'Gráficos e interpretação de dados',
            'Problemas do ENEM e vestibulares',
            'Jogos matemáticos para fixação',
            'Desafios semanais e simulados'
        ],
        destaque: 'Perfeito para quem quer perder o medo da matemática e aplicar o conhecimento na vida real!'
    },
    portugues: {
        nome: 'Português e Escrita',
        descricao: 'Melhore sua comunicação! Aprenda gramática, ortografia e redação de forma leve, com dicas práticas para o dia a dia.',
        precos: [
            { plano: 'Mensal', valor: 'R$ 79,00' },
            { plano: 'Semestral', valor: '399,00' },
            { plano: 'Anual', valor: 'R$ 699,00' }
        ],
        cargaHoraria: '35h',
        publico: 'Jovens, adultos, pessoas que querem melhorar a escrita',
        prerequisitos: 'Ensino fundamental completo',
        beneficios: ['Correção de redações', 'Aulas ao vivo', 'Material multimídia'],
        conteudo: [
            'Gramática essencial: classes de palavras, concordância, regência',
            'Ortografia, acentuação e pontuação',
            'Redação: estrutura, coesão e coerência',
            'Leitura interpretativa e análise de textos',
            'Figuras de linguagem e recursos estilísticos',
            'Produção de textos para ENEM e concursos',
            'Dicas para escrever melhor em redes sociais e no trabalho',
            'Literatura brasileira: principais autores e obras',
            'Gêneros textuais: carta, artigo, crônica, dissertação',
            'Prática de revisão textual',
            'Oficinas de leitura e escrita',
            'Simulados e desafios de escrita'
        ],
        destaque: 'Indicado para quem quer se destacar na escola, no trabalho ou em concursos!'
    },
    historia: {
        nome: 'História e Cidadania',
        descricao: 'Entenda o passado para transformar o futuro! Curso com debates, vídeos e atividades para formar cidadãos críticos.',
        precos: [
            { plano: 'Mensal', valor: 'R$ 65,00' },
            { plano: 'Semestral', valor: '319,00' },
            { plano: 'Anual', valor: 'R$ 549,00' }
        ],
        cargaHoraria: '32h',
        publico: 'Todos os públicos',
        prerequisitos: 'Nenhum',
        beneficios: ['Debates online', 'Acesso a documentários', 'Certificado de participação'],
        conteudo: [
            'História do Brasil: colônia, império e república',
            'História mundial: antiguidade, idade média, moderna e contemporânea',
            'Direitos humanos e cidadania',
            'Cultura, sociedade e movimentos sociais',
            'Constituição e leis brasileiras',
            'Diversidade cultural e étnica',
            'Atividades práticas e debates',
            'Projetos de cidadania ativa',
            'História das mulheres, indígenas e negros',
            'Educação para a paz e tolerância',
            'Análise de fontes históricas',
            'Simulados e desafios históricos'
        ],
        destaque: 'Para quem quer entender o mundo e fazer a diferença na sociedade!'
    },
    ciencias: {
        nome: 'Ciências Naturais',
        descricao: 'Descubra os mistérios da natureza! Curso com experimentos, vídeos e curiosidades sobre o corpo humano e o meio ambiente.',
        precos: [
            { plano: 'Mensal', valor: 'R$ 75,00' },
            { plano: 'Semestral', valor: '359,00' },
            { plano: 'Anual', valor: 'R$ 649,00' }
        ],
        cargaHoraria: '38h',
        publico: 'Curiosos, estudantes, adultos',
        prerequisitos: 'Nenhum',
        beneficios: ['Experimentos práticos', 'Quiz interativo', 'Material ilustrado'],
        conteudo: [
            'Biologia humana: sistemas do corpo, saúde e prevenção',
            'Ecologia: cadeias alimentares, ciclos naturais, sustentabilidade',
            'Química básica: átomos, moléculas, misturas e reações',
            'Física do cotidiano: energia, força, movimento',
            'Astronomia: planetas, estrelas e universo',
            'Genética e evolução',
            'Meio ambiente e reciclagem',
            'Curiosidades científicas e experimentos caseiros',
            'Saúde e bem-estar',
            'Ciência no dia a dia',
            'Simulados e desafios científicos',
            'Projetos de investigação'
        ],
        destaque: 'Ideal para quem ama ciência e quer aprender de forma divertida!'
    },
    arte: {
        nome: 'Arte e Criatividade',
        descricao: 'Desperte seu lado criativo! Curso com aulas práticas, desafios e galeria virtual para você mostrar seu talento.',
        precos: [
            { plano: 'Mensal', valor: 'R$ 89,00' },
            { plano: 'Semestral', valor: '429,00' },
            { plano: 'Anual', valor: 'R$ 799,00' }
        ],
        cargaHoraria: '28h',
        publico: 'Todos os públicos',
        prerequisitos: 'Vontade de aprender',
        beneficios: ['Galeria virtual', 'Aulas práticas', 'Desafios criativos'],
        conteudo: [
            'Desenho básico: formas, proporção, perspectiva',
            'Pintura: técnicas, cores, materiais',
            'Música: ritmo, melodia, instrumentos',
            'Expressão artística: teatro, dança, performance',
            'História da arte: principais movimentos e artistas',
            'Projetos criativos para todas as idades',
            'Artesanato e reciclagem',
            'Fotografia e vídeo',
            'Criação de portfólio',
            'Oficinas e desafios semanais',
            'Exposição virtual dos trabalhos',
            'Aulas especiais com convidados'
        ],
        destaque: 'Para quem quer se expressar, relaxar e desenvolver novas habilidades!'
    }
};

function handleCourseEnrollment(e) {
    const cursoKey = e.target.getAttribute('data-curso');
    if (!cursoKey || !cursosDetalhes[cursoKey]) return;
    const curso = cursosDetalhes[cursoKey];
    let html = `
        <div class="modal-curso-header">
            <h2>${curso.nome}</h2>
            <span class="modal-curso-carga"><strong>Carga horária:</strong> ${curso.cargaHoraria}</span>
        </div>
        <div class="modal-curso-horizontal">
            <div class="modal-curso-col modal-curso-col1">
                <div class="modal-curso-destaque"><span>${curso.destaque}</span></div>
                <div class="modal-curso-descricao">${curso.descricao}</div>
                <div class="modal-curso-publico"><strong>Público-alvo:</strong> ${curso.publico}</div>
                <div class="modal-curso-prereq"><strong>Pré-requisitos:</strong> ${curso.prerequisitos}</div>
                <div class="modal-curso-beneficios"><strong>Benefícios:</strong><ul>${curso.beneficios.map(b => `<li>${b}</li>`).join('')}</ul></div>
            </div>
            <div class="modal-curso-col modal-curso-col2">
                <div class="modal-curso-conteudo">
                    <strong>O que você vai aprender:</strong>
                    <ol>${curso.conteudo.map(c => `<li>${c}</li>`).join('')}</ol>
                </div>
                <div class="modal-curso-tabela-wrapper">
                    <table class='modal-table'>
                        <caption>Planos e Preços</caption>
                        <thead>
                            <tr><th>Plano</th><th>Preço</th></tr>
                        </thead>
                        <tbody>
                            ${curso.precos.map(p => `<tr><td>${p.plano}</td><td>${p.valor}</td></tr>`).join('')}
                        </tbody>
                    </table>
                </div>
                <button class='modal-inscrever' tabindex='0' data-curso="${cursoKey}">Realizar inscrição</button>
            </div>
        </div>`;
    document.getElementById('modal-detalhes').innerHTML = html;
    document.getElementById('modal-inscricao').style.display = 'flex';
    document.getElementById('modal-inscricao').focus();
}

// Modal PIX
function abrirModalPix(cursoKey) {
    const curso = cursosDetalhes[cursoKey];
    let html = `
        <div class="modal-pix-header">
            <h2>Pagamento via PIX</h2>
            <p>Escolha o plano desejado para o curso <strong>${curso.nome}</strong>:</p>
        </div>
        <form id="pix-form">
            <div class="modal-pix-planos">
                ${curso.precos.map((p, i) => `
                    <label class="pix-radio">
                        <input type="radio" name="pix-plano" value="${p.valor}" ${i === 0 ? 'checked' : ''}>
                        <span>${p.plano} - <strong>${p.valor}</strong></span>
                    </label>
                `).join('')}
            </div>
            <button type="submit" class="pix-confirmar">Confirmar Plano</button>
        </form>
        <div id="pix-info" style="display:none; margin-top:2rem;">
            <div class="pix-qrcode">
                <img src="imagem/qrcode.jpeg" alt="QR Code PIX" style="width:180px;height:180px;object-fit:cover;border-radius:12px;box-shadow:0 2px 12px #ffd54f30;background:#fffbe7;padding:0.5rem;" />
            </div>
            <div class="pix-chave">
                <strong>Chave PIX:</strong> <span class="pix-chavex">38 984222930</span>
            </div>
            <div class="pix-obs">Após o pagamento, envie o comprovante para nosso e-mail para liberar seu acesso!</div>
        </div>
    `;
    document.getElementById('modal-pix-detalhes').innerHTML = html;
    document.getElementById('modal-pix').style.display = 'flex';
    document.getElementById('modal-pix').focus();

    // Formulário de escolha do plano
    document.getElementById('pix-form').onsubmit = function(ev) {
        ev.preventDefault();
        document.getElementById('pix-info').style.display = 'block';
    };
}

// Fecha modais
function fecharModalInscricao() {
    document.getElementById('modal-inscricao').style.display = 'none';
}
function fecharModalPix() {
    document.getElementById('modal-pix').style.display = 'none';
}

// Eventos dos botões de fechar
if (document.querySelector('.modal-close')) {
    document.querySelector('.modal-close').addEventListener('click', fecharModalInscricao);
}
if (document.querySelector('.modal-pix-close')) {
    document.querySelector('.modal-pix-close').addEventListener('click', fecharModalPix);
}

// Evento do botão de inscrição
if (document.getElementById('modal-detalhes')) {
    document.getElementById('modal-detalhes').addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-inscrever')) {
            const cursoKey = e.target.getAttribute('data-curso');
            fecharModalInscricao();
            setTimeout(() => abrirModalPix(cursoKey), 350);
        }
    });
}


function handleKeyboardShortcuts(e) {
    
    if (e.altKey && e.key === '1') {
        increaseFontSize();
        e.preventDefault();
    }
    
    else if (e.altKey && e.key === '2') {
        decreaseFontSize();
        e.preventDefault();
    }
    
    else if (e.altKey && e.key === '3') {
        resetFontSize();
        e.preventDefault();
    }
    
    else if (e.altKey && e.key === '4') {
        toggleTheme();
        e.preventDefault();
    }
    
    else if (e.altKey && e.key === '5') {
        toggleContrast();
        e.preventDefault();
    }
    
    else if (e.altKey && e.key === '6') {
        toggleSpacing();
        e.preventDefault();
    }
    
    else if (e.altKey && e.key === '7') {
        toggleDyslexiaFont();
        e.preventDefault();
    }
    
    else if (e.altKey && e.key === '0') {
        document.getElementById('main-content').focus();
        e.preventDefault();
    }
}


function announceAccessibilityChange(message) {
    
    let announcement = document.getElementById('accessibility-announcement');
    
    if (!announcement) {
        announcement = document.createElement('div');
        announcement.id = 'accessibility-announcement';
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.style.position = 'absolute';
        announcement.style.left = '-10000px';
        announcement.style.width = '1px';
        announcement.style.height = '1px';
        announcement.style.overflow = 'hidden';
        document.body.appendChild(announcement);
    }
    
    announcement.textContent = message;
}


function loadUserPreferences() {
    
    const savedFontSize = localStorage.getItem(STORAGE_KEYS.fontSize);
    if (savedFontSize) {
        currentFontSize = parseInt(savedFontSize);
        applyFontSize();
    }

    
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (savedTheme) {
        applyTheme(savedTheme);
    }

    
    const savedContrast = localStorage.getItem(STORAGE_KEYS.contrast);
    if (savedContrast === 'true') {
        const contrastBtn = document.getElementById('contrast-toggle-btn');
        applyTheme('high-contrast');
        contrastBtn.classList.add('active');
    }

    
    const savedSpacing = localStorage.getItem(STORAGE_KEYS.spacing);
    const savedDyslexia = localStorage.getItem(STORAGE_KEYS.dyslexia);
    if (savedSpacing === 'true' || savedDyslexia === 'true') {
        const spacingBtn = document.getElementById('spacing-toggle-btn');
        const dyslexiaBtn = document.getElementById('dyslexia-toggle-btn');
        document.body.classList.add('increase-spacing');
        if (spacingBtn) spacingBtn.classList.add('active');
        if (dyslexiaBtn) dyslexiaBtn.classList.add('active');
    }
}


const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReducedMotion) {
    document.documentElement.style.scrollBehavior = 'auto';
}


function setupReadingMode() {
    const readingModeBtn = document.createElement('button');
    readingModeBtn.id = 'reading-mode-btn';
    readingModeBtn.className = 'control-btn';
    readingModeBtn.setAttribute('aria-label', 'Modo de leitura');
    readingModeBtn.textContent = '📖';
    
   
}


function speakText(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'pt-BR';
        speechSynthesis.speak(utterance);
    }
}


function addImageDescriptions() {
    const images = document.querySelectorAll('img:not([alt])');
    images.forEach((img, index) => {
        img.setAttribute('alt', `Imagem descritiva ${index + 1}`);
    });
}


function validatePageAccessibility() {
    const issues = [];

    
    document.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(heading => {
        if (!heading.textContent.trim()) {
            issues.push('Heading vazio encontrado');
        }
    });

    
    document.querySelectorAll('a').forEach(link => {
        if (!link.textContent.trim() && !link.getAttribute('aria-label')) {
            issues.push('Link sem texto encontrado');
        }
    });

    
    document.querySelectorAll('button').forEach(button => {
        if (!button.textContent.trim() && !button.getAttribute('aria-label')) {
            issues.push('Botão sem texto encontrado');
        }
    });

    if (issues.length > 0) {
        console.warn('Problemas de acessibilidade encontrados:', issues);
    }
}


if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    validatePageAccessibility();
}


console.log('%c🎯 EduAcessível - Atalhos de Teclado', 'font-size: 16px; font-weight: bold; color: #d4af37;');
console.log('%cAlt + 1: Aumentar fonte', 'font-size: 14px;');
console.log('%cAlt + 2: Diminuir fonte', 'font-size: 14px;');
console.log('%cAlt + 3: Resetar fonte', 'font-size: 14px;');
console.log('%cAlt + 4: Alternar tema', 'font-size: 14px;');
console.log('%cAlt + 5: Alto contraste', 'font-size: 14px;');
console.log('%cAlt + 6: Espaçamento aumentado', 'font-size: 14px;');
console.log('%cAlt + 7: Modo dislexia (fonte otimizada)', 'font-size: 14px;');
console.log('%cAlt + 0: Pular para conteúdo principal', 'font-size: 14px;');
