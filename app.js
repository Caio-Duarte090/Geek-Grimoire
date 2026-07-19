const dadosIniciais = {
  autores: [
    {
      id: 1,
      nome: "Stan Lee",
      descricao:
        "O lendário criador que moldou o universo Marvel com personagens icônicos.",
      conteudo:
        "Stanley Martin Lieber, conhecido como Stan Lee, foi o principal criador do universo Marvel. Ao longo de décadas desenvolveu heróis complexos com falhas humanas, revolucionando os quadrinhos americanos. Sua filosofia 'com grandes poderes vêm grandes responsabilidades' tornou-se um dos mantras culturais do século XX.",
      nacionalidade: "Americano",
      nascimento: "1922",
      falecimento: "2018",
      genero: "HQ / Super-Herói",
      destaque: true,
      imagem_principal:
        "https://observatoriodocinema.com.br/wp-content/uploads/2019/04/https___cdn.cnn_.com_cnnnext_dam_assets_180201234202-stan-lee-10-16-1068x580.jpg",
      obras: [
        {
          id: 1,
          titulo: "Homem-Aranha #1",
          tipo: "HQ",
          descricao: "Primeira aparição solo do Homem-Aranha, lançada em 1963.",
          imagem:
            "https://m.media-amazon.com/images/I/A1T1CPWr5VL._UF1000,1000_QL80_.jpg",
        },
        {
          id: 2,
          titulo: "Os Vingadores #1",
          tipo: "HQ",
          descricao:
            "A formação do time de super-heróis mais poderoso da Marvel.",
          imagem:
            "https://cdn.marvel.com/u/prod/marvel/i/mg/3/d0/519b819d54e34/clean.jpg",
        },
        {
          id: 3,
          titulo: "X-Men #1",
          tipo: "HQ",
          descricao: "O surgimento dos mutantes mais famosos dos quadrinhos.",
          imagem:
            "https://m.media-amazon.com/images/I/61J+4-Hc7cL._UF1000,1000_QL80_.jpg",
        },
        {
          id: 4,
          titulo: "Quarteto Fantástico #1",
          tipo: "HQ",
          descricao:
            "O começo da Família Fantástica e da Era de Prata da Marvel.",
          imagem:
            "https://m.media-amazon.com/images/I/91KV2buzLwL._UF1000,1000_QL80_.jpg",
        },
      ],
    },
    {
      id: 2,
      nome: "Frank Miller",
      descricao:
        "Mestre do noir nos quadrinhos, criador de obras sombrias e viscerais.",
      conteudo:
        "Frank Miller é um dos mais influentes escritores e desenhistas de quadrinhos de todos os tempos. Sua visão sombria e estilizada transformou personagens como Batman e Demolidor, inserindo o noir cinematográfico nos quadrinhos. Sin City e 300 tornaram-se adaptações cinematográficas aclamadas.",
      nacionalidade: "Americano",
      nascimento: "1957",
      falecimento: null,
      genero: "HQ / Noir",
      destaque: true,
      imagem_principal:
        "https://media.vanityfair.com/photos/6661ed669961d3046573611b/4:3/w_2560%2Cc_limit/vf0524-frank-miller-01.jpg",
      obras: [
        {
          id: 1,
          titulo: "Batman: O Cavaleiro das Trevas",
          tipo: "HQ",
          descricao:
            "A história definitiva de um Batman envelhecido que retorna ao combate.",
          imagem:
            "https://quadrinheiros.com/wp-content/uploads/2013/03/capabatmanocavaleirodastrevas.jpg?w=445&h=654",
        },
        {
          id: 2,
          titulo: "Sin City",
          tipo: "HQ",
          descricao:
            "Uma cidade corrompida narrada em preto e branco com respingos de cor.",
          imagem:
            "https://m.media-amazon.com/images/I/81R-LuudOAL._UF1000,1000_QL80_.jpg",
        },
        {
          id: 3,
          titulo: "300",
          tipo: "HQ",
          descricao:
            "A batalha épica das Termópilas narrada em painéis monumentais.",
          imagem:
            "https://m.media-amazon.com/images/I/81oCJX19BuL._AC_UF1000,1000_QL80_.jpg",
        },
        {
          id: 4,
          titulo: "Demolidor: Born Again",
          tipo: "HQ",
          descricao:
            "A queda e redenção de Matt Murdock em sua história mais pessoal.",
          imagem:
            "https://m.media-amazon.com/images/I/81zLflNRqZL._AC_UF1000,1000_QL80_.jpg",
        },
      ],
    },
    {
      id: 3,
      nome: "J.R.R. Tolkien",
      descricao:
        "O pai da fantasia moderna, criador da Terra-Média e de linguagens élficas.",
      conteudo:
        "John Ronald Reuel Tolkien foi professor de filologia e um dos maiores autores do século XX. Criou mundos, povos, idiomas e mitologias completas para suas histórias. O Senhor dos Anéis e O Hobbit são considerados as pedras angulares da literatura de fantasia épica.",
      nacionalidade: "Britânico",
      nascimento: "1892",
      falecimento: "1973",
      genero: "Livro / Fantasia",
      destaque: true,
      imagem_principal:
        "https://jornalcidadaniapopular.com.br/wp-content/uploads/2021/12/tolkien2.jpg",
      obras: [
        {
          id: 1,
          titulo: "O Hobbit",
          tipo: "Livro",
          descricao:
            "A aventura de Bilbo Bolseiro em busca do tesouro do dragão Smaug.",
          imagem:
            "https://m.media-amazon.com/images/I/81mCE+uclxL._UF1000,1000_QL80_.jpg",
        },
        {
          id: 2,
          titulo: "O Senhor dos Anéis",
          tipo: "Livro",
          descricao:
            "A jornada épica para destruir o Um Anel e derrotar Sauron.",
          imagem:
            "https://m.media-amazon.com/images/I/81nV6x2ey4L._AC_UF1000,1000_QL80_.jpg",
        },
        {
          id: 3,
          titulo: "O Silmarillion",
          tipo: "Livro",
          descricao:
            "A mitologia das origens da Terra-Média, publicado postumamente.",
          imagem:
            "https://m.media-amazon.com/images/I/71Gt0U59D3L._AC_UF1000,1000_QL80_.jpg",
        },
        {
          id: 4,
          titulo: "Contos Inacabados",
          tipo: "Livro",
          descricao:
            "Histórias e ensaios da lore da Terra-Média organizados por Christopher Tolkien.",
          imagem: "https://m.media-amazon.com/images/I/91LN5YoH6PL.jpg",
        },
      ],
    },
    {
      id: 4,
      nome: "Christopher Nolan",
      descricao:
        "Diretor visionário de filmes que desafiam a percepção do tempo e da realidade.",
      conteudo:
        "Christopher Nolan é um dos cineastas mais importantes da contemporaneidade. Conhecido por sua abordagem não-linear da narrativa, seus filmes exploram temas de memória, tempo, identidade e ilusão. Prefere técnicas práticas a CGI excessivo, criando experiências cinematográficas densas e únicas.",
      nacionalidade: "Britânico-Americano",
      nascimento: "1970",
      falecimento: null,
      genero: "Filme / Ficção Científica",
      destaque: false,
      imagem_principal:
        "https://d2d7ho1ae66ldi.cloudfront.net/ArquivoNoticias/2a50239a-e07e-11ee-aa78-d602bea5d5c0/christophernolan.jpg",
      obras: [
        {
          id: 1,
          titulo: "Memento",
          tipo: "Filme",
          descricao:
            "Um homem com amnésia anterograde investiga o assassinato de sua esposa.",
          imagem:
            "https://upload.wikimedia.org/wikipedia/pt/thumb/c/cf/MementoCartaz.jpg/250px-MementoCartaz.jpg",
        },
        {
          id: 2,
          titulo: "A Origem",
          tipo: "Filme",
          descricao:
            "Ladrões invadem sonhos alheios para implantar ideias na mente.",
          imagem:
            "https://upload.wikimedia.org/wikipedia/en/thumb/2/2e/Inception_%282010%29_theatrical_poster.jpg/250px-Inception_%282010%29_theatrical_poster.jpg",
        },
        {
          id: 3,
          titulo: "Interestelar",
          tipo: "Filme",
          descricao:
            "Astronautas viajam por buracos de minhoca em busca de um novo lar.",
          imagem:
            "https://upload.wikimedia.org/wikipedia/en/thumb/b/bc/Interstellar_film_poster.jpg/250px-Interstellar_film_poster.jpg",
        },
        {
          id: 4,
          titulo: "Oppenheimer",
          tipo: "Filme",
          descricao:
            "A vida do pai da bomba atômica e o peso moral de sua criação.",
          imagem:
            "https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg",
        },
      ],
    },
    {
      id: 5,
      nome: "Alan Moore",
      descricao:
        "O escritor que elevou os quadrinhos à literatura com narrativas filosóficas e políticas.",
      conteudo:
        "Alan Moore é amplamente considerado o maior escritor de quadrinhos da história. Suas obras exploram política, filosofia, psicologia e ocultismo com profundidade literária incomum no meio. Watchmen foi eleito um dos 100 melhores romances em inglês do século XX pela revista Time.",
      nacionalidade: "Britânico",
      nascimento: "1953",
      falecimento: null,
      genero: "HQ / Filosófico",
      destaque: true,
      imagem_principal:
        "https://upload.wikimedia.org/wikipedia/commons/2/2d/Alan_Moore_%282%29.jpg",
      obras: [
        {
          id: 1,
          titulo: "Watchmen",
          tipo: "HQ",
          descricao:
            "Super-heróis aposentados investigam uma conspiração numa América alternativa.",
          imagem:
            "https://upload.wikimedia.org/wikipedia/en/thumb/a/a2/Watchmen%2C_issue_1.jpg/250px-Watchmen%2C_issue_1.jpg",
        },
        {
          id: 2,
          titulo: "V de Vingança",
          tipo: "HQ",
          descricao:
            "Um anarquista mascarado combate um governo fascista na Inglaterra futurista.",
          imagem:
            "https://m.media-amazon.com/images/I/612jURJ-GGL._AC_UF1000,1000_QL80_.jpg",
        },
        {
          id: 3,
          titulo: "Liga Extraordinária",
          tipo: "HQ",
          descricao:
            "Personagens clássicos da literatura vitoriana unidos em missões secretas.",
          imagem:
            "https://m.media-amazon.com/images/I/91Gb8twn5bL._AC_UF1000,1000_QL80_.jpg",
        },
        {
          id: 4,
          titulo: "De Hell",
          tipo: "HQ",
          descricao:
            "Uma investigação sombria e meticulosa dos crimes de Jack the Ripper.",
          imagem:
            "https://prodimage.images-bn.com/pimages/2940153645643_p0_v1_s600x595.jpg",
        },
      ],
    },
    {
      id: 6,
      nome: "George R.R. Martin",
      descricao:
        "O autor por trás de Westeros, onde nenhum personagem está seguro.",
      conteudo:
        "George Raymond Richard Martin é o criador da saga As Crônicas de Gelo e Fogo, base da série Game of Thrones. Conhecido por subverter expectativas narrativas — inclusive matando protagonistas —, Martin constrói mundos políticos complexos onde moralidade é cinza.",
      nacionalidade: "Americano",
      nascimento: "1948",
      falecimento: null,
      genero: "Livro / Fantasia Política",
      destaque: false,
      imagem_principal:
        "https://comunidadeculturaearte.com/wp-content/uploads/2021/06/George-R.-R.-Martin-scaled.jpg",
      obras: [
        {
          id: 1,
          titulo: "A Guerra dos Tronos",
          tipo: "Livro",
          descricao: "O início da luta pelo Trono de Ferro em Westeros.",
          imagem:
            "https://upload.wikimedia.org/wikipedia/en/thumb/9/93/AGameOfThrones.jpg/250px-AGameOfThrones.jpg",
        },
        {
          id: 2,
          titulo: "A Fúria dos Reis",
          tipo: "Livro",
          descricao: "A guerra dos cinco reis fragmenta os Sete Reinos.",
          imagem:
            "https://m.media-amazon.com/images/I/91PglZzF9kL._AC_UF1000,1000_QL80_.jpg",
        },
        {
          id: 3,
          titulo: "A Tormenta de Espadas",
          tipo: "Livro",
          descricao:
            "O capítulo mais brutal da saga, com a famosa Ceia Vermelha.",
          imagem:
            "https://upload.wikimedia.org/wikipedia/en/thumb/2/24/AStormOfSwords.jpg/250px-AStormOfSwords.jpg",
        },
        {
          id: 4,
          titulo: "Fogo e Sangue",
          tipo: "Livro",
          descricao:
            "A história da Casa Targaryen, base de House of the Dragon.",
          imagem: "https://m.media-amazon.com/images/I/818yNY0mMZL.jpg",
        },
      ],
    },
  ],
  usuarios: [
    {
      id: "187cb7e5-e097-4224-8bc7-b610c855e2b1",
      login: "admin",
      senha: "123",
      nome: "Administrador do Sistema",
      email: "admin@geekgrimoire.com",
      admin: true,
      favoritos: [],
    },
    {
      id: "ec37c83d-4b7f-458d-9e10-3fda7d37cd3e",
      login: "user",
      senha: "123",
      nome: "Usuario Comum",
      email: "user@geekgrimoire.com",
      admin: false,
      favoritos: [],
    },
  ],
};

