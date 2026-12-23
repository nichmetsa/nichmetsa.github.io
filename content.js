/* ============================================================
   EDIT THIS FILE to make the site yours.
   - SITE: your name, bio, photo and social links (shown in the footer)
   - POSTS: one object per entry (optional "subcategory" adds a second filter row). Newest first is nicer, but they're
     sorted by date automatically.
   Categories are created automatically from the "category" field.
   ============================================================ */

window.SITE = {
  title: "",
  eyebrow: "chegaí",
  tagline: "Decidi criar um site onde ue possa\
   expressar meus interesses de maneira mais livre, onde outras pessoas possam explorar tópicos ecléticos, sem rastreamento, sem feed e sem propagandas",
  statuses: [
    "status: resolvendo algum pepino no meu carro",
    "status: reassistindo Seinfeld",
    "status: me jogando pro meio do mato sem destino",
    "status: largado na lama",
    "status: diboa na lagoa",
    "status: dando um mergulho",
    "status: suave na nave"
  ],
  name: "Nichmetsa",
  badges: ["Melhor apreciado quando bater uma curiosidade de explorar tópicos ecléticos."],
  photo: "assets/me.jpg",          // put your picture at assets/me.jpg
  bio: "Engenheiro mecânico formado na PUC-Rio, trabalha no ecossistema da saúde,\
   nas horas vagas gosta de explorar sua curiosidade e mostrar pras demais pessoas seus achados.",
  links: [
    { label: "LinkedIn",  url: "https://www.linkedin.com/in/nicholasmetsavaht/" },
    { label: "Instagram", url: "https://www.instagram.com/nichmetsa" },
    { label: "Letterboxd", url: "https://letterboxd.com/astemchin" }
    // add more: { label: "GitHub", url: "https://github.com/you" }
  ]
};

