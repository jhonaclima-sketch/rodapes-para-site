/* ===== ícones SVG (estilo linha) usados dentro dos modelos ===== */
var ICONS = {
  instagram:'<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
  facebook:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  whatsapp:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  youtube:'<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48"/>',
  linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  twitter:'<path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>',
  mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  pin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  cart:'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
  user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  heart:'<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  up:'<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
  send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>'
};
function ic(name, size){
  size = size || 18;
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICONS[name]+'</svg>';
}
function soc(cls, names){
  return '<div class="'+cls+'">' + names.map(function(n){
    return '<a href="#" aria-label="'+n+'">'+ic(n)+'</a>';
  }).join('') + '</div>';
}
var MODELS = [
{n:'Simples Centralizado',c:'Simples',d:'Logo, links e redes sociais no centro. Funciona em qualquer site.',t:'basico claro centro logo links social',
h:'<footer class="r1">\n  <a class="r1-logo" href="#">Minha<span>Marca</span></a>\n  <nav class="r1-links">\n    <a href="#">Início</a><a href="#">Sobre</a><a href="#">Serviços</a><a href="#">Portfólio</a><a href="#">Contato</a>\n  </nav>\n  '+soc('r1-social',['instagram','facebook','whatsapp','youtube'])+'\n  <p class="r1-copy">© 2026 MinhaMarca. Todos os direitos reservados.</p>\n</footer>',
s:'.r1{background:#fff;color:#1f2430;text-align:center;padding:44px 20px 30px;font-family:Arial,sans-serif;border-top:1px solid #e6e8f0}\n.r1-logo{font-size:1.7rem;font-weight:800;color:#1f2430;text-decoration:none}\n.r1-logo span{color:#4f46e5}\n.r1-links{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 26px;margin:20px 0}\n.r1-links a{color:#4b5265;text-decoration:none;font-weight:600}\n.r1-links a:hover{color:#4f46e5}\n.r1-social{display:flex;justify-content:center;gap:12px;margin-bottom:20px}\n.r1-social a{width:42px;height:42px;border-radius:50%;background:#eef0ff;color:#4f46e5;display:grid;place-items:center;transition:.25s}\n.r1-social a:hover{background:#4f46e5;color:#fff;transform:translateY(-3px)}\n.r1-copy{color:#8a90a3;font-size:.88rem;margin:0}'},

{n:'Completo Escuro — 4 Colunas',c:'Completo',d:'O clássico das empresas: sobre, links, serviços, contato e newsletter.',t:'empresa colunas newsletter contato escuro completo',
h:'<footer class="r2">\n  <div class="r2-grid">\n    <div>\n      <a class="r2-logo" href="#">Minha<span>Marca</span></a>\n      <p>Há 10 anos ajudando empresas a crescer com sites rápidos, bonitos e que vendem.</p>\n      '+soc('r2-social',['instagram','facebook','linkedin','youtube'])+'\n    </div>\n    <div><h4>Links rápidos</h4><a href="#">Início</a><a href="#">Sobre nós</a><a href="#">Portfólio</a><a href="#">Blog</a><a href="#">Trabalhe conosco</a></div>\n    <div><h4>Serviços</h4><a href="#">Criação de sites</a><a href="#">Loja virtual</a><a href="#">Identidade visual</a><a href="#">SEO</a><a href="#">Manutenção</a></div>\n    <div>\n      <h4>Receba novidades</h4>\n      <p>Um e-mail por mês, sem spam.</p>\n      <form class="r2-news"><input type="email" placeholder="Seu e-mail" required><button type="submit">Assinar</button></form>\n      <p class="r2-contact">'+ic('mail',16)+' contato@minhamarca.com.br<br>'+ic('phone',16)+' (42) 99999-0000</p>\n    </div>\n  </div>\n  <div class="r2-bar"><span>© 2026 MinhaMarca. Todos os direitos reservados.</span><span><a href="#">Privacidade</a> · <a href="#">Termos de uso</a></span></div>\n</footer>',
s:'.r2{background:#12172b;color:#c6cbdf;font-family:Arial,sans-serif;padding:52px 24px 0}\n.r2-grid{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1.4fr 1fr 1fr 1.3fr;gap:36px;padding-bottom:40px}\n.r2-logo{font-size:1.6rem;font-weight:800;color:#fff;text-decoration:none}\n.r2-logo span{color:#818cf8}\n.r2 p{line-height:1.6;font-size:.94rem}\n.r2 h4{color:#fff;margin:4px 0 16px;font-size:1rem}\n.r2-grid>div>a{display:block;color:#c6cbdf;text-decoration:none;margin-bottom:11px;font-size:.94rem}\n.r2-grid>div>a:hover{color:#fff;padding-left:4px;transition:.2s}\n.r2-social{display:flex;gap:10px;margin-top:18px}\n.r2-social a{width:40px;height:40px;border-radius:10px;background:#1e2545;color:#c6cbdf;display:grid;place-items:center;transition:.25s}\n.r2-social a:hover{background:#4f46e5;color:#fff}\n.r2-news{display:flex;background:#1e2545;border-radius:12px;padding:4px;margin:14px 0}\n.r2-news input{flex:1;min-width:0;background:transparent;border:0;color:#fff;padding:10px;outline:none;font-size:.92rem}\n.r2-news button{background:#4f46e5;color:#fff;border:0;border-radius:9px;padding:10px 16px;font-weight:700;cursor:pointer}\n.r2-contact svg{vertical-align:-3px;margin-right:6px;color:#818cf8}\n.r2-bar{max-width:1100px;margin:0 auto;border-top:1px solid #232a4a;padding:18px 0;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;font-size:.88rem;color:#8a90b5}\n.r2-bar a{color:#8a90b5;text-decoration:none}\n@media(max-width:820px){.r2-grid{grid-template-columns:1fr 1fr}}\n@media(max-width:520px){.r2-grid{grid-template-columns:1fr}}'},

{n:'Degradê Roxo e Azul',c:'Colorido',d:'Fundo em degradê vibrante, ideal para tecnologia e criativos.',t:'gradiente roxo azul colorido tech',
h:'<footer class="r3">\n  <h3>Vamos criar algo incrível juntos?</h3>\n  <p>Conte sua ideia e receba um orçamento sem compromisso.</p>\n  <a class="r3-btn" href="#">Pedir orçamento</a>\n  '+soc('r3-social',['instagram','whatsapp','linkedin','twitter'])+'\n  <div class="r3-links"><a href="#">Início</a><a href="#">Projetos</a><a href="#">Sobre</a><a href="#">Contato</a></div>\n  <p class="r3-copy">© 2026 MinhaMarca · Feito com ♥ no Brasil</p>\n</footer>',
s:'.r3{background:linear-gradient(125deg,#4f46e5,#9333ea 60%,#db2777);color:#fff;text-align:center;padding:52px 20px 28px;font-family:Arial,sans-serif}\n.r3 h3{font-size:clamp(1.5rem,4vw,2.1rem);margin:0 0 10px}\n.r3 p{color:#e9e4ff;margin:0}\n.r3-btn{display:inline-block;margin:24px 0 8px;background:#fff;color:#6d28d9;font-weight:800;text-decoration:none;padding:14px 34px;border-radius:999px;transition:.25s}\n.r3-btn:hover{transform:translateY(-3px);box-shadow:0 14px 30px rgba(0,0,0,.3)}\n.r3-social{display:flex;justify-content:center;gap:12px;margin:22px 0}\n.r3-social a{width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(255,255,255,.55);color:#fff;display:grid;place-items:center;transition:.25s}\n.r3-social a:hover{background:#fff;color:#9333ea}\n.r3-links{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 24px;margin-bottom:18px}\n.r3-links a{color:#fff;text-decoration:none;font-weight:600}\n.r3-copy{font-size:.86rem;color:#ddd2ff}'},

{n:'Minimalista de Linha',c:'Simples',d:'Só o essencial: direitos à esquerda, links à direita. Elegante e leve.',t:'minimalista fino linha discreto portfolio',
h:'<footer class="r4">\n  <span>© 2026 Jonathan Fragoso</span>\n  <nav><a href="#">GitHub</a><a href="#">LinkedIn</a><a href="#">Instagram</a><a href="#">E-mail</a></nav>\n</footer>',
s:'.r4{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:22px 28px;border-top:1px solid #e3e6ee;background:#fff;color:#6b7280;font-family:Arial,sans-serif;font-size:.92rem}\n.r4 nav{display:flex;flex-wrap:wrap;gap:8px 22px}\n.r4 a{color:#374151;text-decoration:none;font-weight:600}\n.r4 a:hover{color:#4f46e5;text-decoration:underline}'},

{n:'Cafeteria Aconchegante',c:'Negócios',d:'Marrom quente, horários e endereço — perfeito para café e padaria.',t:'cafe cafeteria padaria marrom horario endereco',
h:'<footer class="r5">\n  <div class="r5-grid">\n    <div>\n      <div class="r5-logo">☕ Aroma Café</div>\n      <p>Café especial, bolos caseiros e aquele cheirinho de manhã boa, todos os dias.</p>\n      '+soc('r5-social',['instagram','facebook','whatsapp'])+'\n    </div>\n    <div><h4>Horários</h4><p>'+ic('clock',16)+' Seg a Sex · 7h às 19h<br>'+ic('clock',16)+' Sábado · 8h às 18h<br>'+ic('clock',16)+' Domingo · 8h às 12h</p></div>\n    <div><h4>Onde estamos</h4><p>'+ic('pin',16)+' Rua das Flores, 123<br>Centro · Ponta Grossa/PR</p><p>'+ic('phone',16)+' (42) 3222-0000</p></div>\n    <div><h4>Cardápio</h4><a href="#">Cafés</a><a href="#">Bolos e doces</a><a href="#">Salgados</a><a href="#">Encomendas</a></div>\n  </div>\n  <div class="r5-bar">© 2026 Aroma Café · Feito com carinho e cafeína</div>\n</footer>',
s:'.r5{background:#2b1a12;color:#e8d9c8;font-family:Georgia,serif;padding:50px 24px 0}\n.r5-grid{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1.4fr 1fr 1fr .8fr;gap:34px;padding-bottom:38px}\n.r5-logo{font-size:1.7rem;color:#f5c97b;margin-bottom:12px}\n.r5 p{line-height:1.65;font-size:.95rem}\n.r5 h4{color:#f5c97b;margin:6px 0 14px;font-size:1.05rem}\n.r5-grid>div>a{display:block;color:#e8d9c8;text-decoration:none;margin-bottom:10px}\n.r5-grid>div>a:hover{color:#f5c97b}\n.r5 svg{vertical-align:-3px;margin-right:6px;color:#f5c97b}\n.r5-social{display:flex;gap:10px;margin-top:16px}\n.r5-social a{width:40px;height:40px;border-radius:50%;background:#3d2718;color:#f5c97b;display:grid;place-items:center;transition:.25s}\n.r5-social a:hover{background:#f5c97b;color:#2b1a12}\n.r5-social svg{margin:0;color:inherit}\n.r5-bar{border-top:1px solid #45301f;text-align:center;padding:18px;font-size:.88rem;color:#b89b7d}\n@media(max-width:820px){.r5-grid{grid-template-columns:1fr 1fr}}\n@media(max-width:520px){.r5-grid{grid-template-columns:1fr}}'},

{n:'Barbearia Preto e Dourado',c:'Negócios',d:'Preto fosco com dourado, botão de agendar em destaque.',t:'barbearia barber preto dourado agendar',
h:'<footer class="r6">\n  <div class="r6-logo">✂ BARBER<span>HOUSE</span></div>\n  <p class="r6-slogan">Corte, barba e estilo desde 2015</p>\n  <div class="r6-info">\n    <span>'+ic('pin',16)+' Av. Central, 456 · Centro</span>\n    <span>'+ic('clock',16)+' Ter a Sáb · 9h às 20h</span>\n    <span>'+ic('phone',16)+' (42) 99999-0000</span>\n  </div>\n  <a class="r6-btn" href="#">Agendar horário</a>\n  '+soc('r6-social',['instagram','whatsapp','facebook'])+'\n  <p class="r6-copy">© 2026 Barber House. Todos os direitos reservados.</p>\n</footer>',
s:'.r6{background:#0c0c0e;color:#d8d8dc;text-align:center;padding:52px 20px 28px;font-family:Arial,sans-serif;border-top:3px solid #c9a24b}\n.r6-logo{font-size:2rem;font-weight:800;letter-spacing:3px;color:#fff}\n.r6-logo span{color:#c9a24b}\n.r6-slogan{color:#9a9aa2;letter-spacing:2px;text-transform:uppercase;font-size:.8rem;margin:10px 0 26px}\n.r6-info{display:flex;flex-wrap:wrap;justify-content:center;gap:12px 34px;font-size:.94rem}\n.r6-info svg{vertical-align:-3px;margin-right:6px;color:#c9a24b}\n.r6-btn{display:inline-block;margin:28px 0 6px;background:#c9a24b;color:#0c0c0e;font-weight:800;text-decoration:none;padding:14px 38px;border-radius:4px;letter-spacing:1px;text-transform:uppercase;font-size:.9rem;transition:.25s}\n.r6-btn:hover{background:#e3bc62;transform:translateY(-2px)}\n.r6-social{display:flex;justify-content:center;gap:12px;margin:22px 0}\n.r6-social a{width:42px;height:42px;border:1px solid #3a3a40;color:#c9a24b;display:grid;place-items:center;transition:.25s}\n.r6-social a:hover{background:#c9a24b;color:#0c0c0e}\n.r6-copy{color:#6d6d75;font-size:.86rem;margin:0}'},

{n:'Clínica Clara e Calma',c:'Negócios',d:'Azul e verde suaves, contato fácil e botão de WhatsApp.',t:'clinica saude dentista medico verde azul',
h:'<footer class="r7">\n  <div class="r7-grid">\n    <div>\n      <div class="r7-logo">✚ Vida<span>Saúde</span></div>\n      <p>Cuidado humanizado para você e sua família, com hora marcada e sem espera.</p>\n    </div>\n    <div><h4>Especialidades</h4><a href="#">Clínico geral</a><a href="#">Odontologia</a><a href="#">Fisioterapia</a><a href="#">Psicologia</a></div>\n    <div><h4>Contato</h4><p>'+ic('pin',16)+' Rua Saúde, 789 · Centro<br>'+ic('phone',16)+' (42) 3222-1111<br>'+ic('mail',16)+' contato@vidasaude.com.br</p></div>\n    <div><h4>Agende sua consulta</h4><p>Seg a Sex · 8h às 18h</p><a class="r7-btn" href="#">'+ic('whatsapp',18)+' Chamar no WhatsApp</a></div>\n  </div>\n  <div class="r7-bar"><span>© 2026 Clínica VidaSaúde · CNPJ 00.000.000/0001-00</span><a href="#">Privacidade</a></div>\n</footer>',
s:'.r7{background:linear-gradient(180deg,#eef7f5,#e2f0ee);color:#33524c;font-family:Arial,sans-serif;padding:50px 24px 0}\n.r7-grid{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1.3fr 1fr 1.1fr 1.1fr;gap:34px;padding-bottom:38px}\n.r7-logo{font-size:1.65rem;font-weight:800;color:#0f766e}\n.r7-logo span{color:#0284c7}\n.r7 p{line-height:1.65;font-size:.94rem}\n.r7 h4{color:#134e4a;margin:6px 0 14px}\n.r7-grid>div>a{display:block;color:#33524c;text-decoration:none;margin-bottom:10px}\n.r7-grid>div>a:hover{color:#0f766e}\n.r7 svg{vertical-align:-3px;margin-right:6px;color:#0f766e}\n.r7-btn{display:inline-flex;align-items:center;gap:8px;background:#22c55e;color:#fff;font-weight:800;text-decoration:none;padding:13px 22px;border-radius:999px;transition:.25s}\n.r7-btn:hover{background:#16a34a;transform:translateY(-2px)}\n.r7-btn svg{margin:0;color:#fff}\n.r7-bar{max-width:1100px;margin:0 auto;border-top:1px solid #c8e2dc;padding:18px 0;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;font-size:.88rem;color:#5d7a73}\n.r7-bar a{color:#5d7a73}\n@media(max-width:820px){.r7-grid{grid-template-columns:1fr 1fr}}\n@media(max-width:520px){.r7-grid{grid-template-columns:1fr}}'},
{n:'Pizzaria Vermelha',c:'Negócios',d:'Vermelho apetitoso, delivery em destaque e selos de pagamento.',t:'pizzaria pizza restaurante delivery vermelho comida',
h:'<footer class="r8">\n  <div class="r8-grid">\n    <div>\n      <div class="r8-logo">🍕 Fornello</div>\n      <p>Pizza de forno a lenha, massa fina e entrega rápida no seu bairro.</p>\n      '+soc('r8-social',['instagram','facebook','whatsapp'])+'\n    </div>\n    <div><h4>Cardápio</h4><a href="#">Pizzas salgadas</a><a href="#">Pizzas doces</a><a href="#">Esfihas</a><a href="#">Bebidas</a></div>\n    <div><h4>Delivery</h4><p>'+ic('clock',16)+' Todos os dias · 18h às 23h30<br>'+ic('phone',16)+' (42) 3222-2222<br>'+ic('pin',16)+' Rua do Forno, 321</p></div>\n    <div><h4>Pagamento</h4><div class="r8-pay"><span>Pix</span><span>Cartão</span><span>Dinheiro</span><span>Vale-refeição</span></div><a class="r8-btn" href="#">Pedir agora</a></div>\n  </div>\n  <div class="r8-bar">© 2026 Fornello Pizzaria · Peça pelo site e ganhe a entrega</div>\n</footer>',
s:'.r8{background:#3d0a0a;color:#f3d9d3;font-family:Arial,sans-serif;padding:50px 24px 0}\n.r8-grid{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1.3fr .9fr 1.1fr 1fr;gap:34px;padding-bottom:38px}\n.r8-logo{font-size:1.8rem;font-weight:800;color:#ffb347}\n.r8 p{line-height:1.65;font-size:.94rem}\n.r8 h4{color:#ffb347;margin:6px 0 14px}\n.r8-grid>div>a{display:block;color:#f3d9d3;text-decoration:none;margin-bottom:10px}\n.r8-grid>div>a:hover{color:#ffb347}\n.r8 svg{vertical-align:-3px;margin-right:6px;color:#ffb347}\n.r8-social{display:flex;gap:10px;margin-top:16px}\n.r8-social a{width:40px;height:40px;border-radius:50%;background:#571414;color:#ffb347;display:grid;place-items:center;transition:.25s}\n.r8-social a:hover{background:#e63946;color:#fff}\n.r8-social svg{margin:0;color:inherit}\n.r8-pay{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}\n.r8-pay span{border:1px solid #7a2a2a;border-radius:8px;padding:6px 12px;font-size:.84rem;font-weight:700}\n.r8-btn{display:inline-block;background:#e63946;color:#fff;font-weight:800;text-decoration:none;padding:13px 30px;border-radius:999px;transition:.25s}\n.r8-btn:hover{background:#ff4d5e;transform:translateY(-2px)}\n.r8-bar{border-top:1px solid #571414;text-align:center;padding:18px;font-size:.88rem;color:#c79a90}\n@media(max-width:820px){.r8-grid{grid-template-columns:1fr 1fr}}\n@media(max-width:520px){.r8-grid{grid-template-columns:1fr}}'},

{n:'Loja Virtual Completa',c:'Completo',d:'Ajuda, conta, institucional e formas de pagamento — padrão e-commerce.',t:'loja ecommerce shopping ajuda pagamento troca',
h:'<footer class="r9">\n  <div class="r9-grid">\n    <div><div class="r9-logo">🛍 Loja<span>Top</span></div><p>Produtos selecionados com entrega para todo o Brasil e troca fácil em 30 dias.</p>'+soc('r9-social',['instagram','facebook','youtube','twitter'])+'</div>\n    <div><h4>Institucional</h4><a href="#">Quem somos</a><a href="#">Nossas lojas</a><a href="#">Trabalhe conosco</a><a href="#">Imprensa</a></div>\n    <div><h4>Ajuda</h4><a href="#">Rastrear pedido</a><a href="#">Trocas e devoluções</a><a href="#">Frete e prazos</a><a href="#">Perguntas frequentes</a></div>\n    <div><h4>Minha conta</h4><a href="#">Entrar</a><a href="#">Meus pedidos</a><a href="#">Favoritos</a><a href="#">Cupons</a></div>\n  </div>\n  <div class="r9-pay"><span>💳 Cartões em até 12x</span><span>⚡ Pix com 10% off</span><span>🧾 Boleto</span><span>🔒 Compra segura</span></div>\n  <div class="r9-bar">© 2026 LojaTop Comércio Ltda · CNPJ 00.000.000/0001-00 · Rua do Comércio, 1000</div>\n</footer>',
s:'.r9{background:#f8f9fc;color:#3c4356;font-family:Arial,sans-serif;padding:50px 24px 0;border-top:1px solid #e6e8f0}\n.r9-grid{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:34px;padding-bottom:34px}\n.r9-logo{font-size:1.65rem;font-weight:800;color:#1f2430}\n.r9-logo span{color:#f97316}\n.r9 p{line-height:1.6;font-size:.94rem}\n.r9 h4{color:#1f2430;margin:6px 0 14px}\n.r9-grid>div>a{display:block;color:#3c4356;text-decoration:none;margin-bottom:10px;font-size:.94rem}\n.r9-grid>div>a:hover{color:#f97316}\n.r9-social{display:flex;gap:10px;margin-top:16px}\n.r9-social a{width:40px;height:40px;border-radius:50%;background:#fff;border:1px solid #e6e8f0;color:#3c4356;display:grid;place-items:center;transition:.25s}\n.r9-social a:hover{background:#f97316;color:#fff;border-color:#f97316}\n.r9-pay{max-width:1100px;margin:0 auto;display:flex;flex-wrap:wrap;gap:10px;padding:20px 0;border-top:1px solid #e6e8f0}\n.r9-pay span{background:#fff;border:1px solid #e6e8f0;border-radius:10px;padding:9px 16px;font-weight:700;font-size:.88rem}\n.r9-bar{border-top:1px solid #e6e8f0;text-align:center;padding:18px 10px;font-size:.86rem;color:#8a90a3}\n@media(max-width:820px){.r9-grid{grid-template-columns:1fr 1fr}}\n@media(max-width:520px){.r9-grid{grid-template-columns:1fr}}'},

{n:'Newsletter em Destaque',c:'Criativo',d:'Chamada grande para captar e-mails, com campo arredondado.',t:'newsletter email captura cadastro destaque',
h:'<footer class="r10">\n  <div class="r10-box">\n    <span class="r10-tag">✉ Newsletter</span>\n    <h3>Receba dicas toda semana</h3>\n    <p>Junte-se a mais de 5.000 leitores. Sem spam, cancele quando quiser.</p>\n    <form class="r10-form"><input type="email" placeholder="Seu melhor e-mail" required><button type="submit">Quero receber</button></form>\n  </div>\n  <div class="r10-bar">\n    <span>© 2026 MinhaMarca</span>\n    <nav><a href="#">Início</a><a href="#">Blog</a><a href="#">Sobre</a><a href="#">Contato</a></nav>\n    '+soc('r10-social',['instagram','youtube','twitter'])+'\n  </div>\n</footer>',
s:'.r10{background:#101828;color:#d0d5e2;font-family:Arial,sans-serif;padding:54px 24px 0}\n.r10-box{max-width:640px;margin:0 auto;text-align:center;padding-bottom:44px}\n.r10-tag{background:#1d2a45;color:#7dd3fc;font-weight:800;font-size:.8rem;padding:7px 16px;border-radius:999px;letter-spacing:1px;text-transform:uppercase}\n.r10 h3{color:#fff;font-size:clamp(1.6rem,4vw,2.2rem);margin:18px 0 10px}\n.r10-box p{margin:0 0 26px;line-height:1.6}\n.r10-form{display:flex;background:#fff;border-radius:999px;padding:5px;max-width:520px;margin:0 auto}\n.r10-form input{flex:1;min-width:0;border:0;outline:none;padding:12px 20px;font-size:1rem;border-radius:999px;color:#101828}\n.r10-form button{background:linear-gradient(120deg,#0284c7,#2563eb);color:#fff;border:0;border-radius:999px;padding:12px 26px;font-weight:800;cursor:pointer;white-space:nowrap}\n.r10-bar{max-width:1100px;margin:0 auto;border-top:1px solid #1d2a45;padding:20px 0;display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;font-size:.92rem}\n.r10-bar nav{display:flex;gap:22px}\n.r10-bar a{color:#d0d5e2;text-decoration:none;font-weight:600}\n.r10-bar a:hover{color:#fff}\n.r10-social{display:flex;gap:10px}\n.r10-social a{width:38px;height:38px;border-radius:50%;background:#1d2a45;display:grid;place-items:center}\n.r10-social a:hover{background:#0284c7;color:#fff}\n@media(max-width:560px){.r10-form{flex-direction:column;border-radius:20px;gap:6px}.r10-form button{padding:14px}}'},

{n:'Redes Sociais em Destaque',c:'Criativo',d:'Ícones grandes e coloridos para quem vive de Instagram e TikTok.',t:'social instagram grande colorido influencer',
h:'<footer class="r11">\n  <div class="r11-logo">@minhamarca</div>\n  <p>Segue a gente e acompanhe as novidades todos os dias</p>\n  <div class="r11-social">\n    <a class="ig" href="#" aria-label="Instagram">'+ic('instagram',24)+'</a>\n    <a class="wa" href="#" aria-label="WhatsApp">'+ic('whatsapp',24)+'</a>\n    <a class="yt" href="#" aria-label="YouTube">'+ic('youtube',24)+'</a>\n    <a class="fb" href="#" aria-label="Facebook">'+ic('facebook',24)+'</a>\n    <a class="li" href="#" aria-label="LinkedIn">'+ic('linkedin',24)+'</a>\n  </div>\n  <nav class="r11-links"><a href="#">Início</a><a href="#">Produtos</a><a href="#">Sobre</a><a href="#">Contato</a></nav>\n  <p class="r11-copy">© 2026 MinhaMarca · Todos os direitos reservados</p>\n</footer>',
s:'.r11{background:#fff;text-align:center;padding:50px 20px 28px;font-family:Arial,sans-serif;border-top:1px solid #eee}\n.r11-logo{font-size:1.9rem;font-weight:800;background:linear-gradient(90deg,#f59e0b,#ec4899,#8b5cf6);-webkit-background-clip:text;background-clip:text;color:transparent}\n.r11 p{color:#6b7280;margin:10px 0 0}\n.r11-social{display:flex;justify-content:center;flex-wrap:wrap;gap:14px;margin:28px 0}\n.r11-social a{width:58px;height:58px;border-radius:18px;color:#fff;display:grid;place-items:center;transition:.25s}\n.r11-social a:hover{transform:translateY(-5px) rotate(-4deg)}\n.r11-social .ig{background:linear-gradient(45deg,#f59e0b,#ec4899,#8b5cf6)}\n.r11-social .wa{background:#22c55e}\n.r11-social .yt{background:#ef4444}\n.r11-social .fb{background:#2563eb}\n.r11-social .li{background:#0369a1}\n.r11-links{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 26px;margin-bottom:18px}\n.r11-links a{color:#374151;text-decoration:none;font-weight:700}\n.r11-copy{font-size:.86rem;color:#9ca3af}'},

{n:'Colunas Claras Cinza',c:'Completo',d:'Cinza clarinho e organizado, combina com site institucional.',t:'claro cinza institucional colunas empresa',
h:'<footer class="r12">\n  <div class="r12-grid">\n    <div><h4>Empresa</h4><a href="#">Sobre nós</a><a href="#">Equipe</a><a href="#">Carreiras</a><a href="#">Notícias</a></div>\n    <div><h4>Produtos</h4><a href="#">Planos</a><a href="#">Funcionalidades</a><a href="#">Integrações</a><a href="#">Atualizações</a></div>\n    <div><h4>Suporte</h4><a href="#">Central de ajuda</a><a href="#">Tutoriais</a><a href="#">Comunidade</a><a href="#">Status</a></div>\n    <div><h4>Legal</h4><a href="#">Termos de uso</a><a href="#">Privacidade</a><a href="#">Cookies</a><a href="#">Licenças</a></div>\n  </div>\n  <div class="r12-bar"><span>© 2026 MinhaMarca Tecnologia</span>'+soc('r12-social',['instagram','linkedin','twitter','youtube'])+'</div>\n</footer>',
s:'.r12{background:#f3f4f6;color:#4b5563;font-family:Arial,sans-serif;padding:48px 24px 0}\n.r12-grid{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:32px;padding-bottom:36px}\n.r12 h4{color:#111827;margin:0 0 16px;font-size:.95rem;letter-spacing:.5px;text-transform:uppercase}\n.r12-grid a{display:block;color:#4b5563;text-decoration:none;margin-bottom:11px;font-size:.94rem}\n.r12-grid a:hover{color:#111827;text-decoration:underline}\n.r12-bar{max-width:1100px;margin:0 auto;border-top:1px solid #e5e7eb;padding:20px 0;display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;font-size:.9rem}\n.r12-social{display:flex;gap:10px}\n.r12-social a{width:38px;height:38px;border-radius:50%;background:#e5e7eb;color:#4b5563;display:grid;place-items:center;transition:.25s}\n.r12-social a:hover{background:#111827;color:#fff}\n@media(max-width:720px){.r12-grid{grid-template-columns:1fr 1fr}}'},

{n:'Caixas de Contato',c:'Completo',d:'Endereço, telefone, e-mail e horário em caixinhas no topo.',t:'contato endereco telefone email horario caixas',
h:'<footer class="r13">\n  <div class="r13-cards">\n    <div class="r13-card">'+ic('pin',26)+'<div><strong>Endereço</strong><span>Rua Central, 100 · Centro</span></div></div>\n    <div class="r13-card">'+ic('phone',26)+'<div><strong>Telefone</strong><span>(42) 3222-3333</span></div></div>\n    <div class="r13-card">'+ic('mail',26)+'<div><strong>E-mail</strong><span>contato@empresa.com.br</span></div></div>\n    <div class="r13-card">'+ic('clock',26)+'<div><strong>Horário</strong><span>Seg a Sex · 8h às 18h</span></div></div>\n  </div>\n  <div class="r13-main">\n    <div class="r13-logo">Minha<span>Marca</span></div>\n    <nav><a href="#">Início</a><a href="#">Serviços</a><a href="#">Sobre</a><a href="#">Contato</a></nav>\n    '+soc('r13-social',['instagram','facebook','whatsapp'])+'\n  </div>\n  <p class="r13-copy">© 2026 MinhaMarca. Todos os direitos reservados.</p>\n</footer>',
s:'.r13{background:#0f172a;color:#cbd5e1;font-family:Arial,sans-serif;padding:44px 24px 26px}\n.r13-cards{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);gap:16px}\n.r13-card{display:flex;gap:14px;align-items:center;background:#1e293b;border:1px solid #334155;border-radius:16px;padding:18px}\n.r13-card svg{color:#38bdf8;flex:none}\n.r13-card strong{display:block;color:#fff;margin-bottom:3px}\n.r13-card span{font-size:.9rem;line-height:1.4}\n.r13-main{max-width:1100px;margin:36px auto 0;display:flex;flex-wrap:wrap;gap:18px;align-items:center;justify-content:space-between}\n.r13-logo{font-size:1.55rem;font-weight:800;color:#fff}\n.r13-logo span{color:#38bdf8}\n.r13-main nav{display:flex;flex-wrap:wrap;gap:8px 24px}\n.r13-main nav a{color:#cbd5e1;text-decoration:none;font-weight:600}\n.r13-main nav a:hover{color:#38bdf8}\n.r13-social{display:flex;gap:10px}\n.r13-social a{width:40px;height:40px;border-radius:50%;background:#1e293b;color:#cbd5e1;display:grid;place-items:center;transition:.25s}\n.r13-social a:hover{background:#0284c7;color:#fff}\n.r13-copy{max-width:1100px;margin:28px auto 0;padding-top:20px;border-top:1px solid #1e293b;text-align:center;font-size:.87rem;color:#7d8ca3}\n@media(max-width:900px){.r13-cards{grid-template-columns:1fr 1fr}}\n@media(max-width:520px){.r13-cards{grid-template-columns:1fr}}'},

{n:'Onda Azul',c:'Criativo',d:'Onda em SVG no topo separando o conteúdo do rodapé.',t:'onda wave azul svg criativo',
h:'<footer class="r14">\n  <svg class="r14-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0,50 C240,100 480,0 720,40 C960,80 1200,20 1440,55 L1440,90 L0,90 Z" fill="#0369a1"/></svg>\n  <div class="r14-body">\n    <div class="r14-logo">🌊 MinhaMarca</div>\n    <nav><a href="#">Início</a><a href="#">Serviços</a><a href="#">Projetos</a><a href="#">Contato</a></nav>\n    '+soc('r14-social',['instagram','facebook','youtube','whatsapp'])+'\n    <p>© 2026 MinhaMarca · Navegando com você</p>\n  </div>\n</footer>',
s:'.r14{font-family:Arial,sans-serif;background:#fff}\n.r14-wave{display:block;width:100%;height:70px}\n.r14-body{background:#0369a1;color:#e0f2fe;text-align:center;padding:8px 20px 30px}\n.r14-logo{font-size:1.7rem;font-weight:800;color:#fff}\n.r14 nav{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 26px;margin:18px 0}\n.r14 nav a{color:#e0f2fe;text-decoration:none;font-weight:600}\n.r14 nav a:hover{color:#fff;text-decoration:underline}\n.r14-social{display:flex;justify-content:center;gap:12px;margin-bottom:18px}\n.r14-social a{width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;display:grid;place-items:center;transition:.25s}\n.r14-social a:hover{background:#fff;color:#0369a1;transform:translateY(-3px)}\n.r14 p{margin:0;font-size:.88rem;color:#bae6fd}'},
{n:'Vidro Escuro (Glass)',c:'Escuro',d:'Fundo escuro com brilhos coloridos e caixa de vidro fosco.',t:'glass vidro escuro blur neon moderno',
h:'<footer class="r15">\n  <div class="r15-box">\n    <div class="r15-logo">Minha<span>Marca</span></div>\n    <p>Tecnologia e design para o seu negócio crescer no digital.</p>\n    <nav><a href="#">Início</a><a href="#">Serviços</a><a href="#">Projetos</a><a href="#">Blog</a><a href="#">Contato</a></nav>\n    '+soc('r15-social',['instagram','linkedin','twitter','youtube'])+'\n  </div>\n  <p class="r15-copy">© 2026 MinhaMarca · Privacidade · Termos</p>\n</footer>',
s:'.r15{position:relative;overflow:hidden;background:#0b1023;color:#c7cdf5;font-family:Arial,sans-serif;text-align:center;padding:56px 20px 28px}\n.r15::before,.r15::after{content:"";position:absolute;width:340px;height:340px;border-radius:50%;filter:blur(90px);opacity:.55}\n.r15::before{background:#4f46e5;top:-140px;left:-80px}\n.r15::after{background:#db2777;bottom:-170px;right:-60px}\n.r15-box{position:relative;z-index:1;max-width:680px;margin:0 auto;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(14px);border-radius:24px;padding:38px 28px}\n.r15-logo{font-size:1.9rem;font-weight:800;color:#fff}\n.r15-logo span{color:#a5b4fc}\n.r15-box p{line-height:1.6;margin:12px 0 22px}\n.r15 nav{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 24px;margin-bottom:24px}\n.r15 nav a{color:#e0e4ff;text-decoration:none;font-weight:700}\n.r15 nav a:hover{color:#fff;text-decoration:underline}\n.r15-social{display:flex;justify-content:center;gap:12px}\n.r15-social a{width:44px;height:44px;border-radius:14px;background:rgba(255,255,255,.12);color:#fff;display:grid;place-items:center;transition:.25s}\n.r15-social a:hover{background:#4f46e5;transform:translateY(-3px)}\n.r15-copy{position:relative;z-index:1;margin:24px 0 0;font-size:.87rem;color:#8b93c4}'},

{n:'Portfólio Pessoal',c:'Simples',d:'Nome em destaque, frase curta e botão voltar ao topo.',t:'portfolio pessoal dev nome voltar topo',
h:'<footer class="r16">\n  <div class="r16-name">Jonathan Fragoso</div>\n  <p>Desenvolvedor web em formação · HTML, CSS, JavaScript e Python</p>\n  '+soc('r16-social',['instagram','linkedin','mail','whatsapp'])+'\n  <div class="r16-bar">\n    <span>© 2026 Jonathan Fragoso · Feito com ♥ e muito café</span>\n    <a class="r16-top" href="#">Voltar ao topo '+ic('up',16)+'</a>\n  </div>\n</footer>',
s:'.r16{background:#111827;color:#d1d5db;text-align:center;padding:50px 24px 0;font-family:Arial,sans-serif}\n.r16-name{font-size:2rem;font-weight:800;color:#fff}\n.r16 p{margin:12px 0 0;line-height:1.6}\n.r16-social{display:flex;justify-content:center;gap:12px;margin:26px 0 36px}\n.r16-social a{width:46px;height:46px;border-radius:50%;border:1.5px solid #374151;color:#d1d5db;display:grid;place-items:center;transition:.25s}\n.r16-social a:hover{background:#f59e0b;border-color:#f59e0b;color:#111827;transform:translateY(-3px)}\n.r16-bar{max-width:1100px;margin:0 auto;border-top:1px solid #1f2937;padding:20px 0;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;font-size:.9rem}\n.r16-top{display:inline-flex;align-items:center;gap:7px;color:#f59e0b;text-decoration:none;font-weight:800}\n.r16-top:hover{text-decoration:underline}'},

{n:'Tecnologia Neon',c:'Escuro',d:'Preto com verde neon, cara de startup e aplicativo.',t:'tech neon verde app startup escuro',
h:'<footer class="r17">\n  <div class="r17-grid">\n    <div>\n      <div class="r17-logo">⚡ Nexa<span>App</span></div>\n      <p>O aplicativo que organiza sua rotina em segundos. Baixe grátis.</p>\n      <div class="r17-stores"><a href="#">▶ Google Play</a><a href="#">🍎 App Store</a></div>\n    </div>\n    <div><h4>Produto</h4><a href="#">Recursos</a><a href="#">Planos</a><a href="#">Novidades</a><a href="#">Baixar</a></div>\n    <div><h4>Empresa</h4><a href="#">Sobre</a><a href="#">Blog</a><a href="#">Carreiras</a><a href="#">Contato</a></div>\n    <div><h4>Suporte</h4><a href="#">Ajuda</a><a href="#">Comunidade</a><a href="#">Privacidade</a><a href="#">Termos</a></div>\n  </div>\n  <div class="r17-bar"><span>© 2026 NexaApp Tecnologia</span>'+soc('r17-social',['instagram','twitter','youtube','linkedin'])+'</div>\n</footer>',
s:'.r17{background:#050807;color:#a7b8ad;font-family:Arial,sans-serif;padding:52px 24px 0;border-top:2px solid #22ff88}\n.r17-grid{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:34px;padding-bottom:38px}\n.r17-logo{font-size:1.7rem;font-weight:800;color:#fff}\n.r17-logo span{color:#22ff88}\n.r17 p{line-height:1.65;font-size:.94rem}\n.r17 h4{color:#fff;margin:6px 0 15px}\n.r17-grid>div>a{display:block;color:#a7b8ad;text-decoration:none;margin-bottom:11px;font-size:.94rem}\n.r17-grid>div>a:hover{color:#22ff88}\n.r17-stores{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}\n.r17-stores a{border:1px solid #234434;color:#eafff2;text-decoration:none;font-weight:700;padding:11px 18px;border-radius:12px;transition:.25s}\n.r17-stores a:hover{border-color:#22ff88;color:#22ff88}\n.r17-bar{max-width:1100px;margin:0 auto;border-top:1px solid #12241a;padding:20px 0;display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;font-size:.9rem}\n.r17-social{display:flex;gap:10px}\n.r17-social a{width:38px;height:38px;border-radius:10px;background:#0d1a12;color:#a7b8ad;display:grid;place-items:center;transition:.25s}\n.r17-social a:hover{background:#22ff88;color:#050807}\n@media(max-width:820px){.r17-grid{grid-template-columns:1fr 1fr}}\n@media(max-width:520px){.r17-grid{grid-template-columns:1fr}}'},

{n:'Dois Níveis com Categorias',c:'Completo',d:'Parte de cima com categorias e barra final escura.',t:'categorias dois niveis portal blog noticias',
h:'<footer class="r18">\n  <div class="r18-top">\n    <div class="r18-brand"><div class="r18-logo">Portal<span>Hoje</span></div><p>Notícias e conteúdo da sua cidade, atualizado todos os dias.</p></div>\n    <div><h4>Editorias</h4><a href="#">Cidade</a><a href="#">Esporte</a><a href="#">Economia</a><a href="#">Cultura</a></div>\n    <div><h4>Serviços</h4><a href="#">Clima</a><a href="#">Horóscopo</a><a href="#">Loterias</a><a href="#">Concursos</a></div>\n    <div><h4>Siga o Portal</h4>'+soc('r18-social',['instagram','facebook','youtube','twitter'])+'<p class="r18-mail">'+ic('mail',16)+' redacao@portalhoje.com.br</p></div>\n  </div>\n  <div class="r18-bar"><span>© 2026 Portal Hoje · Todos os direitos reservados</span><span><a href="#">Privacidade</a> · <a href="#">Termos</a> · <a href="#">Anuncie</a></span></div>\n</footer>',
s:'.r18{font-family:Arial,sans-serif;color:#3c4356}\n.r18-top{background:#fff;border-top:4px solid #dc2626;padding:44px 24px;display:grid;grid-template-columns:1.4fr 1fr 1fr 1.2fr;gap:32px;max-width:1150px;margin:0 auto}\n.r18-logo{font-size:1.8rem;font-weight:800;color:#111827}\n.r18-logo span{color:#dc2626}\n.r18 p{line-height:1.6;font-size:.94rem}\n.r18 h4{color:#111827;margin:6px 0 14px;text-transform:uppercase;font-size:.88rem;letter-spacing:1px}\n.r18-top>div>a{display:block;color:#3c4356;text-decoration:none;margin-bottom:10px;font-size:.94rem}\n.r18-top>div>a:hover{color:#dc2626}\n.r18-social{display:flex;gap:10px;margin-bottom:16px}\n.r18-social a{width:40px;height:40px;border-radius:50%;background:#f3f4f6;color:#374151;display:grid;place-items:center;transition:.25s}\n.r18-social a:hover{background:#dc2626;color:#fff}\n.r18-mail svg{vertical-align:-3px;margin-right:6px;color:#dc2626}\n.r18-bar{background:#111827;color:#9ca3af;padding:18px 24px;display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;font-size:.88rem}\n.r18-bar a{color:#9ca3af;text-decoration:none}\n.r18-bar a:hover{color:#fff}\n@media(max-width:820px){.r18-top{grid-template-columns:1fr 1fr}}\n@media(max-width:520px){.r18-top{grid-template-columns:1fr}}'},

{n:'Elegante Marfim e Oliva',c:'Colorido',d:'Serifada e delicada — casamento, convites e marcas finas.',t:'elegante casamento convite marfim oliva serif dourado',
h:'<footer class="r19">\n  <div class="r19-mono">A <span>&amp;</span> J</div>\n  <div class="r19-names">Alessandra &amp; Jonathan</div>\n  <div class="r19-line"><span>❦</span></div>\n  <p>12 de dezembro de 2026 · Ponta Grossa, PR</p>\n  <nav><a href="#">Nosso dia</a><a href="#">Local</a><a href="#">Presentes</a><a href="#">Confirmar presença</a></nav>\n  <p class="r19-copy">Feito com amor para celebrar esse momento</p>\n</footer>',
s:'.r19{background:#faf6ec;color:#5c6650;text-align:center;padding:52px 20px 32px;font-family:Georgia,serif}\n.r19-mono{width:76px;height:76px;margin:0 auto 16px;border:1.5px solid #b7a86b;border-radius:50%;display:grid;place-items:center;font-size:1.35rem;color:#8a7a3f;letter-spacing:2px}\n.r19-mono span{color:#b7a86b;font-style:italic}\n.r19-names{font-size:clamp(1.7rem,4.5vw,2.3rem);color:#44503a}\n.r19-line{display:flex;align-items:center;gap:14px;max-width:320px;margin:20px auto;color:#b7a86b}\n.r19-line::before,.r19-line::after{content:"";flex:1;height:1px;background:#d8cda3}\n.r19 p{margin:0;letter-spacing:1px}\n.r19 nav{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 28px;margin:24px 0}\n.r19 nav a{color:#5c6650;text-decoration:none;font-style:italic}\n.r19 nav a:hover{color:#8a7a3f;text-decoration:underline}\n.r19-copy{font-size:.88rem;color:#9aa48c;font-style:italic}'},

{n:'Barra Inferior de Celular',c:'Criativo',d:'Menu fixo embaixo, estilo aplicativo — ótimo para loja no celular.',t:'barra inferior celular mobile app menu fixo navegacao',
h:'<!-- Cole no final do body. No celular ela fica fixa embaixo da tela. -->\n<nav class="r20">\n  <a href="#" class="ativo">'+ic('home',22)+'<span>Início</span></a>\n  <a href="#">'+ic('search',22)+'<span>Buscar</span></a>\n  <a href="#">'+ic('cart',22)+'<span>Carrinho</span></a>\n  <a href="#">'+ic('heart',22)+'<span>Favoritos</span></a>\n  <a href="#">'+ic('user',22)+'<span>Conta</span></a>\n</nav>',
s:'.r20{display:flex;justify-content:space-around;background:#fff;border-top:1px solid #e6e8f0;box-shadow:0 -8px 24px rgba(20,26,60,.10);padding:10px 6px calc(10px + env(safe-area-inset-bottom));font-family:Arial,sans-serif}\n.r20 a{display:flex;flex-direction:column;align-items:center;gap:4px;color:#8a90a3;text-decoration:none;font-size:.74rem;font-weight:700;padding:6px 10px;border-radius:14px;transition:.2s}\n.r20 a:hover{color:#4f46e5}\n.r20 a.ativo{color:#4f46e5;background:#eef0ff}\n/* Para fixar de verdade no site, troque a linha abaixo: */\n/* .r20{position:fixed;left:0;right:0;bottom:0;z-index:50} */\n/* E adicione padding-bottom:84px no body para não cobrir o conteúdo. */'}
];
/* ===== vitrine ===== */
var CATS = ['Todos','Simples','Completo','Escuro','Colorido','Negócios','Criativo'];
var activeCat = 'Todos', query = '', current = null;
var grid = document.getElementById('grid');
var filtersEl = document.getElementById('filters');
var countLine = document.getElementById('countLine');
var emptyEl = document.getElementById('empty');