function initStorage() {
  if (!localStorage.getItem("gg_autores")) {
    localStorage.setItem("gg_autores", JSON.stringify(dadosIniciais.autores));
  }
  if (!localStorage.getItem("gg_usuarios")) {
    localStorage.setItem("gg_usuarios", JSON.stringify(dadosIniciais.usuarios));
  }
}

function getAutores() {
  return JSON.parse(localStorage.getItem("gg_autores")) || [];
}

function setAutores(autores) {
  localStorage.setItem("gg_autores", JSON.stringify(autores));
}

function getUsuarios() {
  return JSON.parse(localStorage.getItem("gg_usuarios")) || [];
}

function setUsuarios(usuarios) {
  localStorage.setItem("gg_usuarios", JSON.stringify(usuarios));
}

function getUsuarioLogado() {
  const raw = sessionStorage.getItem("gg_usuario_logado");
  return raw ? JSON.parse(raw) : null;
}

function setUsuarioLogado(usuario) {
  sessionStorage.setItem("gg_usuario_logado", JSON.stringify(usuario));
}

function logout() {
  sessionStorage.removeItem("gg_usuario_logado");
  window.location.href = "index.html";
}

function getFavoritos() {
  const usuario = getUsuarioLogado();
  if (!usuario) return [];
  const usuarios = getUsuarios();
  const u = usuarios.find(function (x) {
    return x.id === usuario.id;
  });
  return u ? u.favoritos || [] : [];
}

