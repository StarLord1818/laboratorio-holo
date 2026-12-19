class MobileNavbar {
    constructor (mobileMenu, navList, navLinks) {
        this.mobileMenu = document.querySelector(mobileMenu);
        this.navList = document.querySelector(navList);
        this.navLinks = document.querySelectorAll(navLinks);
        this.activeClass = "active";

        this.handleClick = this.handleClick.bind(this);
    }
    animateLinks() {
    this.navLinks.forEach((link, index) => {
        link.style.animation
            ? (link.style.animation = "")
            : (link.style.animation =
                `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`);
    });
}
    handleClick() {
        this.navList.classList.toggle(this.activeClass);

        this.mobileMenu.classList.toggle(this.activeClass);

        document.body.classList.toggle("menu-open");

        this.animateLinks()

        this.mobileMenu.setAttribute(
    "aria-expanded",
    this.navList.classList.contains(this.activeClass)
        );
    }

    handleLinkClick() {
    this.navList.classList.remove(this.activeClass);
    this.mobileMenu.classList.remove(this.activeClass);

    document.body.classList.remove("menu-open");

    this.navLinks.forEach(link => {
        link.style.animation = "";
    });

    this.mobileMenu.setAttribute("aria-expanded", "false");
}
    addClickEvent() {
    this.mobileMenu.addEventListener("click", this.handleClick);

    this.navLinks.forEach(link => {
        link.addEventListener("click", () => {
            this.handleLinkClick();
        });
    });
}
    init () {
        if (this.mobileMenu) {
            this.addClickEvent();
        }
        return this;
    }
}

const mobileNavbar = new MobileNavbar (
    ".mobile-menu",
    ".nav-list",
    ".nav-list li",
);

mobileNavbar.init();

    // Cria o quarto card dentro da seção de fotos
const fotos = document.querySelector("#fotos");

if (fotos && !document.querySelector("#imagem4")) {
    const imagem4 = document.createElement("div");

    imagem4.id = "imagem4";

    fotos.appendChild(imagem4);
}

const imagensParallax = document.querySelectorAll("#imagem1, #imagem2, #imagem3, #imagemholo, .imagemrelacoes, #imagemlawrence, #imagemnora, #imagemdian, #imagemrichten, .divimagem");

function atualizarParallax() {
    imagensParallax.forEach(imagem => {
        const posicao = imagem.getBoundingClientRect();

        // Distância do centro da imagem até o centro da tela
        const distancia = posicao.top + posicao.height / 2 - window.innerHeight / 2;

        // Limita o movimento da imagem
        const movimento = Math.max(-40, Math.min(40, distancia * -0.12));

        imagem.style.setProperty("--parallax-y", `${movimento}px`);
    });
}

window.addEventListener("scroll", atualizarParallax);
window.addEventListener("resize", atualizarParallax);

atualizarParallax();
// PARALLAX EXCLUSIVO PARA DESKTOP

const imagensParallaxDesktop = document.querySelectorAll(
    "#imagemcomercio, #imagemconfianca, #imagemtradicoes"
);

// Verifica se a tela possui pelo menos 1200px
const telaDesktop = window.matchMedia("(min-width: 1200px)");

function atualizarParallaxDesktop() {

    // Não executa o efeito no mobile
    if (!telaDesktop.matches) {

        imagensParallaxDesktop.forEach(imagem => {
            imagem.style.removeProperty("--parallax-y");
        });

        return;
    }

    imagensParallaxDesktop.forEach(imagem => {

        const posicao = imagem.getBoundingClientRect();

        const distancia =
            posicao.top + posicao.height / 2 - window.innerHeight / 2;

        const movimento = Math.max(
            -40,
            Math.min(40, distancia * -0.12)
        );

        imagem.style.setProperty(
            "--parallax-y",
            `${movimento}px`
        );

    });
}

// Eventos exclusivos desse parallax
window.addEventListener("scroll", atualizarParallaxDesktop, {
    passive: true
});

window.addEventListener("resize", atualizarParallaxDesktop);

// Atualiza quando a tela muda entre mobile e desktop
if (telaDesktop.addEventListener) {
    telaDesktop.addEventListener("change", atualizarParallaxDesktop);
} else {
    telaDesktop.addListener(atualizarParallaxDesktop);
}

atualizarParallaxDesktop();


/* =========================================
   IDENTIFICAÇÃO DA SEÇÃO BASTIDORES
========================================= */

// Procura o título Bastidores
const tituloBastidores = document.querySelector(
    ".botoes .bastidores"
);

// Encontra a seção que contém esse título
const secaoBastidores = tituloBastidores
    ? tituloBastidores.closest(".botoes")
    : null;


/* =========================================
   CRIAÇÃO DOS CARDS DE IMAGEM
========================================= */

const dadosImagensBastidores = [
    {
        classe: "imagem-autor",
        src: "Imagens/bastidores1.png",
        alt: "Imagem relacionada ao autor"
    },
    {
        classe: "imagem-ilustracoes",
        src: "Imagens/bastidores3.png",
        alt: "Ilustrações de Spice and Wolf"
    },
    {
        classe: "imagem-ambientacao",
        src: "Imagens/landscape6(2).jpeg",
        alt: "Ambientação medieval de Spice and Wolf"
    },
    {
        classe: "imagem-generos",
        src: "Imagens/bastidores4.png",
        alt: "Cena de Spice and Wolf"
    }
];

if (secaoBastidores) {

    dadosImagensBastidores.forEach(dados => {

        // Evita criar cards duplicados
        if (secaoBastidores.querySelector(`.${dados.classe}`)) {
            return;
        }

        const card = document.createElement("div");

        card.classList.add("imagem-bastidor", dados.classe);

        const imagem = document.createElement("img");

        imagem.src = dados.src;
        imagem.alt = dados.alt;

        card.appendChild(imagem);

        secaoBastidores.appendChild(card);

    });

}


/* =========================================
   ANIMAÇÃO DOS CARTÕES DE TEXTO
========================================= */

// Seleciona somente os cartões de texto
// dentro da seção Bastidores

const cartoes = secaoBastidores
    ? secaoBastidores.querySelectorAll(".divbotoes")
    : [];

if ("IntersectionObserver" in window && cartoes.length > 0) {

    const observador = new IntersectionObserver((elementos) => {

        elementos.forEach(elemento => {

            if (elemento.intersectionRatio >= 0.15) {

                // Cartão entrando na área visível
                elemento.target.classList.add("visivel");

            } else {

                // Cartão saindo da área visível
                elemento.target.classList.remove("visivel");

            }

        });

    }, {
        threshold: 0.15
    });

    cartoes.forEach((cartao, index) => {

        cartao.classList.add("revelar");

        // Pequeno intervalo entre as aparições
        cartao.style.setProperty(
            "--atraso",
            `${index * 0.15}s`
        );

        observador.observe(cartao);

    });

} else {

    // Caso o navegador não suporte IntersectionObserver
    cartoes.forEach(cartao => {
        cartao.classList.add("revelar", "visivel");
    });

}


