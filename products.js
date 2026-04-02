var CACAU_IMG = "https://www.cacaushow.com.br/on/demandware.static/-/Sites-masterCatalog_CacauShow/default/";
var CACAU_LOGO = "https://www.cacaushow.com.br/on/demandware.static/Sites-CacauShow-Site/-/default/dw2248b93d/svg/logo_cacau_show.svg";

var PRODUCTS = [
  {
    id: 1, slug: "ovo-lacreme-ao-leite-348g",
    name: "Ovo de Pascoa laCreme ao Leite 348g",
    desc: "Ovo de chocolate ao leite da linha laCreme, feito com cacau selecionado e textura cremosa irresistivel.",
    price: 44.90, oldPrice: 94.99,
    img: CACAU_IMG + "dwc3d017f4/medium/1003503_1.png",
    category: "lacreme", featured: true, brand: "laCreme", weight: "348g"
  },
  {
    id: 2, slug: "ovo-lacreme-mezzo-200g",
    name: "Ovo de Pascoa laCreme Mezzo 200g",
    desc: "Ovo de chocolate meio amargo e ao leite, com blend exclusivo laCreme. Intensidade e cremosidade.",
    price: 29.90, oldPrice: 64.99,
    img: CACAU_IMG + "dwd36267f3/medium/1003505_1.png",
    category: "lacreme", featured: true, brand: "laCreme", weight: "200g"
  },
  {
    id: 3, slug: "ovo-dreams-dubai-pistache-400g",
    name: "Ovo de Pascoa Dreams Dubai Pistache 400g",
    desc: "O famoso chocolate Dubai agora em ovo de Pascoa! Recheado com creme de pistache e crocante.",
    price: 69.90, oldPrice: 159.99,
    img: CACAU_IMG + "dw136c81fc/medium/1003868_1.png",
    category: "dreams", featured: true, brand: "Dreams", weight: "400g"
  },
  {
    id: 4, slug: "ovo-cacau-magia-ao-leite-80g",
    name: "Ovo Cacau Magia ao Leite 80g",
    desc: "Ovo classico ao leite com surpresa dentro. Ideal para presentear criancas nesta Pascoa.",
    price: 13.90, oldPrice: 29.99,
    img: CACAU_IMG + "dw1a4ec0b9/medium/1000323_1.png",
    category: "tradicional", featured: false, brand: "Cacau Show", weight: "80g"
  },
  {
    id: 5, slug: "ovo-ovinhos-lacreme-kids-180g",
    name: "Ovo de Pascoa Ovinhos laCreme Kids 180g",
    desc: "Ovo especial para criancas com ovinhos de chocolate laCreme dentro. Diversao e sabor.",
    price: 24.90, oldPrice: 54.99,
    img: CACAU_IMG + "dwf7b827f2/medium/1003885_1.png",
    category: "lacreme", featured: false, brand: "laCreme", weight: "180g"
  },
  {
    id: 6, slug: "ovo-ao-leite-miau-200g",
    name: "Ovo de Pascoa ao Leite Miau 200g",
    desc: "Ovo de chocolate ao leite da colecao Miau, com personagem adoravel e chocolate premium.",
    price: 29.90, oldPrice: 64.99,
    img: CACAU_IMG + "dw88f5caea/medium/1002505_1.png",
    category: "tradicional", featured: false, brand: "Miau", weight: "200g"
  },
  {
    id: 7, slug: "ovo-lacreme-branco-348g",
    name: "Ovo de Pascoa laCreme Branco 348g",
    desc: "Ovo de chocolate branco cremoso da linha laCreme. Suave, doce e com textura aveludada.",
    price: 44.90, oldPrice: 94.99,
    img: CACAU_IMG + "dwa89702f1/medium/1003504_1.png",
    category: "lacreme", featured: true, brand: "laCreme", weight: "348g"
  },
  {
    id: 8, slug: "ovo-lacreme-zero-acucar-400g",
    name: "Ovo Recheado laCreme Zero Acucar 400g",
    desc: "Ovo de chocolate ao leite sem adicao de acucar, recheado com creme laCreme.",
    price: 64.90, oldPrice: 149.99,
    img: CACAU_IMG + "dwe1b344e2/medium/1002904_1.png",
    category: "lacreme", featured: false, brand: "laCreme", weight: "400g"
  },
  {
    id: 9, slug: "ovo-dreams-merengue-morango-400g",
    name: "Ovo Dreams Merengue de Morango 400g",
    desc: "Ovo de chocolate ao leite recheado com creme de merengue e morango.",
    price: 57.90, oldPrice: 129.99,
    img: CACAU_IMG + "dw1f07c5b2/medium/1003890_1.png",
    category: "dreams", featured: false, brand: "Dreams", weight: "400g"
  },
  {
    id: 10, slug: "caixa-bombons-dreams-150g",
    name: "Caixa de Bombons Dreams 150g",
    desc: "Caixa premium com bombons sortidos da linha Dreams. Presente sofisticado.",
    price: 27.90, oldPrice: 59.99,
    img: CACAU_IMG + "dw790cfcd5/medium/1002558_1.png",
    category: "chocolates", featured: false, brand: "Dreams", weight: "150g"
  },
  {
    id: 11, slug: "ovo-classicos-ao-leite-trufa-280g",
    name: "Ovo Classicos ao Leite Trufa 280g",
    desc: "Ovo de chocolate ao leite com trufas classicas Cacau Show.",
    price: 39.90, oldPrice: 84.99,
    img: CACAU_IMG + "dwa6f46eac/medium/1003516_1.png",
    category: "tradicional", featured: false, brand: "Cacau Show", weight: "280g"
  },
  {
    id: 12, slug: "bolo-pascoa-doce-de-leite-450g",
    name: "Bolo de Pascoa Doce de Leite 450g",
    desc: "Bolo artesanal de Pascoa com recheio de doce de leite e cobertura de chocolate.",
    price: 32.90, oldPrice: 69.99,
    img: CACAU_IMG + "dw07754e03/medium/1003917_1.png",
    category: "bolos", featured: false, brand: "Cacau Show", weight: "450g"
  },
  {
    id: 13, slug: "ovo-dreams-mil-folhas-400g",
    name: "Ovo Dreams Mil-Folhas 400g",
    desc: "Ovo de chocolate com recheio inspirado na classica sobremesa mil-folhas.",
    price: 57.90, oldPrice: 129.99,
    img: CACAU_IMG + "dwc05194a4/medium/1001133_1.png",
    category: "dreams", featured: false, brand: "Dreams", weight: "400g"
  },
  {
    id: 14, slug: "ovo-lacreme-pistache-348g",
    name: "Ovo de Pascoa laCreme Pistache 348g",
    desc: "Ovo de chocolate com creme de pistache da linha laCreme. Sabor sofisticado.",
    price: 44.90, oldPrice: 99.99,
    img: CACAU_IMG + "dw6b8e13be/medium/1003823_1.png",
    category: "lacreme", featured: true, brand: "laCreme", weight: "348g"
  },
  {
    id: 15, slug: "ovo-classicos-bombons-280g",
    name: "Ovo Classicos ao Leite com Bombons 280g",
    desc: "Ovo de chocolate ao leite acompanhado de bombons classicos sortidos.",
    price: 39.90, oldPrice: 84.99,
    img: CACAU_IMG + "dw07754e03/medium/1003515_1.png",
    category: "tradicional", featured: false, brand: "Cacau Show", weight: "280g"
  },
  {
    id: 16, slug: "ovo-dreams-coco-caramelizado-400g",
    name: "Ovo Dreams Coco Caramelizado 400g",
    desc: "Ovo de chocolate ao leite com recheio de coco caramelizado. Tropical e irresistivel.",
    price: 54.90, oldPrice: 129.99,
    img: CACAU_IMG + "dw13ba17ae/medium/1003891_1.png",
    category: "dreams", featured: false, brand: "Dreams", weight: "400g"
  },
  {
    id: 17, slug: "tablete-chef-macadamia-120g",
    name: "Tablete do Chef Macadamia 120g",
    desc: "Tablete artesanal de chocolate ao leite com pedacos de macadamia crocante.",
    price: 17.90, oldPrice: 39.99,
    img: CACAU_IMG + "dw3b411dda/medium/1003870_1.png",
    category: "chocolates", featured: false, brand: "Cacau Show", weight: "120g"
  },
  {
    id: 18, slug: "ovo-dreams-brigadeiro-400g",
    name: "Ovo Dreams Brigadeiro 400g",
    desc: "Ovo de chocolate ao leite com recheio de brigadeiro gourmet.",
    price: 57.90, oldPrice: 129.99,
    img: CACAU_IMG + "dw122d3a41/medium/1000972_1.png",
    category: "dreams", featured: false, brand: "Dreams", weight: "400g"
  },
  {
    id: 19, slug: "ovo-colher-duo-chef-300g",
    name: "Ovo de Colher Duo Do Chef 300g",
    desc: "Ovo para comer de colher com duas camadas: chocolate ao leite e branco.",
    price: 59.90, oldPrice: 129.99,
    img: CACAU_IMG + "dw83763c13/medium/1003327_1.png",
    category: "colher", featured: false, brand: "Cacau Show", weight: "300g"
  },
  {
    id: 20, slug: "ovo-recheado-lacreme-ao-leite-400g",
    name: "Ovo Recheado laCreme ao Leite 400g",
    desc: "Ovo de chocolate ao leite recheado com creme laCreme. O mais vendido da Cacau Show.",
    price: 59.90, oldPrice: 139.99,
    img: CACAU_IMG + "dwee805f2c/medium/1003275_1.png",
    category: "lacreme", featured: true, brand: "laCreme", weight: "400g"
  },
  {
    id: 21, slug: "bolo-pascoa-mezzo-450g",
    name: "Bolo de Pascoa Mezzo ao Leite e Branco 450g",
    desc: "Bolo de Pascoa com camadas de chocolate ao leite e branco. Feito pelo Chef.",
    price: 32.90, oldPrice: 69.99,
    img: CACAU_IMG + "dw52938d42/medium/1003609_1.png",
    category: "bolos", featured: false, brand: "Cacau Show", weight: "450g"
  },

  // ===== AREA KIDS =====
  {
    id: 100, slug: "ovo-pelucia-ursinhos-carinhosos-170g",
    name: "Ovo Pelucia Animadinha com LED Ursinhos Carinhosos 170g",
    desc: "Ovo de chocolate ao leite com pelucia animadinha e LED dos Ursinhos Carinhosos.",
    price: 59.90, oldPrice: 139.99,
    img: CACAU_IMG + "dwf1ad9c04/medium/1003908_1.png",
    category: "kids", featured: false, brand: "Ursinhos Carinhosos", weight: "170g"
  },
  {
    id: 101, slug: "ovo-pelucia-snoopy-astronauta-170g",
    name: "Ovo Pelucia Snoopy Astronauta 170g",
    desc: "Ovo de chocolate ao leite com pelucia do Snoopy Astronauta. Diversao garantida!",
    price: 54.90, oldPrice: 129.99,
    img: CACAU_IMG + "dw6d946df2/medium/1003938_1.png",
    category: "kids", featured: false, brand: "Snoopy", weight: "170g"
  },
  {
    id: 102, slug: "ovo-pelucia-zangadinho-ursinhos-170g",
    name: "Ovo Pelucia Zangadinho com LED Ursinhos Carinhosos 170g",
    desc: "Ovo de chocolate ao leite com pelucia Zangadinho e LED. Encante a criancada!",
    price: 59.90, oldPrice: 139.99,
    img: CACAU_IMG + "dwfba6a2ac/medium/1003909_1.png",
    category: "kids", featured: false, brand: "Ursinhos Carinhosos", weight: "170g"
  },
  {
    id: 103, slug: "ovo-estojo-scooby-doo-170g",
    name: "Ovo de Pascoa Estojo Scooby-Doo 170g",
    desc: "Ovo de chocolate ao leite com estojo exclusivo do Scooby-Doo!",
    price: 49.90, oldPrice: 119.99,
    img: CACAU_IMG + "dwd3460048/medium/1003934_1.png",
    category: "kids", featured: false, brand: "Scooby-Doo", weight: "170g"
  },
  {
    id: 104, slug: "ovo-pelucia-bob-esponja-170g",
    name: "Ovo Pelucia Bob Esponja 170g",
    desc: "Ovo de chocolate ao leite com pelucia do Bob Esponja. O favorito da criancada!",
    price: 54.90, oldPrice: 129.99,
    img: CACAU_IMG + "dw73b13cd0/medium/1003960_1.png",
    category: "kids", featured: false, brand: "Bob Esponja", weight: "170g"
  },
  {
    id: 105, slug: "ovo-chocomonstros-claudete-170g",
    name: "Ovo Chocomonstros Bolha de Sabao Claudete 170g",
    desc: "Ovo de chocolate ao leite com bolha de sabao da Claudete Chocomonstros.",
    price: 64.90, oldPrice: 149.99,
    img: CACAU_IMG + "dwfa76fe62/medium/1003932_1.png",
    category: "kids", featured: false, brand: "Chocomonstros", weight: "170g"
  },
  {
    id: 106, slug: "ovo-chocomonstros-ludovico-170g",
    name: "Ovo Chocomonstros Bolha de Sabao Ludovico 170g",
    desc: "Ovo de chocolate ao leite com bolha de sabao do Ludovico Chocomonstros.",
    price: 64.90, oldPrice: 149.99,
    img: CACAU_IMG + "dw995de4d6/medium/1003931_1.png",
    category: "kids", featured: false, brand: "Chocomonstros", weight: "170g"
  },
  {
    id: 107, slug: "ovo-patrulha-canina-skye-170g",
    name: "Ovo Patrulha Canina Garrafa Skye 170g",
    desc: "Ovo de chocolate ao leite com garrafa da Skye, Patrulha Canina.",
    price: 69.90, oldPrice: 159.99,
    img: CACAU_IMG + "dw4b120879/medium/1003989_1.png",
    category: "kids", featured: false, brand: "Patrulha Canina", weight: "170g"
  },
  {
    id: 108, slug: "ovo-bola-nba-chocoesportes-170g",
    name: "Ovo Bola NBA Chocoesportes 170g",
    desc: "Ovo de chocolate ao leite com bola da NBA. Para os pequenos esportistas!",
    price: 59.90, oldPrice: 139.99,
    img: CACAU_IMG + "dwbda50da2/medium/1003901_1.png",
    category: "kids", featured: false, brand: "Chocoesportes", weight: "170g"
  },
  {
    id: 109, slug: "ovo-pelucia-patrick-bob-esponja-170g",
    name: "Ovo Pelucia Patrick Bob Esponja 170g",
    desc: "Ovo de chocolate ao leite com pelucia do Patrick, amigo do Bob Esponja.",
    price: 54.90, oldPrice: 129.99,
    img: CACAU_IMG + "dwd42657cb/medium/1003958_1.png",
    category: "kids", featured: false, brand: "Bob Esponja", weight: "170g"
  },
  {
    id: 110, slug: "ovo-superpoderosas-lindinha-170g",
    name: "Ovo Meninas Superpoderosas Bolsa Lindinha 170g",
    desc: "Ovo de chocolate ao leite com bolsa da Lindinha, Meninas Superpoderosas.",
    price: 54.90, oldPrice: 129.99,
    img: CACAU_IMG + "dw17faf1a7/medium/1003936_1.png",
    category: "kids", featured: false, brand: "Superpoderosas", weight: "170g"
  },
  {
    id: 111, slug: "ovo-pelucia-bellas-170g",
    name: "Ovo Pelucia Bella's 170g",
    desc: "Ovo de chocolate ao leite com pelucia fofa da linha Bella's.",
    price: 62.90, oldPrice: 144.99,
    img: CACAU_IMG + "dw20f16a1e/medium/1003903_1.png",
    category: "kids", featured: false, brand: "Bella's", weight: "170g"
  },
  {
    id: 112, slug: "ovo-pelucia-dylan-170g",
    name: "Ovo Pelucia de Ombro Dylan com Ima 170g",
    desc: "Ovo de chocolate ao leite com pelucia de ombro Dylan e ima. Dinossauros!",
    price: 47.90, oldPrice: 109.99,
    img: CACAU_IMG + "dw5a5289aa/medium/1003965_1.png",
    category: "kids", featured: false, brand: "Dinossauros", weight: "170g"
  },
  {
    id: 113, slug: "ovo-superpoderosas-docinho-170g",
    name: "Ovo Meninas Superpoderosas Bolsa Docinho 170g",
    desc: "Ovo de chocolate ao leite com bolsa da Docinho, Meninas Superpoderosas.",
    price: 54.90, oldPrice: 129.99,
    img: CACAU_IMG + "dw16de05ea/medium/1003935_1.png",
    category: "kids", featured: false, brand: "Superpoderosas", weight: "170g"
  },
  {
    id: 114, slug: "ovo-almofada-turmatube-170g",
    name: "Ovo Almofada TurmaTube 170g",
    desc: "Ovo de chocolate ao leite com almofada exclusiva da TurmaTube.",
    price: 47.90, oldPrice: 109.99,
    img: CACAU_IMG + "dw78eee94d/medium/1003912_1.png",
    category: "kids", featured: false, brand: "TurmaTube", weight: "170g"
  },
  {
    id: 115, slug: "ovo-mochila-dino-170g",
    name: "Ovo Mochila Dino 170g",
    desc: "Ovo de chocolate ao leite com mochila de dinossauro. Aventura garantida!",
    price: 62.90, oldPrice: 144.99,
    img: CACAU_IMG + "dw3793d61c/medium/1003904_1.png",
    category: "kids", featured: false, brand: "Dinossauros", weight: "170g"
  },
  {
    id: 116, slug: "ovo-bytes-fone-verde-200g",
    name: "Ovo Bytes Fone Verde 200g",
    desc: "Ovo de chocolate ao leite com fone de ouvido verde da linha Bytes.",
    price: 79.90, oldPrice: 189.99,
    img: CACAU_IMG + "dwf776db33/medium/1003961_1.png",
    category: "kids", featured: false, brand: "Bytes", weight: "200g"
  },
  {
    id: 117, slug: "ovo-patrulha-canina-chase-170g",
    name: "Ovo Patrulha Canina Garrafa Chase 170g",
    desc: "Ovo de chocolate ao leite com garrafa do Chase, Patrulha Canina.",
    price: 69.90, oldPrice: 159.99,
    img: CACAU_IMG + "dw69156e12/medium/1003988_1.png",
    category: "kids", featured: false, brand: "Patrulha Canina", weight: "170g"
  },
  {
    id: 118, slug: "ovo-chaveiro-luffy-one-piece-170g",
    name: "Ovo Chaveiro Luffy One Piece 170g",
    desc: "Ovo de chocolate ao leite com chaveiro do Luffy, One Piece.",
    price: 34.90, oldPrice: 79.99,
    img: CACAU_IMG + "dw50c7cdae/medium/1003999_1.png",
    category: "kids", featured: false, brand: "One Piece", weight: "170g"
  },
  {
    id: 119, slug: "ovo-bola-cbf-chocoesportes-170g",
    name: "Ovo Bola CBF Chocoesportes 170g",
    desc: "Ovo de chocolate ao leite com bola da Selecao Brasileira CBF.",
    price: 59.90, oldPrice: 139.99,
    img: CACAU_IMG + "dw05216c16/medium/1003902_1.png",
    category: "kids", featured: false, brand: "Chocoesportes", weight: "170g"
  },
  {
    id: 120, slug: "ovo-superpoderosas-florzinha-170g",
    name: "Ovo Meninas Superpoderosas Bolsa Florzinha 170g",
    desc: "Ovo de chocolate ao leite com bolsa da Florzinha, Meninas Superpoderosas.",
    price: 54.90, oldPrice: 129.99,
    img: CACAU_IMG + "dwf74a39b0/medium/1003943_1.png",
    category: "kids", featured: false, brand: "Superpoderosas", weight: "170g"
  }
];

function getProductById(id) {
  return PRODUCTS.find(function(p) { return p.id === parseInt(id); });
}

function brl(v) {
  return v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getDiscountPercent(price, oldPrice) {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}