function isFavorito(autorId) {
  return getFavoritos().indexOf(autorId) !== -1;
}

function toggleFavorito(autorId) {
  const usuario = getUsuarioLogado();
  if (!usuario) {
    mostrarPopupCadastro(
      "Crie uma conta gratuita para favoritar autores e montar seu grimório pessoal.",
    );
    return;
  }
  const usuarios = getUsuarios();
  const idx = usuarios.findIndex(function (x) {
    return x.id === usuario.id;
  });
  if (idx === -1) return;
  if (!usuarios[idx].favoritos) {
    usuarios[idx].favoritos = [];
  }
  const fIdx = usuarios[idx].favoritos.indexOf(autorId);
  if (fIdx === -1) {
    usuarios[idx].favoritos.push(autorId);
  } else {
    usuarios[idx].favoritos.splice(fIdx, 1);
  }
  setUsuarios(usuarios);
  setUsuarioLogado(usuarios[idx]);
}

/* ===================== Pop-up de Conta Necessária ===================== */
function buildAuthModal() {
  if (document.getElementById("authRequiredModal")) return;
  const modalHtml =
    "" +
    '<div class="modal fade" id="authRequiredModal" tabindex="-1" aria-hidden="true">' +
    '  <div class="modal-dialog modal-dialog-centered">' +
    '    <div class="modal-content auth-modal-content">' +
    '      <button type="button" class="auth-modal-close" data-bs-dismiss="modal" aria-label="Fechar"><i class="bi bi-x-lg"></i></button>' +
    '      <div class="modal-body text-center">' +
    '        <div class="auth-modal-icon" id="authModalIcon"><i class="bi bi-lock-fill"></i></div>' +
    '        <h4 class="auth-modal-title" id="authModalTitle">Conta necessária</h4>' +
    '        <p class="auth-modal-text" id="authModalText">Você precisa ter uma conta para usar este recurso.</p>' +
    '        <div class="auth-modal-actions" id="authModalActions"></div>' +
    "      </div>" +
    "    </div>" +
    "  </div>" +
    "</div>";
  document.body.insertAdjacentHTML("beforeend", modalHtml);
}

function abrirAuthModal(config) {
  buildAuthModal();
  document.getElementById("authModalTitle").textContent = config.titulo;
  document.getElementById("authModalText").textContent = config.mensagem;
  document.getElementById("authModalIcon").innerHTML =
    '<i class="bi ' + config.icone + '"></i>';
  document.getElementById("authModalActions").innerHTML = config.acoesHtml;

  const modalEl = document.getElementById("authRequiredModal");
  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);

  if (config.onHide) {
    modalEl.addEventListener("hidden.bs.modal", config.onHide, { once: true });
  }

  modal.show();
}