window.POSTS = [
 /* {
    slug: "seinfeld-episodes-i-rewatch",
    title: "Seinfeld: the episodes I rewatch",
    category: "TV",
    subcategory: "Sitcoms",
    date: "2026-11-10",
    emoji: "TV",
    image: "",                       // optional: "assets/ramen.jpg"
    summary: "A not-quite-ranked list of the episodes I could quote in my sleep.",
    body: `
      <p>Tell the story here. What do you order? Who do you bring? What makes it yours?</p>
      <h2>What to order</h2>
      <p>Be specific; specifics are what make a recommendation useful.</p>
    `,
    links: [{ label: "Google Maps", url: "https://maps.google.com" }]
  },
  {
    slug: "road-trip-playlist",
    title: "Road trip playlist: vaporwave & Nirvana",
    category: "Music",
    subcategory: "Playlists",
    date: "2026-10-28",
    emoji: "MP3",
    image: "",
    summary: "Where to sleep, eat and wander if you only have 48 hours.",
    body: `
      <h2>Day 1</h2>
      <p>Morning, afternoon, evening.</p>
      <h2>Day 2</h2>
      <p>The slower, more local day.</p>
    `,
    links: []
  },
  {
    slug: "my-67-beetle",
    title: "My '67 Beetle project",
    category: "Cars",
    subcategory: "Vintage",
    date: "2026-10-15",
    emoji: "car",
    image: "",
    summary: "What I built, why I built it, and what I'd do differently.",
    body: `<p>Describe the project, add photos, and link to the code or a demo below.</p>`,
    links: [{ label: "Source code", url: "https://github.com" }]
  },
  {
    slug: "movies-that-stuck-with-me",
    title: "Movies that stuck with me (Matrix, The Nice Guys…)",
    category: "Movies",
    subcategory: "Favorites",
    date: "2026-10-01",
    emoji: "film",
    image: "",
    summary: "Not a best-of list, just the ones I keep thinking about.",
    body: `<p>Pair this with your Letterboxd profile for the full list.</p>`,
    links: []
  },
    {
    slug: "book-por-que-crianca-cozinha-na-polenta",
    title: "Por que a criança cozinha na polenta, de Aglaja Veteranyi",
    category: "Leitura",
    subcategory: "Vintage",
    date: "2026-11-18",
    emoji: "",
    image: "",
    summary: "",
    body: `<p></p>`,
    links: []
  },*/
  {
    slug: "link-de-tudo-que-pode-imaginar",
    title: "Links que você precisa deixar salvo",
    category: "Links",
    subcategory: "Ferramentas",
    date: "2026-11-18",
    emoji: "=>",
    image: "assets/chega.gif",
    summary: "Chega de liberar teus dados para a internet",
    body: `
<h2>Seus dados são valiosos</h2>

<p>
  Tem uma hora em que a internet vira balcão de cartorio. Voce quer ver uma
  receita, baixar um PDF, conferir o preco de um item, e antes disso
  tem um formulario pedindo email, nome completo e, por garantia, o CPF. Voce
  entrega. Todo mundo entrega. Multiplique isso por quinze anos de internet e o
  seu email esta hoje em algumas centenas de bancos de dados que voce nao
  lembra, mantidos por gente que nao lembra de voce, ate o dia em que um deles
  vaza e a sua caixa de entrada vira um corredor polonês de spam e golpes.
</p>

<p>
  A graca é que nao é preciso virar paranoico nem sair do ar. Da pra resolver
  quase tudo com uns tres sites na gaveta e o habito de so entregar dado quando
  o dado e realmente da conta de alguem.
</p>

<ul>
  <li>
    <a href="https://temp-mail.org/pt/">temp-mail.org</a>: email descartavel.
    Para aquele cadastro que existe so para liberar um botao e nunca mais sera
    aberto. O codigo de confirmacao chega ali, voce usa, fecha a aba e a
    newsletter morre sozinha.
  </li>
  <li>
    <a href="https://haveibeenpwned.com/">haveibeenpwned.com</a>: digita o seu
    email e ele mostra em quais vazamentos ele ja apareceu. Serve menos para se
    assustar e mais para descobrir onde vale trocar a senha primeiro.
  </li>
  <li>
    <a href="https://www.4devs.com.br/">4devs.com.br</a>: gerador de dados
    ficticios (CPF, CNPJ, endereco) com formato valido. Nasceu para testar
    formulario proprio e e para isso que serve bem. Em servico de verdade,
    contrato, banco, compra, dado falso nao protege ninguem, so cria dor de
    cabeca sua.
  </li>
  <li>
    <a href="https://fmhy.net/">fmhy.net</a>: a lista das listas. Tem uma secao
    inteira de privacidade e seguranca com gerenciador de senha, bloqueador e
    alternativa para quase todo servico que hoje cobra seus dados como pedagio.
  </li>
</ul>

<p>
  Nenhum desses sites te deixa invisivel, e nem e a ideia. A ideia e parar de
  pagar com email e CPF uma coisa que, no fundo, custava um clique.
</p>
    `
  },
  {
    slug: "queimadas",
    title: "Onde encontrar dados reais sobre queimadas",
    category: "Links",
    subcategory: "Pesquisa",
    date: "2026-11-18",
    emoji: "/\\",
    image: "assets/queimadas.jpg",
    summary: "Onde pesquisar com confiança sobre queimadas no Brasil",
    body: `<p>Me lembro que em 2018 tive uma discussão\
     com alguns parentes sobre desmatamaneto e o que de fato era verdade\
      sobre o que estava acontecendo em diveross biomas brasileiros, em meio\
       a essa pesquisa encontrei o banco nacional do INPE que permite\
        consultas públicas sobre esse tema, tanto com gráficos quanto com acesso direto ao banco de dados deles.</p>`,
    links: [{ label: "Site do INPE", url: "https://data.inpe.br/queimadas/portal/" }]
  },
  {
    slug: "winamp",
    title: "Site de skins de players winamp",
    category: "Links",
    subcategory: "Arte",
    date: "2026-11-20",
    emoji: "",
    image: "assets/winamp.png",
    summary: "Repertório de skins nostálgicas",
    body: `<p>Se você é uma criança dos anos 90/2000 provavelmente se lembra do windows media player, nessa mesma época\
    o pessoal buscava personalizar seus players criando suas próproias artes e disponibilizando-as na internet. Esse site faz\
    justamente isso, varias pessoas fazem upload das suas artes aqui e disponibilizam para download, quem dera o Spotify\
    tivesse essa funcionalidade... enfim, é uma viagem nostálgica entrar nesse site, pra ver tudo de bom e ruim da estética daquela época.</p>`,
    links: [{ label: "WebAmpSkins", url: "https://skins.webamp.org/" }]
  },
  {
    slug: "lavemeu",
    title: "Lá vem eu",
    category: "Videos",
    subcategory: "Arte",
    date: "2018-08-20",
    emoji: "]/]",
    image: "assets/lavemeu-web.jpg",
    summary: "Road trip com os primos pela costa oeste, snowboard e humor nonsense.",
    body: `<p>Meus primos e eu planejamos uma viagem de carro pela costa oeste dos estados unidos. A gente ja queria fazer várias imagens, mas no meio do caminho a gente pensou que só imagem por imagem ia ficar sem graça, snowboard tem toda uma cultura\\
    de humor bem meio nonsense que a gente sentia falta na mídia mainstream na época, então bolamos um roteiro rápido e a partir dai criamos nossa trajetória pra atingir o único objetivo de mostrar essa essência. \\
    O resultado foi esse vído, enjoy.</p>`,
    links: [{ label: "Video Completo", url: "https://vimeo.com/267680693?fl=pl&fe=sh" }]
  },
  {
    slug: "parque-lage-ressaca",
    title: "Parque Lage com a primeira ressaca braba da vida",
    category: "Cotidiano",
    subcategory: "Rio de Janeiro",
    date: "2026-11-27",
    emoji: "^^",
    image: "assets/parque-lage/cover.jpg",
    summary: "Tem que saber aproveitar essa cidade",
    body: `
      <p>Esse dia foi a primeira ressaca braba da minha vida, aquela que você fala nossa, agora tô ficando velho mesmo, que merda. No dia anterior rolou desfile da Osklen e ainda teve o after, que foi só avistar o Dudu, o barman xodó da galera que eu já marquei minha presença recorrente. Nem preciso descrever o dia seguinte...</p>

      <p>A angústia foi enorme, ainda mais com o sol rachando lá fora. Eu me forcei a sair de casa, foda-se, pulei da cama, peguei uma água de coco e parti pro Parque Lage. Na hora parecia maluquice, mas depois de contemplar aquilo tudo pensei que maluco é quem não aproveita isso, eu hein.</p>

      <p>É incrível como nessa cidade a gente não dá valor a um monte de coisa estando de fácil alcance, até que um dia não está mais lá. Essa era a minha ansiedade falando.</p>

      <div class="shots stack">
        <a href="assets/parque-lage/web-01.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-01.jpg" loading="lazy" alt="Trilha de terra entre as árvores do Parque Lage"></a>
        <a href="assets/parque-lage/web-02.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-02.jpg" loading="lazy" alt="Escadaria de pedra subindo na direção do casarão"></a>
        <a href="assets/parque-lage/web-03.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-03.jpg" loading="lazy" alt="Caminho de terra no meio dos troncos altos"></a>
        <a href="assets/parque-lage/web-04.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-04.jpg" loading="lazy" alt="Vegetação fechada e folhagem rasteira sob a mata"></a>
        <a href="assets/parque-lage/web-05.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-05.jpg" loading="lazy" alt="Paredão de pedra aparecendo entre as copas das árvores"></a>
        <a href="assets/parque-lage/web-06.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-06.jpg" loading="lazy" alt="Mata do parque com o sol do meio-dia entrando entre as folhas"></a>
        <a href="assets/parque-lage/web-07.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-07.jpg" loading="lazy" alt="Ruína de pedra tomada por trepadeiras"></a>
        <a href="assets/parque-lage/web-08.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-08.jpg" loading="lazy" alt="Eu tomando a água de coco no meio do parque"></a>
        <a href="assets/parque-lage/web-09.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-09.jpg" loading="lazy" alt="Muro e escada de pedra tomados pelo verde"></a>
        <a href="assets/parque-lage/web-10.jpg" target="_blank" rel="noopener"><img src="assets/parque-lage/web-10.jpg" loading="lazy" alt="O casarão do Parque Lage com o Corcovado atrás"></a>
      </div>
      <p class="shots-note">10 fotos · Parque Lage, Jardim Botânico · 15 de abril de 2026 · clique pra abrir grande</p>
    `
  },
  {
    slug: "itamambuca-marola",
    title: "Contra a corrente",
    category: "Viagens",
    subcategory: "Surf",
    date: "2026-11-27",
    emoji: "~~",
    image: "assets/itamambuca/web-04.jpg",
    summary: "Acordei às 6, dirigi de Paraty pra Itamambuca, quase desisti do mar, e deu tudo certo mesmo assim.",
    body: `
      <p>Eu tava num festival de música em Paraty, com a galera hardcore inimiga do fim, e adivinha o que fiz? Fui surfar cedo, óbvio. Geral tava na pilha de virar a noite, usar droga e os caralho. Eu, por outro lado, vi a previsão e falei tmj galera, nos vemos no churrasco amanhã, além de eu já estar cansado de todos os shows que rolaram.</p>

      <p>Dito isso, combinei com umas amigas que estavam em outra casa pra me encontrar lá em Itammabuca, uns 30 min de Paraty, eu ia mandar mensagem pra avisar em qual pico que tava bom. Acordei bem cedo, 6 da manhã, taquei tudo dentro do carro, comi duas bananas lá ele e parti. No meio do caminho, depois que o pico de adrenalina e aventura passaram, veio a maldita, a FOMO. Pô, e se o som tivesse muito bom lá no festival, ah, e se não tiver onda? Tive que fazer uma sessão de meditação enquanto dirigia. Vai dar tudo certo, olha essa estrada maravilhosa, não tem como dar errado.</p>

      <p>Cheguei num canto, dei uma checada nas ondas e achei o spot pro surf, quando fui avisar pras meninas onde eu tava adivinha: sem sinal, droga, bom mas é isso. Voltei pro mar 10 minutos depois com a prancha e olha só, lotou de gente nesse meio tempo. Merda. A minha prancha não tava dando conta, muito marola, e as ondas boas tinham 50 pessoas querendo pegar no outside. Saí do mar frustrado, totalmente insatisfeito, e a maldita da FOMO voltou, até deitei na areia e fiquei encarando o céu, pensei em até voltar pra casa e dormir.</p>

      <p>Mas olhei pro lado, pro outro, e vi uma escolinha de surf. Quer saber, foda-se, vou alugar um pranchão de espuma colossal e pegar minhas marolas, pisou na merda abre os dedos né. Assim que entro na escolinha tavam as duas ali, a Cris e a Juju, obrigado destino, você é maravilhoso. A Cris ficou com a minha prancha e as duas ficaram lá no outside fazendo escolinha. Eu, por outro lado, com meu olhar maroleiro avaliei melhor o inside e viq ue tava bem mais divertido</p>
      <p>A Matematica é simples: la no outiside tinha uma onda a cada 10 minutos pra disputar na remada com um bando de fominha sendo que a prórpia onda engordava e morria no meio, ou ficar no inside com onda a cada minuto só pra mim que com 3 remadas entrava e só saia na areia, não é muito dificl escolher.</p>
      
      <p>Saindo da água veio um coroa com uma câmera e ele me fala caraca, brother, tu nem pegava as maiores ondas, mas com certeza era o que tava mais em sintonia no mar. Eu nem registrei direito o que ele falou na real de primeira porque eu tava tão exausto que só queria um açaí pra dar energia pra dirigir de volta. Curti muito as fotos, o foda é que com quase 30 anos na cara eu ainda não aprendi a amarrar o cadarço da bermuda.</p>

      <div class="shots stack">
        <a href="assets/itamambuca/web-01.jpg" target="_blank" rel="noopener"><img src="assets/itamambuca/web-01.jpg" loading="lazy" alt="De pé no pranchão, pegando a marola do inside"></a>
        <a href="assets/itamambuca/web-02.jpg" target="_blank" rel="noopener"><img src="assets/itamambuca/web-02.jpg" loading="lazy" alt="Em cima da espuma, com a galera esperando no outside"></a>
        <a href="assets/itamambuca/web-03.jpg" target="_blank" rel="noopener"><img src="assets/itamambuca/web-03.jpg" loading="lazy" alt="Dando um giro com a água espirrando em volta"></a>
      </div>
      <p class="shots-note">4 fotos · Praia de Itamambuca, Ubatuba · 19 de abril de 2026 · fotos do coroa da câmera</p>

      <p class="kicker"></p>
    `
  },
  {
    slug: "nunca-quis-ter-um-fusca",
    title: "Não escolhi ter um fusca",
    category: "Carros",
    subcategory: "Fusca",
    date: "2026-12-20",
    emoji: "o=o",
    image: "assets/fusca/cover.jpg",
    summary: "Minha mãe queria um fusquinha azul bebê. A chave acabou na minha mão.",
    body: `
      <p>Eu nunca quis ter um Fusca. Quando era menor eu queria Lamborghini, Ferrari, Porsche, Pagani, qualquer coisa que tivesse no Need for Speed Carbon. Potência, desempenho, estilo. Aí minha mãe solta: "meu sonho é ter um fusquinha azul bebê, do ano que eu nasci". Minha mãe. Dentro de um Fusca. Ela já tinha tido Uno Mille, Passat, Scénic, Meriva; eu achava que ela merecia uma Mercedona CLK pra botar as compras no porta-malas. Mas enfim. Ela e suas escolhas.</p>

      <p>Em 2007 a gente soube que o Gringo tinha perdido tudo. Professor de tênis, dava aula pra todos nós, tinha uma clínica em Itaipava perto de casa. Naquele ano teve uma daquelas chuvas da serra. Ele tinha acabado de levantar a casa no Vale das Videiras, com quadra pra dar aula ali mesmo. O barro levou tudo, e quase levou ele junto com a mulher e a filha. Sobrou o Fusca, na garagem do apartamento antigo.</p>

      <p>Meu pai comprou o carro por um valor que não fazia sentido nenhum.</p>

      <p>Numa dessas viagens de tênis (sim, a gente era viciado nesse esporte) meu pai me chamou pra dar uma volta e pegou um caminho diferente, pra uma parte da cidade meio mandada. Chegando lá, um Fusca azul. Era o do Gringo: era bege com interior preto, agora era azul com interior branco. Purista de hoje em dia ia querer esganar meu pai. Eu estava com o entusiasmo de um aborrescente doido pra voltar pra casa, jogar videogame e assistir The Mentalist.</p>

      <div class="shots stack">
        <a href="assets/fusca/web-01.jpg" target="_blank" rel="noopener"><img src="assets/fusca/web-01.jpg" loading="lazy" alt="Eu criança dentro do carro com meu pai, a estrada passando pela janela"></a>
      </div>
      <p class="shots-note">2008 · uma dessas voltas com meu pai · clique pra abrir grande</p>

      <p>Meu pai estava empolgado. Comprou acessório, motor, bancos, ar-condicionado. Refez o carro do zero. Me contou que ia dar de presente de aniversário pra minha mãe, mas que antes a gente ia se vestir de hippie e rodar Petrópolis com ele. Fizemos isso. Não tiramos foto. Fiquei de bico calado.</p>

      <div class="shots strip">
        <a href="assets/fusca/web-02.jpg" target="_blank" rel="noopener"><img src="assets/fusca/web-02.jpg" loading="lazy" alt="O Fusca ainda bege, desmontado na oficina, com a tampa dianteira aberta"></a>
        <a href="assets/fusca/web-03.jpg" target="_blank" rel="noopener"><img src="assets/fusca/web-03.jpg" loading="lazy" alt="A plataforma já pintada de preto, no chão da oficina"></a>
        <a href="assets/fusca/web-04.jpg" target="_blank" rel="noopener"><img src="assets/fusca/web-04.jpg" loading="lazy" alt="Meu pai ao lado da carcaça recém-pintada de azul, ainda sem portas"></a>
        <a href="assets/fusca/web-05.jpg" target="_blank" rel="noopener"><img src="assets/fusca/web-05.jpg" loading="lazy" alt="Peças novas embaladas e os cabeçotes do motor em cima da bancada"></a>
        <a href="assets/fusca/web-06.jpg" target="_blank" rel="noopener"><img src="assets/fusca/web-06.jpg" loading="lazy" alt="Os bancos em pleno estofamento, com a espuma à mostra"></a>
        <a href="assets/fusca/web-07.jpg" target="_blank" rel="noopener"><img src="assets/fusca/web-07.jpg" loading="lazy" alt="O estofado branco novo, ainda embrulhado no plástico"></a>
        <a href="assets/fusca/web-08.jpg" target="_blank" rel="noopener"><img src="assets/fusca/web-08.jpg" loading="lazy" alt="O interior pronto: painel, volante branco e o assoalho preto"></a>
        <a href="assets/fusca/web-09.jpg" target="_blank" rel="noopener"><img src="assets/fusca/web-09.jpg" loading="lazy" alt="O Fusca pronto, de frente, na saída da oficina"></a>
      </div>
      <p class="shots-note">8 fotos · a reforma · arraste pro lado · clique pra abrir grande</p>

      <p>No aniversário de 40 anos dela, meu pai a levou pro Porcão de Ipanema*. Depois do jantar, pediu o carro ao valet. Aparece um Fusca azul.</p>

      <p>"Ué, esse não é o teu carro. Devem ter confundido."</p>

      <p>Meu pai não disse nada. Pegou a mão dela, botou a chave na palma e olhou no olho dela.</p>

      <p>"Verdade. Esse carro é seu."</p>

      <div class="shots stack">
        <a href="assets/fusca/web-10.jpg" target="_blank" rel="noopener"><img src="assets/fusca/web-10.jpg" loading="lazy" alt="O Fusca parado na rua de noite, com os faróis acesos"></a>
        <a href="assets/fusca/web-11.jpg" target="_blank" rel="noopener"><img src="assets/fusca/web-11.jpg" loading="lazy" alt="Meu pai e minha mãe no banco da frente do Fusca, de noite"></a>
        <a href="assets/fusca/web-12.jpg" target="_blank" rel="noopener"><img src="assets/fusca/web-12.jpg" loading="lazy" alt="Minha mãe de vestido, encostada na porta do Fusca na garagem"></a>
      </div>
      <p class="shots-note">3 fotos · clique pra abrir grande</p>

      <p>Minha mãe dirigiu esse carro duas vezes na vida. Uma foi naquela noite. A outra foi de madrugada, cheia de remédio pra enxaqueca, pra me buscar com mais dois amigos depois da gente ser pego na lei seca - sorry, mãe, te amo. Quem usava mesmo era meu pai, que ia com ele pro hospital tirar onda, ou pro clube. Fusca é um carro ruim. Eu dirijo um todo dia e sei bem como é.</p>

      <div class="shots stack">
        <video src="assets/fusca/vid-01.mp4" poster="assets/fusca/vid-01-poster.jpg" controls preload="none" playsinline title="Minha mãe dirigindo o Fusca, de noite"></video>
        <video src="assets/fusca/vid-02.mp4" poster="assets/fusca/vid-02-poster.jpg" controls preload="none" playsinline title="Chegando na garagem do prédio"></video>
      </div>
      <p class="shots-note">2 vídeos · chegada na garagem</p>

      <p>Quando tirei carteira, depois de alguns dias treinando com ele em estacionamento, a chave veio pra minha mão. Enferrujado, com problema elétrico, mecânico e estético. "Toma aí, engenheiro mecânico, um projeto que você vai usufruir até se formar." Aceitei com um sorriso de orelha a orelha.</p>

      <div class="shots stack">
        <a href="assets/fusca/web-13.jpg" target="_blank" rel="noopener"><img src="assets/fusca/web-13.jpg" loading="lazy" alt="Eu adolescente, de pé ao lado do Fusca azul numa garagem"></a>
      </div>
      <p class="shots-note">uns anos antes da carteira</p>

      <p>Sofri com esse carro. O banco, o barulho, o calor, a chuva que entra pela lateral da porta, o estofado branco que não perdoa nada. Perdi um motor por negligência minha. Mecânico que sumiu, mecânico que cobrou o dobro e entregou a metade. Quase virei churrasco no meio da Linha Vermelha por pane elétrica. Viajei pra lugar muito duvidoso atrás de peça. Passei vergonha em date empurrando o carro pra algum canto. Não me arrependo de nada.</p>

      <p>Aprendi a ser mais esperto com malandro, a não aceitar enrolação, a negociar, a consertar as coisas com a minha própria mão, a me orientar pela cidade sem ajuda e a parar em qualquer lugar pra pedir ajuda e ficar na resenha. Conheci gente de todas as classes, com muita história pra contar, gente que eu nunca ia cruzar num carro que não quebra. No fim, uma lição de humildade.</p>

      <p>E ainda vêm os chatos: "ah, não, você tem que cuidar muito dele! senão vai desvalorizar, não pega chuva, não pega sol, não anda muito, não anda pouco, e não sei o quê". Mermão, de um jeito ou de outro esse carro, assim como eu, vai deixar de existir. Prefiro que ele apodreça na minha mão, me levando do ponto A ao ponto B com estilo e com história pra contar, do que numa garagem hermeticamente fechada.</p>

      <p class="nota">* Pra quem não conhece: essa era A churrascaria da minha família. Todo fim de semana a gente estava lá, na mesa dos fundos à esquerda, perto do parque das crianças, infernizando a vida da tiazinha que tinha que garantir que ninguém saísse dali de pescoço quebrado. Ou era ali, ou era pegando balinha de vários sabores na recepção, ou era na sala de computador jogando pinball. Vou ter que fazer um post só sobre esse lugar.</p>
    `
  },
];

