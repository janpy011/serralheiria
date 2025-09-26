// Partículas de fundo (canvas)
window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('particles-bg');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let w = window.innerWidth, h = window.innerHeight;
        canvas.width = w;
        canvas.height = h;
        let particles = [];
        for (let i = 0; i < 60; i++) {
            particles.push({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 2.5 + 1.5,
                dx: (Math.random() - 0.5) * 0.7,
                dy: (Math.random() - 0.5) * 0.7,
                color: [
                    '#ff9800', '#ffd600', '#2196f3', '#fff', '#444'
                ][Math.floor(Math.random() * 5)]
            });
        }
        function draw() {
            ctx.clearRect(0, 0, w, h);
            for (let p of particles) {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, 2 * Math.PI);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = 0.18;
                ctx.fill();
                ctx.globalAlpha = 1;
                p.x += p.dx;
                p.y += p.dy;
                if (p.x < 0 || p.x > w) p.dx *= -1;
                if (p.y < 0 || p.y > h) p.dy *= -1;
            }
            requestAnimationFrame(draw);
        }
        draw();
        window.addEventListener('resize', () => {
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = w;
            canvas.height = h;
        });
    }

    // Menu hamburger mobile
    const menuHamburger = document.getElementById('menuHamburger');
    const navUl = document.querySelector('.nav-principal ul');
    menuHamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        navUl.classList.toggle('open');
        menuMobileAnim();
    });
    // Fecha o menu ao clicar fora
    document.addEventListener('click', (e) => {
        if (!menuHamburger.contains(e.target) && !navUl.contains(e.target)) {
            navUl.classList.remove('open');
            menuMobileAnim();
        }
    });
    // Fecha o menu ao clicar em um link
    navUl.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navUl.classList.remove('open');
            menuMobileAnim();
        });
    });

    // Galeria dinâmica (mock)
    const galeriaLista = document.getElementById('galeriaLista');
    const fotos = [
        {img: 'assets/img/estrutura1.jpg', desc: 'Galpão metálico', cat: 'estruturas'},
        {img: 'assets/img/portao1.jpg', desc: 'Portão basculante', cat: 'portoes'},
        {img: 'assets/img/corrimao1.jpg', desc: 'Corrimão inox', cat: 'corrimaos'},
        {img: 'assets/img/solda1.jpg', desc: 'Soldagem TIG', cat: 'soldagem'},
        {img: 'assets/img/estrutura2.jpg', desc: 'Mezanino industrial', cat: 'estruturas'},
        {img: 'assets/img/portao2.jpg', desc: 'Portão de correr', cat: 'portoes'},
        {img: 'assets/img/corrimao2.jpg', desc: 'Guarda-corpo aço carbono', cat: 'corrimaos'},
        {img: 'assets/img/solda2.jpg', desc: 'Solda MIG', cat: 'soldagem'}
    ];
    function renderGaleria(cat) {
        galeriaLista.innerHTML = '';
        fotos.filter(f => cat === 'todas' || f.cat === cat).forEach(f => {
            const el = document.createElement('div');
            el.className = 'galeria-item';
            el.innerHTML = `<img src="${f.img}" alt="${f.desc}"><div class="desc">${f.desc}</div><div class="categoria">${f.cat.charAt(0).toUpperCase() + f.cat.slice(1)}</div>`;
            galeriaLista.appendChild(el);
        });
    }
    renderGaleria('todas');
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            renderGaleria(this.dataset.categoria);
        });
    });

    // Chatbot centralizado
    const chatForm = document.getElementById('chatFormCentral');
    const chatInput = document.getElementById('chatInputCentral');
    const chatBody = document.getElementById('chatBodyCentral');
    // Mensagem inicial detalhada
    chatBody.innerHTML = `<div class="msg bot">Olá! Sou o assistente virtual da Bandeirantes Serralheria.<br>
    Posso tirar dúvidas sobre: <b>endereço</b>, <b>telefone</b>, <b>contato</b>, <b>dono da empresa</b>, <b>tempo de mercado</b>, <b>serviços realizados</b>, <b>tempo de realização de serviço</b>.<br>
    Palavras-chave: <i>endereço, telefone, contato, dono, tempo de mercado, serviços, tempo de realização</i>.</div>`;
    chatForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const msg = chatInput.value.trim();
        if (!msg) return;
        chatBody.innerHTML += `<div class="msg user">${msg}</div>`;
        setTimeout(() => {
            let resposta = '';
            const m = msg.toLowerCase();
            if (m.includes('orçamento')) resposta = 'Para orçamento, envie detalhes do seu projeto ou entre em contato pelo WhatsApp.';
            else if (m.includes('solda') || m.includes('soldagem')) resposta = 'Oferecemos solda MIG, TIG e eletrodo. Precisa de manutenção ou fabricação?';
            else if (m.includes('portão')) resposta = 'Trabalhamos com portões de correr, basculantes, automáticos e manuais.';
            else if (m.includes('endereço')) resposta = 'Estamos na Av. Industrial, 1234 - Centro, Cidade/UF.';
            else if (m.includes('telefone')) resposta = 'Nosso telefone é (11) 99999-9999.';
            else if (m.includes('contato')) resposta = 'Você pode falar conosco pelo WhatsApp, telefone ou e-mail.';
            else if (m.includes('dono')) resposta = 'O proprietário da empresa é João Bandeirantes.';
            else if (m.includes('tempo de mercado')) resposta = 'Estamos há mais de 20 anos no mercado de serralheria.';
            else if (m.includes('serviços')) resposta = 'Realizamos estruturas metálicas, portões, corrimãos, soldagem e muito mais.';
            else if (m.includes('tempo de realiza') || m.includes('prazo')) resposta = 'O tempo de realização depende do serviço, mas buscamos sempre agilidade e qualidade.';
            else resposta = 'Obrigado pelo contato! Em breve responderemos.';
            chatBody.innerHTML += `<div class="msg bot">${resposta}</div>`;
            chatBody.scrollTop = chatBody.scrollHeight;
        }, 600);
        chatInput.value = '';
        chatBody.scrollTop = chatBody.scrollHeight;
    });
});
    // Menu hamburger suave da direita (mobile <= 768px)
    function menuMobileAnim() {
        const navUl = document.querySelector('.nav-principal ul');
        if (!navUl) return;
        if (window.innerWidth <= 768) {
            navUl.style.transition = 'right 0.35s cubic-bezier(.77,0,.18,1), opacity 0.25s';
            navUl.style.position = 'fixed';
            navUl.style.top = '70px';
            navUl.style.right = navUl.classList.contains('open') ? '0' : '-220px';
            navUl.style.width = '200px';
            navUl.style.height = 'calc(100vh - 70px)';
            navUl.style.background = '#23272aee';
            navUl.style.flexDirection = 'column';
            navUl.style.boxShadow = '0 4px 24px #0007';
            navUl.style.borderRadius = '0 0 0 12px';
            navUl.style.opacity = navUl.classList.contains('open') ? '1' : '0';
            navUl.style.zIndex = '30';
        } else {
            navUl.removeAttribute('style');
        }
    }
    menuHamburger.addEventListener('click', () => {
        navUl.classList.toggle('open');
        menuMobileAnim();
    });
    window.addEventListener('resize', menuMobileAnim);
    // Inicializa estado correto ao carregar
    menuMobileAnim();