function mostrarPopupCadastro(mensagem, onHide) {
  abrirAuthModal({
    titulo: "Conta necessária",
    icone: "bi-lock-fill",
    mensagem: mensagem || "Crie uma conta gratuita para utilizar este recurso.",
    acoesHtml:
      '<a href="cadastro-usuario.html" class="btn btn-hero-primary w-100"><i class="bi bi-person-plus me-2"></i>Criar Conta</a>' +
      '<a href="login.html" class="auth-modal-secondary-link">Já tem conta? Fazer login</a>',
    onHide: onHide,
  });
}

function mostrarPopupAcessoRestrito(mensagem, onHide) {
  abrirAuthModal({
    titulo: "Acesso restrito",
    icone: "bi-shield-lock-fill",
    mensagem: mensagem || "Esta área é exclusiva para administradores.",
    acoesHtml:
      '<a href="index.html" class="btn btn-hero-secondary w-100"><i class="bi bi-arrow-left me-2"></i>Voltar ao Início</a>',
    onHide: onHide,
  });
}

function tagInfo(tipo) {
  const map = {
    HQ: { cls: "tag-hq", label: "HQ" },
    Livro: { cls: "tag-livro", label: "Livro" },
    Filme: { cls: "tag-filme", label: "Filme" },
  };
  return map[tipo] || { cls: "tag-hq", label: tipo };
}

function generoTag(genero) {
  if (genero.includes("HQ")) return tagInfo("HQ");
  if (genero.includes("Livro")) return tagInfo("Livro");
  if (genero.includes("Filme")) return tagInfo("Filme");
  return { cls: "tag-hq", label: genero };
}

function imgFallback(nome) {
  return (
    "https://via.placeholder.com/400x500/3d0069/c77dff?text=" +
    encodeURIComponent(nome)
  );
}

function gerarId() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    var r = (Math.random() * 16) | 0;
    var v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function buildNavbar(isDetalhe) {
  const nav = document.getElementById("navLinks");
  if (!nav) return;

  const usuario = getUsuarioLogado();
  // Detecta a página atual automaticamente: só fica sem prefixo quando
  // estamos de fato na index.html. Em qualquer outra página (detalhe,
  // favoritos, cadastro-itens, etc.) os links precisam apontar de volta
  // para "index.html#secao".
  const pagina = window.location.pathname.split("/").pop();
  const estaNaIndex = pagina === "" || pagina === "index.html";
  const prefix = estaNaIndex ? "" : "index.html";

  const linksBase = [
    { href: prefix + "#destaque", icon: "bi-stars", label: "Destaques" },
    { href: prefix + "#catalogo", icon: "bi-collection", label: "Catálogo" },
    { href: prefix + "#sobre-aluno", icon: "bi-person", label: "Sobre" },
  ];

  if (usuario && usuario.admin) {
    linksBase.push({
      href: "cadastro-itens.html",
      icon: "bi-pencil-square",
      label: "Cadastro",
    });
  }

  if (usuario) {
    linksBase.push({
      href: "favoritos.html",
      icon: "bi-heart-fill",
      label: "Favoritos",
    });
  }

  nav.innerHTML = linksBase
    .map(function (l) {
      return (
        '<li class="nav-item nav-button"><a class="nav-link" href="' +
        l.href +
        '"><i class="bi ' +
        l.icon +
        ' me-1"></i>' +
        l.label +
        "</a></li>"
      );
    })
    .join("");

  const authContainer = document.getElementById("navAuth");
  if (!authContainer) return;

  if (usuario) {
    authContainer.innerHTML =
      '<div class="d-flex align-items-center gap-2">' +
      '<span class="nav-user-name"><i class="bi bi-person-circle me-1"></i>' +
      usuario.nome.split(" ")[0] +
      "</span>" +
      '<button class="btn-nav-auth" onclick="logout()"><i class="bi bi-box-arrow-right me-1"></i>Sair</button>' +
      "</div>";
  } else {
    authContainer.innerHTML =
      '<a href="login.html" class="btn-nav-auth"><i class="bi bi-person me-1"></i>Login</a>';
  }
}

function buildFooter() {
  const footer = document.getElementById("siteFooter");
  if (!footer) return;
  footer.innerHTML =
    '<div class="container">' +
    '<div class="row g-4 footer-main">' +
    '<div class="col-12 col-md-4">' +
    '<div class="footer-brand"><img src="resources/web-logo.png" alt="Logo" /><span>Geek Grimoire</span></div>' +
    '<p class="footer-desc">Uma biblioteca digital para todos os universos geek. Explore, descubra, conecte-se.</p>' +
    '<div class="footer-socials">' +
    '<a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a>' +
    '<a href="#" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>' +
    '<a href="#" aria-label="Discord"><i class="bi bi-discord"></i></a>' +
    '<a href="#" aria-label="GitHub"><i class="bi bi-github"></i></a>' +
    "</div></div>" +
    '<div class="col-6 col-md-2 offset-md-1"><h6 class="footer-heading">Explorar</h6><ul class="footer-links">' +
    '<li><a href="index.html#destaque">Destaques</a></li>' +
    '<li><a href="index.html#catalogo">Catálogo</a></li>' +
    '<li><a href="index.html#sobre-aluno">Sobre</a></li>' +
    "</ul></div>" +
    '<div class="col-6 col-md-2"><h6 class="footer-heading">Categorias</h6><ul class="footer-links"><li>HQ\'s</li><li>Livros</li><li>Filmes</li></ul></div>' +
    '<div class="col-12 col-md-3"><h6 class="footer-heading">Contato</h6><ul class="footer-links">' +
    '<li><i class="bi bi-envelope me-2"></i>contato@geekgrimoire.com</li>' +
    '<li><i class="bi bi-geo-alt me-2"></i>Brasil</li>' +
    "</ul></div></div>" +
    '<div class="footer-bottom"><span>© 2026 — Desenvolvido por <strong>Caio Henrique Duarte Amaral</strong>.</span></div>' +
    "</div>";
}

