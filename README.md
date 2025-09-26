# Bandeirantes Serralheria - Website Institucional

## Descrição
Site institucional moderno, responsivo e dinâmico para a Bandeirantes Serralheria, desenvolvido com HTML5, CSS3 e JavaScript puro. O projeto foca em performance, design industrial, experiência mobile e facilidade de administração de portfólio.

## Funcionalidades
- **Design Responsivo:** Layout mobile-first, adaptável a qualquer dispositivo.
- **Paleta Industrial:** Tons escuros (grafite/preto) com laranja, amarelo e azul como destaques.
- **Menu Hamburger:** Menu principal com transição suave, centralizado e funcional no mobile.
- **Banner com GIF:** Seção Home com imagem de fundo animada (GIF).
- **Serviços:** Lista detalhada dos principais serviços oferecidos.
- **Galeria Dinâmica:** Portfólio de projetos com filtro por categoria, alimentado pelo painel admin.
- **Painel Admin:** Login protegido por senha, permite adicionar, excluir e editar fotos da galeria (mock via localStorage).
- **Chatbot Centralizado:** Widget de chat com respostas automáticas para dúvidas frequentes e palavras-chave.
- **Contato Completo:** Formulário, WhatsApp, telefone, e-mail e mapa interativo do Google Maps.
- **Partículas de Fundo:** Efeito visual moderno com partículas animadas no background.

## Estrutura de Pastas
```
├── assets/
│   └── img/           # Imagens do site e galeria
├── admin.html         # Painel administrativo
├── admin.js           # Lógica do painel admin
├── index.html         # Página principal
├── script.js          # Scripts do site
├── style.css          # Estilos globais
└── README.md          # Documentação
```

## Como Usar
1. **Abra o arquivo `index.html`** em seu navegador para acessar o site.
2. **Acesse o painel admin** clicando na engrenagem no header (antes da logo). Use a senha: `bandeirantesadm123`.
3. **Adicione/Remova fotos** na galeria pelo painel admin. As imagens são salvas localmente (localStorage).
4. **Navegue pelo menu** e utilize o chatbot para dúvidas rápidas.

## Tecnologias Utilizadas
- HTML5
- CSS3 (mobile-first, flexbox, animações)
- JavaScript (ES6+)
- Google Fonts (Roboto)

## Palavras-chave do Chatbot
- endereço, telefone, contato, dono, tempo de mercado, serviços, tempo de realização, orçamento, soldagem, portão

## Observações
- O painel admin é um mock: não há backend, as fotos são salvas apenas no navegador.
- Para produção real, recomenda-se integrar um backend seguro para autenticação e upload de imagens.

## Autor
Desenvolvido por Bandeirantes Serralheria com apoio de GitHub Copilot.