function norm(s){ return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); }
function docFor(m){
  return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<style>*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif}' + m.s + '</style></head><body>' + m.h + '</body></html>';
}
function fit(frame){
  try{
    var d = frame.contentDocument;
    if(!d || !d.body) return;
    frame.style.height = '10px';
    frame.style.height = Math.max(d.body.scrollHeight, d.documentElement.scrollHeight) + 'px';
  }catch(e){}
}
function fitAll(){
  var frames = grid.querySelectorAll('iframe');
  for(var i=0;i<frames.length;i++) fit(frames[i]);
  if(document.getElementById('modalBack').classList.contains('open')) fit(document.getElementById('modalFrame'));
}

CATS.forEach(function(cat){
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'filter-btn' + (cat==='Todos' ? ' active' : '');
  b.textContent = cat;
  b.addEventListener('click', function(){
    activeCat = cat;
    filtersEl.querySelectorAll('.filter-btn').forEach(function(x){ x.classList.toggle('active', x===b); });
    render();
  });
  filtersEl.appendChild(b);
});

document.getElementById('search').addEventListener('input', function(e){
  query = norm(e.target.value.trim());
  render();
});

function render(){
  grid.innerHTML = '';
  var shown = 0;
  MODELS.forEach(function(m, i){
    if(activeCat !== 'Todos' && m.c !== activeCat) return;
    if(query && norm(m.n + ' ' + m.c + ' ' + m.d + ' ' + m.t).indexOf(query) === -1) return;
    shown++;
    var card = document.createElement('article');
    card.className = 'card';
    var head = document.createElement('div');
    head.className = 'card-head';
    head.innerHTML = '<div class="card-num">' + (i+1) + '</div>' +
      '<div class="card-title"><h2></h2><p></p></div>' +
      '<span class="cat-chip"></span>' +
      '<div class="card-actions">' +
        '<button type="button" class="btn" data-act="copy">📋 Copiar código</button>' +
        '<button type="button" class="btn primary" data-act="open">Ver código</button>' +
      '</div>';
    head.querySelector('h2').textContent = m.n;
    head.querySelector('p').textContent = m.d;
    head.querySelector('.cat-chip').textContent = m.c;
    head.querySelector('[data-act="open"]').addEventListener('click', function(){ openModal(m); });
    head.querySelector('[data-act="copy"]').addEventListener('click', function(){ copyText(allCode(m), 'HTML + CSS de "' + m.n + '" copiados!'); });
    var prev = document.createElement('div');
    prev.className = 'preview';
    var frame = document.createElement('iframe');
    frame.title = 'Prévia: ' + m.n;
    frame.setAttribute('scrolling','no');
    frame.addEventListener('load', function(){ fit(frame); });
    frame.srcdoc = docFor(m);
    prev.appendChild(frame);
    card.appendChild(head);
    card.appendChild(prev);
    grid.appendChild(card);
  });
  emptyEl.style.display = shown ? 'none' : 'block';
  countLine.textContent = shown === MODELS.length
    ? 'Mostrando os ' + shown + ' modelos — passe o mouse ou toque nos ícones para ver os efeitos.'
    : 'Mostrando ' + shown + ' de ' + MODELS.length + ' modelos.';
  setTimeout(fitAll, 60);
}