function buildHero() {
  return (
    '<section id="hero">' +
    '<div class="hero-bg"></div>' +
    '<div class="container h-100">' +
    '<div class="row h-100 align-items-center">' +
    '<div class="col-12 col-md-7 col-lg-5">' +
    '<div class="hero-text reveal">' +
    '<div class="hero-badge mb-3"><i class="bi bi-stars me-1"></i> Biblioteca Digital Geek</div>' +
    "<h1>Geek Grimoire</h1>" +
    "<p>Uma biblioteca digital dedicada ao universo geek. Explore autores, descubra suas obras e mergulhe em quadrinhos, livros e filmes — como um verdadeiro catálogo de conhecimento.</p>" +
    '<div class="hero-cta d-flex gap-3 flex-wrap mt-4">' +
    '<a href="#destaque" class="btn btn-hero-primary">Explorar Catálogo <i class="bi bi-arrow-right ms-1"></i></a>' +
    '<a href="#sobre-aluno" class="btn btn-hero-secondary">Saiba Mais</a>' +
    "</div></div></div></div></div>" +
    '<div class="scroll-indicator"><div class="scroll-dot"></div></div>' +
    "</section>"
  );
}

function buildStats() {
  const autores = getAutores();
  const hqs = autores.filter(function (a) {
    return a.genero.includes("HQ");
  }).length;
  const livros = autores.filter(function (a) {
    return a.genero.includes("Livro");
  }).length;
  const filmes = autores.filter(function (a) {
    return a.genero.includes("Filme");
  }).length;

  const stats = [
    { target: hqs, label: "Autores de HQ" },
    { target: livros, label: "Autores de Livros" },
    { target: filmes, label: "Autores de Filmes" },
    { target: autores.length, label: "Total de Autores" },
  ];

  return (
    '<section id="stats"><div class="container"><div class="row g-0 stats-row">' +
    stats
      .map(function (s) {
        return (
          '<div class="col-6 col-md-3"><div class="stat-item reveal"><div class="stat-number" data-target="' +
          s.target +
          '">0</div><div class="stat-label">' +
          s.label +
          "</div></div></div>"
        );
      })
      .join("") +
    "</div></div></section>"
  );
}

function buildCarousel() {
  const autores = getAutores();
  const destaques = autores.filter(function (a) {
    return a.destaque;
  });

  const slides = destaques
    .map(function (autor, idx) {
      const tag = generoTag(autor.genero);
      return (
        '<div class="carousel-item ' +
        (idx === 0 ? "active" : "") +
        '">' +
        '<div class="carousel-slide-content">' +
        '<div class="carousel-img-wrap"><img src="' +
        autor.imagem_principal +
        '" alt="' +
        autor.nome +
        '" onerror="this.src=\'' +
        imgFallback(autor.nome) +
        "'\"></div>" +
        '<div class="carousel-text-wrap">' +
        '<span class="card-tag ' +
        tag.cls +
        ' mb-2 d-inline-block">' +
        autor.genero +
        "</span>" +
        '<h3><a href="detalhe.html?id=' +
        autor.id +
        '">' +
        autor.nome +
        "</a></h3>" +
        "<p>" +
        autor.descricao +
        "</p>" +
        '<a href="detalhe.html?id=' +
        autor.id +
        '" class="btn btn-hero-primary mt-3">Ver Detalhes <i class="bi bi-arrow-right ms-1"></i></a>' +
        "</div></div></div>"
      );
    })
    .join("");

  const indicators = destaques
    .map(function (_, idx) {
      return (
        '<button type="button" data-bs-target="#geekCarousel" data-bs-slide-to="' +
        idx +
        '" class="' +
        (idx === 0 ? "active" : "") +
        '" aria-label="Slide ' +
        (idx + 1) +
        '"></button>'
      );
    })
    .join("");

  return (
    '<section id="destaque" class="section-wrap">' +
    '<div class="container">' +
    '<div class="row mb-4"><div class="col-12 text-center reveal">' +
    '<h2 class="section-title">Autores em Destaque</h2>' +
    '<p class="section-subtitle">Os criadores mais explorados do nosso grimório</p>' +
    "</div></div>" +
    '<div id="geekCarousel" class="carousel slide reveal" data-bs-ride="carousel" data-bs-interval="5000">' +
    '<div class="carousel-inner">' +
    slides +
    "</div>" +
    '<button class="carousel-control-prev" type="button" data-bs-target="#geekCarousel" data-bs-slide="prev"><span class="carousel-btn-inner"><i class="bi bi-chevron-left"></i></span><span class="visually-hidden">Anterior</span></button>' +
    '<button class="carousel-control-next" type="button" data-bs-target="#geekCarousel" data-bs-slide="next"><span class="carousel-btn-inner"><i class="bi bi-chevron-right"></i></span><span class="visually-hidden">Próximo</span></button>' +
    '<div class="carousel-indicators">' +
    indicators +
    "</div>" +
    "</div></div></section>"
  );
}

function buildFavBtn(autorId) {
  const usuario = getUsuarioLogado();
  if (!usuario) {
    return (
      '<button class="fav-btn fav-vazio" title="Crie uma conta para favoritar" onclick="event.stopPropagation(); mostrarPopupCadastro(\'Crie uma conta gratuita para favoritar autores e montar seu grimório pessoal.\')">' +
      '<i class="bi bi-heart"></i></button>'
    );
  }
  const fav = isFavorito(autorId);
  return (
    '<button class="fav-btn ' +
    (fav ? "fav-cheio" : "fav-vazio") +
    '" title="' +
    (fav ? "Remover dos favoritos" : "Adicionar aos favoritos") +
    '" onclick="handleToggleFav(event,' +
    autorId +
    ')">' +
    '<i class="bi ' +
    (fav ? "bi-heart-fill" : "bi-heart") +
    '"></i></button>'
  );
}

function handleToggleFav(event, autorId) {
  event.stopPropagation();
  toggleFavorito(autorId);
  renderCards(
    document.getElementById("searchInput")
      ? document.getElementById("searchInput").value
      : "",
  );
}