/* ---------- compre_minhas_tralhas.exe ----------
   A lojinha flutuante do canto superior esquerdo. Vive fora da home,
   igual o som.exe: dá pra arrastar, encolher no "_" e fechar no "x"
   (volta pelo botão "$ tralhas" lá na barra de tarefas).
   Clicar numa tralha abre o WhatsApp com a mensagem já escrita.

   whatsapp : só números, com código do país e DDD. Ex: "5521999998888".
              Enquanto estiver vazio os botões ficam desligados.
   items    : uma entrada por tralha.
     name   - nome da tralha
     price  - "R$ 250", "troco por", "a combinar"...
     note   - uma linha sobre estado / história da peça
     image  - opcional: "assets/store/minha-tralha.jpg" (quadrada fica melhor)
     emoji  - opcional: usado quando não tem imagem
   Lista vazia = a janela não aparece.                                   */
window.STORE = {
  whatsapp: "",
  label: "compre minhas tralhas",
  file: "compre_minhas_tralhas.exe",
  gif:  "assets/store/dollar.gif",   // enfeite da esquerda
  face: "assets/store/grana.jpg",    // enfeite da direita
  blurb: "Toda tralha aqui já foi minha de verdade e tem história pra contar. Clica que cai direto no meu zap e eu te mando mais foto e detalhe.",
  fine: "Preço, frete e entrega a gente combina no zap. Sem carrinho, sem cadastro.",

  /* EXEMPLOS: troca pelas tuas tralhas (ou apaga e põe as de verdade) */
  items: [
    { name: "Carburador Solex duplo", price: "R$ 400", note: "Saiu do fusca quando voltei pro 3E de Gol. Revisado, só precisa de regulagem.", emoji: "@@" },
    { name: "Prancha de surf 6'2\"", price: "R$ 800", note: "Boa de marola, aquela que não deu conta de Itamambuca. Dois reparos feitos.", emoji: "~~" },
    { name: "Monitor CRT 17\"", price: "R$ 150", note: "Pra jogar coisa antiga do jeito certo. Pesado que só, retirada no Rio.", emoji: "[]" },
    { name: "Caixa de CD e DVD", price: "a combinar", note: "Pilha dos anos 2000 que não toco há anos. Levo o lote inteiro.", emoji: "(o)" }
  ]
};

/* ---------- som.exe ----------
   TRACKS: suas faixas locais. Põe os arquivos em assets/ e lista aqui. https://vimeo.com/267680693?fl=pl&fe=ti
   Formatos que tocam em todo navegador: .mp3, .m4a (aac), .ogg.
   Deixa a lista vazia e o player abre direto no rádio.           */
window.TRACKS = [
  // { title: "Nome da faixa", artist: "Artista", src: "assets/faixa.mp3" },
];

/* Botões de gênero do rádio (tags do diretório Radio Browser).
   Troca à vontade: qualquer tag de radio-browser.info funciona.   */
window.RADIO_TAGS = ["jazz", "bossa nova", "mpb", "samba", "rock", "grunge", "lofi", "electronic", "ambient", "vaporwave", "soul", "90s"];