function allCode(m){
  return '<!-- ===== RODAPÉ: ' + m.n + ' ===== -->\n<!-- HTML: cole antes do </body> -->\n' + m.h +
         '\n\n<!-- CSS: cole dentro de <style> ou no seu style.css (sem as tags) -->\n<style>\n' + m.s + '\n</style>';
}

/* ===== modal ===== */
var modalBack = document.getElementById('modalBack');
function openModal(m){
  current = m;
  document.getElementById('modalTitle').textContent = m.n;
  document.getElementById('modalCat').textContent = m.c;
  document.getElementById('codeHtml').textContent = m.h;
  document.getElementById('codeCss').textContent = m.s;
  var frame = document.getElementById('modalFrame');
  frame.onload = function(){ fit(frame); };
  frame.srcdoc = docFor(m);
  modalBack.classList.add('open');
  document.body.style.overflow = 'hidden';
  modalBack.scrollTop = 0;
}
function closeModal(){
  modalBack.classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('closeBtn').addEventListener('click', closeModal);
modalBack.addEventListener('click', function(e){ if(e.target === modalBack) closeModal(); });
document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeModal(); });
document.getElementById('copyAll').addEventListener('click', function(){ if(current) copyText(allCode(current), 'HTML + CSS copiados!'); });
document.getElementById('copyHtml').addEventListener('click', function(){ if(current) copyText(current.h, 'HTML copiado!'); });
document.getElementById('copyCss').addEventListener('click', function(){ if(current) copyText(current.s, 'CSS copiado!'); });
document.querySelectorAll('[data-copy]').forEach(function(b){
  b.addEventListener('click', function(){
    if(!current) return;
    if(b.dataset.copy === 'html') copyText(current.h, 'HTML copiado!');
    else copyText(current.s, 'CSS copiado!');
  });
});
document.getElementById('copyYear').addEventListener('click', function(){
  copyText("<script>document.getElementById('ano').textContent = new Date().getFullYear();<\/script>", 'Código do ano automático copiado!');
});

/* ===== copiar + aviso ===== */
var toast = document.getElementById('toast'), toastTimer = null;
function showToast(msg){
  toast.textContent = '✅ ' + msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2600);
}
function copyText(text, msg){
  function fallback(){
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand('copy'); showToast(msg); }
    catch(e){ showToast('Não consegui copiar — selecione o código e copie na mão.'); }
    document.body.removeChild(ta);
  }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(function(){ showToast(msg); }, fallback);
  } else fallback();
}

/* ===== tema ===== */
var themeBtn = document.getElementById('themeBtn');
function syncThemeBtn(){
  var dark = document.documentElement.dataset.theme === 'dark' ||
    (!document.documentElement.dataset.theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  themeBtn.textContent = dark ? '☀️ Tema claro' : '🌙 Tema escuro';
}
themeBtn.addEventListener('click', function(){
  var dark = document.documentElement.dataset.theme === 'dark' ||
    (!document.documentElement.dataset.theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'light' : 'dark';
  syncThemeBtn();
});
syncThemeBtn();

var resizeTimer = null;
window.addEventListener('resize', function(){
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(fitAll, 120);
});

render();
setTimeout(fitAll, 400);