// NOVA FUNÇÃO: Excluir autor (apenas admin)
function excluirAutor(autorId) {
  const usuario = getUsuarioLogado();
  if (!usuario || !usuario.admin) {
    mostrarPopupAcessoRestrito("Apenas administradores podem excluir autores.");
    return;
  }
  if (!confirm("Tem certeza que deseja excluir este autor permanentemente?"))
    return;

  let autores = getAutores();
  const autor = autores.find((a) => a.id === autorId);
  if (!autor) {
    alert("Autor não encontrado.");
    return;
  }

  // Remove dos favoritos de todos os usuários
  let usuarios = getUsuarios();
  usuarios = usuarios.map((u) => {
    if (u.favoritos && u.favoritos.includes(autorId)) {
      u.favoritos = u.favoritos.filter((id) => id !== autorId);
    }
    return u;
  });
  setUsuarios(usuarios);

  // Remove o autor
  autores = autores.filter((a) => a.id !== autorId);
  setAutores(autores);

  // Se estiver na página de detalhe, redireciona para index, senão recarrega
  if (window.location.pathname.includes("detalhe.html")) {
    window.location.href = "index.html";
  } else {
    window.location.reload();
  }
}

function renderCards(filtro) {
  const container = document.getElementById("cardsContainer");
  if (!container) return;
  const autores = getAutores();
  const termo = (filtro || "").toLowerCase().trim();

  const filtrados = termo
    ? autores.filter(function (a) {
        return (
          a.nome.toLowerCase().includes(termo) ||
          a.descricao.toLowerCase().includes(termo)
        );
      })
    : autores;

  if (filtrados.length === 0) {
    container.innerHTML =
      '<div class="col-12 text-center py-5"><p style="color:rgba(224,170,255,0.6);font-size:1.1rem;"><i class="bi bi-search me-2"></i>Nenhum autor encontrado para "<strong>' +
      filtro +
      '</strong>".</p></div>';
    return;
  }

  const usuario = getUsuarioLogado();
  const isAdmin = usuario && usuario.admin;

  container.innerHTML = filtrados
    .map(function (autor) {
      const tag = generoTag(autor.genero);
      return (
        '<div class="col-12 col-sm-6 col-lg-4 reveal">' +
        '<div class="catalog-card" onclick="window.location=\'detalhe.html?id=' +
        autor.id +
        '\'" role="button" tabindex="0">' +
        '<div class="card-img-wrap">' +
        '<img src="' +
        autor.imagem_principal +
        '" alt="' +
        autor.nome +
        '" onerror="this.src=\'' +
        imgFallback(autor.nome) +
        "'\">" +
        '<span class="card-tag-overlay ' +
        tag.cls +
        '">' +
        tag.label +
        "</span>" +
        buildFavBtn(autor.id) +
        (isAdmin
          ? `
        <div class="admin-actions" style="position:absolute;bottom:0.6rem;right:0.6rem;display:flex;gap:0.3rem;z-index:5;">
          <button class="crud-btn-edit" onclick="event.stopPropagation();window.location='cadastro-itens.html?edit=${autor.id}'"><i class="bi bi-pencil"></i></button>
          <button class="crud-btn-del" onclick="event.stopPropagation();excluirAutor(${autor.id})"><i class="bi bi-trash"></i></button>
        </div>`
          : "") +
        "</div>" +
        '<div class="card-body-custom">' +
        "<h5>" +
        autor.nome +
        "</h5>" +
        '<p class="card-meta"><i class="bi bi-geo-alt me-1"></i>' +
        autor.nacionalidade +
        " · " +
        autor.nascimento +
        (autor.falecimento ? " – " + autor.falecimento : "") +
        "</p>" +
        "<p>" +
        autor.descricao +
        "</p>" +
        '<span class="card-obras-count"><i class="bi bi-collection me-1"></i>' +
        autor.obras.length +
        " obra" +
        (autor.obras.length > 1 ? "s" : "") +
        "</span>" +
        "</div></div></div>"
      );
    })
    .join("");

  document.querySelectorAll(".reveal").forEach(function (el) {
    el.classList.add("visible");
  });
}

function buildCards() {
  return (
    '<section id="catalogo" class="section-wrap">' +
    '<div class="container">' +
    '<div class="row mb-4">' +
    '<div class="col-12 text-center reveal">' +
    '<h2 class="section-title">Todos os Autores</h2>' +
    '<p class="section-subtitle">Clique em um autor para ver suas obras e produções</p>' +
    "</div>" +
    '<div class="col-12 mt-3">' +
    '<div class="search-cards-wrap">' +
    '<div class="input-group search-cards-group">' +
    '<span class="input-group-text search-input-icon"><i class="bi bi-search"></i></span>' +
    '<input type="text" id="searchInput" class="form-control search-input" placeholder="Pesquisar por nome ou descrição..." />' +
    '<button class="btn search-close-btn" id="searchClear" title="Limpar pesquisa"><i class="bi bi-x-lg"></i></button>' +
    "</div></div></div></div>" +
    '<div class="row g-4" id="cardsContainer"></div>' +
    "</div></section>"
  );
}

