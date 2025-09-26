// Painel admin simples (mock, localStorage)
const senhaCorreta = 'bandeirantesadm123';
const loginForm = document.getElementById('loginForm');
const adminLogin = document.getElementById('adminLogin');
const adminPanel = document.getElementById('adminPanel');
const addFotoForm = document.getElementById('addFotoForm');
const fotosAdmin = document.getElementById('fotosAdmin');
const logoutBtn = document.getElementById('logoutBtn');

function renderFotos() {
    const fotos = JSON.parse(localStorage.getItem('galeriaFotos') || '[]');
    fotosAdmin.innerHTML = '';
    if (fotos.length === 0) {
        fotosAdmin.innerHTML = '<p>Nenhuma foto cadastrada.</p>';
        return;
    }
    fotos.forEach((f, i) => {
        const el = document.createElement('div');
        el.className = 'galeria-item';
        el.innerHTML = `<img src="${f.img}" alt="${f.desc}" style="height:100px;object-fit:cover;"> <div class="desc">${f.desc}</div> <div class="categoria">${f.cat}</div> <button onclick="excluirFoto(${i})">Excluir</button>`;
        fotosAdmin.appendChild(el);
    });
}
window.excluirFoto = function(idx) {
    let fotos = JSON.parse(localStorage.getItem('galeriaFotos') || '[]');
    fotos.splice(idx, 1);
    localStorage.setItem('galeriaFotos', JSON.stringify(fotos));
    renderFotos();
};
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    if (document.getElementById('senha').value === senhaCorreta) {
        adminLogin.style.display = 'none';
        adminPanel.style.display = 'block';
        renderFotos();
    } else {
        alert('Senha incorreta!');
    }
});
addFotoForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const desc = document.getElementById('descFoto').value;
    const cat = document.getElementById('catFoto').value;
    const img = document.getElementById('urlFoto').value;
    let fotos = JSON.parse(localStorage.getItem('galeriaFotos') || '[]');
    fotos.push({desc, cat, img});
    localStorage.setItem('galeriaFotos', JSON.stringify(fotos));
    renderFotos();
    addFotoForm.reset();
});
logoutBtn.addEventListener('click', function() {
    adminPanel.style.display = 'none';
    adminLogin.style.display = 'block';
});