function buildAlunoSection() {
  return (
    '<section id="sobre-aluno" class="section-wrap">' +
    '<div class="container">' +
    '<div class="row mb-5"><div class="col-12 text-center reveal"><h2 class="section-title">Informações do Aluno</h2></div></div>' +
    '<div class="row g-4">' +
    '<div class="col-12 col-md-6 reveal"><div class="aluno-box">' +
    '<h5 class="aluno-box-title"><i class="bi bi-info-circle-fill me-2"></i>Sobre o Projeto</h5>' +
    "<p>O <strong>Geek Grimoire</strong> é uma biblioteca digital voltada para o universo geek, catalogando autores e suas respectivas produções — HQs, livros e filmes.</p>" +
    "<p>A proposta é conectar fãs aos criadores que amam, com uma experiência visual imersiva. Os dados são gerenciados via LocalStorage e renderizados dinamicamente com JavaScript + Bootstrap 5.</p>" +
    '<div class="aluno-tags mt-3">' +
    '<span class="aluno-tag"><i class="bi bi-book-half me-1"></i>HQs</span>' +
    '<span class="aluno-tag"><i class="bi bi-journals me-1"></i>Livros</span>' +
    '<span class="aluno-tag"><i class="bi bi-camera-reels me-1"></i>Filmes</span>' +
    '<span class="aluno-tag"><i class="bi bi-people me-1"></i>Autores</span>' +
    "</div></div></div>" +
    '<div class="col-12 col-md-6 reveal"><div class="aluno-box autoria-box">' +
    '<h5 class="aluno-box-title"><i class="bi bi-person-badge-fill me-2"></i>Autoria</h5>' +
    '<div class="autoria-info">' +
    '<div class="autoria-avatar"><i class="bi bi-person-circle"></i></div>' +
    '<div class="autoria-dados">' +
    '<div class="autoria-row"><span class="autoria-label">Aluno</span><span class="autoria-value">Caio Henrique Duarte Amaral</span></div>' +
    '<div class="autoria-row"><span class="autoria-label">Matrícula</span><span class="autoria-value">918561</span></div>' +
    '<div class="autoria-row"><span class="autoria-label">Curso</span><span class="autoria-value">Sistemas de Informação</span></div>' +
    '<div class="autoria-row"><span class="autoria-label">Turma</span><span class="autoria-value">Noite</span></div>' +
    '<div class="autoria-row"><span class="autoria-label">Projeto</span><span class="autoria-value">Geek Grimoire — Pessoas e Produções</span></div>' +
    "</div></div>" +
    '<div class="mt-4"><span class="autoria-label">Redes Sociais</span>' +
    '<div class="footer-socials mt-2">' +
    '<a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a>' +
    '<a href="#" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>' +
    '<a href="#" aria-label="GitHub"><i class="bi bi-github"></i></a>' +
    '<a href="#" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>' +
    "</div></div></div></div></div></div></section>"
  );
}

function buildDetalhePage(autor) {
  document.title = autor.nome + " — Geek Grimoire";

  const obras = autor.obras
    .map(function (obra) {
      const tag = tagInfo(obra.tipo);
      return (
        '<div class="col-12 col-sm-6 col-md-3">' +
        '<div class="obra-card">' +
        '<div class="obra-img-wrap">' +
        '<img src="' +
        obra.imagem +
        '" alt="' +
        obra.titulo +
        '" onerror="this.src=\'' +
        imgFallback(obra.titulo) +
        "'\">" +
        '<span class="card-tag-overlay ' +
        tag.cls +
        '">' +
        tag.label +
        "</span>" +
        "</div>" +
        '<div class="obra-body"><h6>' +
        obra.titulo +
        "</h6><p>" +
        obra.descricao +
        "</p></div>" +
        "</div></div>"
      );
    })
    .join("");

  const usuario = getUsuarioLogado();
  const isAdmin = usuario && usuario.admin;
  const fav = isFavorito(autor.id);
  const favBtnDetalhe = usuario
    ? '<button class="fav-btn-detalhe ' +
      (fav ? "fav-cheio" : "fav-vazio") +
      '" id="favBtnDetalhe" onclick="handleFavDetalhe(' +
      autor.id +
      ')">' +
      '<i class="bi ' +
      (fav ? "bi-heart-fill" : "bi-heart") +
      '"></i> ' +
      (fav ? "Remover dos favoritos" : "Adicionar aos favoritos") +
      "</button>"
    : '<button class="fav-btn-detalhe fav-vazio" onclick="mostrarPopupCadastro(\'Crie uma conta gratuita para favoritar autores e montar seu grimório pessoal.\')"><i class="bi bi-heart"></i> Favoritar</button>';

  const adminBtns = isAdmin
    ? `
    <div class="d-flex gap-2 mt-4 flex-wrap">
      <a href="cadastro-itens.html?edit=${autor.id}" class="btn btn-hero-secondary"><i class="bi bi-pencil me-1"></i>Editar Autor</a>
      <button class="btn btn-hero-secondary" style="border-color:rgba(255,100,100,0.4);color:#ff8a8a;" onclick="excluirAutor(${autor.id})"><i class="bi bi-trash me-1"></i>Excluir Autor</button>
    </div>`
    : "";

  return (
    '<div style="padding-top: 7rem;">' +
    '<div class="container mb-4"><nav aria-label="breadcrumb"><ol class="breadcrumb geek-breadcrumb">' +
    '<li class="breadcrumb-item"><a href="index.html"><i class="bi bi-house me-1"></i>Início</a></li>' +
    '<li class="breadcrumb-item"><a href="index.html#catalogo">Catálogo</a></li>' +
    '<li class="breadcrumb-item active">' +
    autor.nome +
    "</li>" +
    "</ol></nav></div>" +
    '<section class="section-wrap"><div class="container">' +
    '<div class="row mb-4"><div class="col-12 reveal"><h2 class="section-title"><i class="bi bi-person-fill me-2"></i>Informações Gerais</h2><div class="section-divider"></div></div></div>' +
    '<div class="row g-5 align-items-start reveal">' +
    '<div class="col-12 col-md-4"><div class="detalhe-img-wrap"><img src="' +
    autor.imagem_principal +
    '" alt="' +
    autor.nome +
    '" onerror="this.src=\'' +
    imgFallback(autor.nome) +
    "'\"></div></div>" +
    '<div class="col-12 col-md-8">' +
    '<span class="card-tag ' +
    generoTag(autor.genero).cls +
    ' mb-3 d-inline-block">' +
    autor.genero +
    "</span>" +
    '<div class="d-flex align-items-center gap-3 mb-2 flex-wrap">' +
    '<h2 class="detalhe-nome mb-0">' +
    autor.nome +
    "</h2>" +
    favBtnDetalhe +
    "</div>" +
    '<p class="detalhe-descricao">' +
    autor.conteudo +
    "</p>" +
    '<div class="detalhe-meta-grid">' +
    '<div class="detalhe-meta-item"><i class="bi bi-geo-alt-fill"></i><div><span class="meta-label">Nacionalidade</span><span class="meta-value">' +
    autor.nacionalidade +
    "</span></div></div>" +
    '<div class="detalhe-meta-item"><i class="bi bi-calendar3"></i><div><span class="meta-label">Nascimento</span><span class="meta-value">' +
    autor.nascimento +
    "</span></div></div>" +
    '<div class="detalhe-meta-item"><i class="bi bi-hourglass-split"></i><div><span class="meta-label">Falecimento</span><span class="meta-value">' +
    (autor.falecimento || "Vivo(a)") +
    "</span></div></div>" +
    '<div class="detalhe-meta-item"><i class="bi bi-tags-fill"></i><div><span class="meta-label">Gênero / Mídia</span><span class="meta-value">' +
    autor.genero +
    "</span></div></div>" +
    '<div class="detalhe-meta-item"><i class="bi bi-collection-fill"></i><div><span class="meta-label">Obras Cadastradas</span><span class="meta-value">' +
    autor.obras.length +
    " produção(ões)</span></div></div>" +
    '<div class="detalhe-meta-item"><i class="bi bi-star-fill" style="color:var(--mauve_magic)"></i><div><span class="meta-label">Destaque</span><span class="meta-value">' +
    (autor.destaque ? "⭐ Em Destaque" : "Catálogo Geral") +
    "</span></div></div>" +
    "</div>" +
    adminBtns +
    "</div></div></div></section>" +
    '<section class="section-wrap"><div class="container">' +
    '<div class="row mb-4"><div class="col-12 reveal"><h2 class="section-title"><i class="bi bi-collection-fill me-2"></i>Obras Vinculadas</h2><div class="section-divider"></div><p class="section-subtitle">Produções catalogadas deste autor</p></div></div>' +
    '<div class="row g-4">' +
    obras +
    "</div>" +
    "</div></section>" +
    '<div class="container text-center my-5"><a href="index.html" class="btn btn-hero-secondary"><i class="bi bi-arrow-left me-2"></i>Voltar ao Catálogo</a></div>' +
    "</div>"
  );
}

function handleFavDetalhe(autorId) {
  toggleFavorito(autorId);
  const fav = isFavorito(autorId);
  const btn = document.getElementById("favBtnDetalhe");
  if (!btn) return;
  btn.className = "fav-btn-detalhe " + (fav ? "fav-cheio" : "fav-vazio");
  btn.innerHTML =
    '<i class="bi ' +
    (fav ? "bi-heart-fill" : "bi-heart") +
    '"></i> ' +
    (fav ? "Remover dos favoritos" : "Adicionar aos favoritos");
}

function buildDetalheNotFound() {
  return (
    '<div class="container text-center" style="padding-top: 10rem; padding-bottom: 4rem;">' +
    '<i class="bi bi-exclamation-triangle" style="font-size:3rem;color:var(--mauve_magic)"></i>' +
    '<h3 class="mt-3" style="color:white;font-family:\'Cinzel\',serif">Autor não encontrado</h3>' +
    '<a href="index.html" class="btn btn-hero-primary mt-4">Voltar ao início</a>' +
    "</div>"
  );
}

function initReveal() {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const parent = entry.target.closest(".row, .stats-row");
          const siblings = parent ? Array.from(parent.children) : [];
          const delay = siblings.indexOf(entry.target) * 80;
          setTimeout(function () {
            entry.target.classList.add("visible");
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  document.querySelectorAll(".reveal").forEach(function (el) {
    observer.observe(el);
  });
}

function initCounters() {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target);
          var val = 0;
          const step = Math.ceil(target / (1800 / 16));
          const iv = setInterval(function () {
            val = Math.min(val + step, target);
            el.textContent = val.toLocaleString("pt-BR");
            if (val >= target) clearInterval(iv);
          }, 16);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 },
  );
  document.querySelectorAll(".stat-number").forEach(function (el) {
    observer.observe(el);
  });
}

function initNavbarShrink() {
  const navbar = document.querySelector("nav.navbar");
  if (!navbar) return;
  window.addEventListener("scroll", function () {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
  });
}

function initSearch() {
  const toggle = document.getElementById("searchToggle");
  const bar = document.getElementById("searchBar");
  const close = document.getElementById("searchClose");
  if (!toggle || !bar || !close) return;
  const input = bar.querySelector(".search-input");
  toggle.addEventListener("click", function () {
    bar.classList.add("open");
    setTimeout(function () {
      if (input) input.focus();
    }, 100);
  });
  close.addEventListener("click", function () {
    bar.classList.remove("open");
  });
}

function initParticles() {
  const container = document.getElementById("particles");
  if (!container) return;
  for (var i = 0; i < 28; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = Math.random() * 4 + 2;
    p.style.cssText =
      "width:" +
      size +
      "px;height:" +
      size +
      "px;left:" +
      Math.random() * 100 +
      "%;animation-duration:" +
      (Math.random() * 18 + 12) +
      "s;animation-delay:" +
      Math.random() * 12 +
      "s;opacity:0;";
    container.appendChild(p);
  }
}

function initCardSearch() {
  const input = document.getElementById("searchInput");
  const clearBtn = document.getElementById("searchClear");
  if (!input) return;
  input.addEventListener("input", function () {
    renderCards(input.value);
  });
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      input.value = "";
      renderCards("");
      input.focus();
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  initStorage();

  const content = document.getElementById("pageContent");
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const isDetalhe = !!id;

  buildNavbar(isDetalhe);
  buildFooter();

  if (content) {
    if (isDetalhe) {
      const autores = getAutores();
      const autor = autores.find(function (a) {
        return a.id === parseInt(id);
      });
      content.innerHTML = autor
        ? buildDetalhePage(autor)
        : buildDetalheNotFound();
    } else {
      content.innerHTML =
        buildHero() +
        buildStats() +
        buildCarousel() +
        buildCards() +
        buildAlunoSection();
      renderCards("");
      initCardSearch();
    }
  }

  initParticles();
  initNavbarShrink();
  initReveal();
  initCounters();
});