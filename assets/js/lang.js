$(function () {
    $(".pt").click(function () {
        /* Change Classes */
        $(".pt").addClass("langsel");
        $(".en").removeClass("langsel");
        $(".es").removeClass("langsel");
        $(".fr").removeClass("langsel");

        /* Top Bar */
        $(".tbhour").text("Seg-Sáb: 12h - 15h | 19h - 22h");

        /* Navigation */
        $(".navbar ul:nth-child(1) li:nth-child(1) a").text("Página Inicial");
        $(".navbar ul:nth-child(1) li:nth-child(2) a").text("Sobre");
        $(".navbar ul:nth-child(1) li:nth-child(3) a").text("Menu");
        $(".navbar ul:nth-child(1) li:nth-child(4) a").text("Testemunhos");
        $(".navbar ul:nth-child(1) li:nth-child(5) a").text("Galeria");
        $(".navbar ul:nth-child(1) li:nth-child(6) a").text("Chefes");
        $(".navbar ul:nth-child(1) li:nth-child(7) a").text("Contactos");
        $(".book-a-table-btn").text("Reservar mesa");

        /* Hero */
        $(".hwelcome").text("Bem vindo a ").append("<span>Cervejaria Alicarius</span>");
        $(".htext").text("Aqui a tradição é d'ouro desde 1999");
        $(".btn-menu").text("O menu");
        $(".btn-book").text("Reservar mesa");

        /* About */
        $(".about-text").text("Sobre");
        $(".about-desc").text("Tudo sobre nós");
        $(".about1").text("Bem-vindo ao Alicarius, um restaurante encantador que combina o melhor da culinária e da cultura em um ambiente acolhedor. Localizado no coração da cidade, o Alicarius é um verdadeiro paraíso gastronômico que certamente deixará você com água na boca.");
        $(".about2").text("Especializado em um prato tradicional português conhecido como Francesinhas, o Alicarius eleva essaiguaria a um novo patamar de sabor e sofisticação. As Francesinhas do Alicarius são preparadas com maestria, combinando ingredientes frescos e cuidadosamente selecionados, desde o suculento bife de carne até o molho especial e picante, resultando em uma experiência culinária verdadeiramente única.");
        $(".about3").text("Além das Francesinhas, o Alicarius oferece uma variedade de opções deliciosas para todos os gostos. Se você está procurando algo mais leve, experimente os nossos apetitosos Snacks, como os crocantes petiscos de batata ou os deliciosos pasteizinhos recheados. Para os amantes de cerveja, temos uma seleção cuidadosa de Cervejas Artesanais, trazendo o melhor do mundo das cervejas diretamente para o seu copo.");
        $(".about4").text("No Alicarius, acreditamos que a tradição é preciosa e merece ser valorizada. Por isso, a nossa frase de destaque é \"Aqui a Tradição é D'ouro\". Trabalhamos com paixão e dedicação para preservar as raízes da culinária e proporcionar aos nossos clientes uma experiência autêntica e inesquecível.");
        $(".about5").text("Portanto, se você está em busca de uma combinação perfeita de sabor, tradição e hospitalidade, não procure mais. Venha ao Alicarius e deixe-se levar por uma viagem gastronômica única, onde cada mordida é uma celebração dos melhores sabores que a culinária portuguesa tem a oferecer.");

        /* Menu */
        $(".menu-text").text("Menu");
        $(".menu-desc").text("O nosso delicioso menu");
        $(".menu-filt-all").text("Tudo");
        $(".menu-filt-menus").text("Menus");
        $(".menu-filt-franc").text("Francesinhas");
        $(".menu-filt-snack").text("Snacks");
        $(".menu-ing-junior").text("Salsicha, ou Frango, ou Hambúrguer, Batata Frita, Ovo");
        $(".menu-ing-senior").text("Bife de Vaca, ou Frango, ou Porco, ou Hambúrguer, Batata Frita, Ovo");
        $(".menu-ing-simples").text("Bife de Vaca, Salsicha, Linguiça, Fiambre, Queijo");
        $(".menu-ing-original").text("Bife de Vaca, Salsicha Fresca, Linguiça, Bacon, Fiambre, Queijo");
        $(".menu-ing-especial").text("Bife de Vaca, Salsicha Fresca, Linguiça, Bacon, Paio, Fiambre, Queijo");
        $(".menu-ing-dupla").text("Dois Bifes de Vaca, Salsicha, Linguiça, Bacon, Fiambre, Queijo");
        $(".menu-ing-porco").text("Bife de Porco, Salsicha, Linguiça, Bacon, Fiambre, Queijo");
        $(".menu-ing-frango").text("Bife de Frango, Salsicha de Frango, Fiambre de Frango, Queijo");
        $(".menu-ing-atum").text("Atum, Queijo");
        $(".menu-ing-vegi").text("Hambúrguer Vegetariano, Queijo, Molho Vegetariano");
        $(".menu-ing-franzina").text("Bife de Vaca, Bacon, Fiambre, Queijo");
        $(".menu-ing-brasileira").text("Bife de Vaca, Salsicha brasileira, Fiambre, Queijo");
        $(".menu-ing-cachmolhado").text("Salsicha, Bacon, Fiambre, Queijo, Pão de Cachorro Quente");
        $(".menu-ing-cachmolhesp").text("Salsicha Fresca, Bacon, Fiambre, Queijo, Pão de Cachorro Quente");
        $(".menu-ing-burgerali").text("Hambúrguer, Salsicha, Linguiça, Bacon, Fiambre, Queijo, Pão de Hambúrguer");
        $(".menu-ing-cachorro").text("Salsicha, Fiambre, Queijo, Pão de Cachorro Quente");
        $(".menu-ing-burger").text("Hambúrguer, Fiambre, Queijo, Pão de Hambúrguer");

        /* Book Table */
        $(".book-text").text("Reserva");
        $(".book-desc").text("Reserve uma mesa");
        $("#book-name").attr("placeholder", "Nome");
        $("#book-email").attr("placeholder", "E-mail");
        $("#book-phone").attr("placeholder", "Telemóvel");
        $("#book-date").attr("placeholder", "Data");
        $("#book-time").attr("placeholder", "Horário");
        $("#book-people").attr("placeholder", "Nº de pessoas");
        $("#book-message").attr("placeholder", "Mensagem");
        $("#book-name").attr("data-msg", "Por favor insira pelo menos 4 caracteres.");
        $("#book-email").attr("data-msg", "Por favor insira um e-mail válido.");
        $("#book-phone").attr("data-msg", "Por favor insira pelo menos 4 caracteres.");
        $("#book-date").attr("data-msg", "Por favor insira pelo menos 4 caracteres.");
        $("#book-time").attr("data-msg", "Por favor insira pelo menos 4 caracteres.");
        $("#book-people").attr("data-msg", "Por favor insira pelo menos 1 caractere.");

        /* Testimonials */
        $(".test-text").text("Testemunhos");
        $(".test-desc").text("O que eles estão dizendo sobre nós");

        /* Gallery */
        $(".gallery-text").text("Galeria");
        $(".gallery-desc").text("Algumas fotos do nosso restaurante");

        /* Chefs */
        $(".chefs-text").text("Chefes");
        $(".chefs-desc").text("Nossos chefes profissionais");
        $(".chef").text("Chefe");
        $(".cook").text("Cozinheiro");
        $(".helper").text("Ajudante de Cozinha");

        /* Contacts */
        $(".contacts-text").text("Contactos");
        $(".contacts-desc").text("Contacte-nos");
        $(".taddress").text("Visite-nos:");
        $(".thour").text("Horário:");
        $(".tschedule").text("Segunda - Sábado:").append("<br>").append("12h - 15h").append("<br>").append("19h - 22h");
        $(".tphone").text("Telefone:");
        $(".temail").text("E-mail:");
        $("#cont-name").attr("placeholder", "Nome");
        $("#cont-email").attr("placeholder", "E-mail");
        $("#cont-subject").attr("placeholder", "Assunto");
        $("#cont-message").attr("placeholder", "Mensagem");
        $(".send-btn").text("Enviar Mensagem");

        /* Footer */
        $(".important-links").text("Links Importantes");
        $(".ilhome").text("Página Inicial");
        $(".ilabout").text("Sobre");
        $(".ilmenu").text("Menu");
        $(".copyright").text("Alicarius \u00A9 2023. Todos os direitos reservados.");
    });
});

$(function () {
    $(".en").click(function () {
        /* Change Classes */
        $(".pt").removeClass("langsel");
        $(".en").addClass("langsel");
        $(".es").removeClass("langsel");
        $(".fr").removeClass("langsel");

        /* Top Bar */
        $(".tbhour").text("Mon-Sat: 12pm - 3pm | 7pm - 10pm");

        /* Navigation */
        $(".navbar ul:nth-child(1) li:nth-child(1) a").text("Home");
        $(".navbar ul:nth-child(1) li:nth-child(2) a").text("About");
        $(".navbar ul:nth-child(1) li:nth-child(3) a").text("Menu");
        $(".navbar ul:nth-child(1) li:nth-child(4) a").text("Testimonials");
        $(".navbar ul:nth-child(1) li:nth-child(5) a").text("Gallery");
        $(".navbar ul:nth-child(1) li:nth-child(6) a").text("Chefs");
        $(".navbar ul:nth-child(1) li:nth-child(7) a").text("Contacts");
        $(".book-a-table-btn").text("Book table");

        /* Hero */
        $(".hwelcome").text("Welcome to ").append("<span>Cervejaria Alicarius</span>");
        $(".htext").text("Here tradition is golden since 1999");
        $(".btn-menu").text("The menu");
        $(".btn-book").text("Book table");

        /* About */
        $(".about-text").text("About");
        $(".about-desc").text("All about us");
        $(".about1").text("Welcome to Alicarius, a charming restaurant that combines the best of cuisine and culture in a cozy atmosphere. Located in the heart of the city, Alicarius is a true gastronomic paradise that will surely leave you craving for more.");
        $(".about2").text("Specializing in a traditional Portuguese dish known as \"Francesinhas\", Alicarius takes this delicacy to a new level of flavor and sophistication. The Francesinhas at Alicarius are expertly prepared, combining fresh and carefully selected ingredients, from juicy beef steak to the special and spicy sauce, resulting in a truly unique culinary experience.");
        $(".about3").text("In addition to Francesinhas, Alicarius offers a variety of delicious options to suit all tastes. If you're looking for something lighter, try our mouthwatering Snacks, such as crispy potato appetizers or delightful filled pastries. For beer enthusiasts, we have a careful selection of Craft Beers, bringing the best of the beer world straight to your glass.");
        $(".about4").text("At Alicarius, we believe that tradition is precious and should be cherished. That's why our standout phrase is \"Aqui a Tradição é D'ouro\" (\"Here Tradition is Golden\"). We work with passion and dedication to preserve the roots of cuisine and provide our customers with an authentic and unforgettable experience.");
        $(".about5").text("So, if you're in search of the perfect combination of flavor, tradition, and hospitality, look no further. Come to Alicarius and let yourself be carried away on a unique gastronomic journey, where every bite is a celebration of the finest flavors that Portuguese cuisine has to offer.");

        /* Menu */
        $(".menu-text").text("Menu");
        $(".menu-desc").text("Our delicious menu");
        $(".menu-filt-all").text("All");
        $(".menu-filt-menus").text("Menus");
        $(".menu-filt-franc").text("Francesinhas");
        $(".menu-filt-snack").text("Snacks");
        $(".menu-ing-junior").text("Sausage, or Chicken, or Burger, French Fries, Egg");
        $(".menu-ing-senior").text("Beef Steak, or Chicken, or Pork, or Burger, French Fries, Egg");
        $(".menu-ing-simples").text("Beef Steak, Sausage, Linguiça, Ham, Cheese");
        $(".menu-ing-original").text("Beef Steak, Fresh Sausage, Linguiça, Bacon, Ham, Cheese");
        $(".menu-ing-especial").text("Beef Steak, Fresh Sausage, Linguiça, Bacon, Paio, Ham, Cheese");
        $(".menu-ing-dupla").text("Two Beef Steaks, Sausage, Linguiça, Bacon, Ham, Cheese");
        $(".menu-ing-porco").text("Pork Steak, Sausage, Linguiça, Bacon, Ham, Cheese");
        $(".menu-ing-frango").text("Chicken Steak, Chicken Sausage, Chicken Ham, Cheese");
        $(".menu-ing-atum").text("Tuna, Cheese");
        $(".menu-ing-vegi").text("Vegetarian Burger, Cheese, Vegetarian Sauce");
        $(".menu-ing-franzina").text("Beef Steak, Bacon, Ham, Cheese");
        $(".menu-ing-brasileira").text("Beef Steak, Brazilian Sausage, Ham, Cheese");
        $(".menu-ing-cachmolhado").text("Sausage, Bacon, Ham, Cheese, Hot Dog Bun");
        $(".menu-ing-cachmolhesp").text("Fresh Sausage, Bacon, Ham, Cheese, Hot Dog Bun");
        $(".menu-ing-burgerali").text("Burger, Sausage, Linguiça, Bacon, Ham, Cheese, Burger Bun");
        $(".menu-ing-cachorro").text("Sausage, Ham, Cheese, Hot Dog Bun");
        $(".menu-ing-burger").text("Burger, Ham, Cheese, Burger Bun");

        /* Book Table */
        $(".book-text").text("Book");
        $(".book-desc").text("Reserve a table");
        $("#book-name").attr("placeholder", "Name");
        $("#book-email").attr("placeholder", "Email");
        $("#book-phone").attr("placeholder", "Phone");
        $("#book-date").attr("placeholder", "Date");
        $("#book-time").attr("placeholder", "Time");
        $("#book-people").attr("placeholder", "Number of people");
        $("#book-message").attr("placeholder", "Message");
        $("#book-name").attr("data-msg", "Please enter at least 4 characters.");
        $("#book-email").attr("data-msg", "Please enter a valid email.");
        $("#book-phone").attr("data-msg", "Please enter at least 4 characters.");
        $("#book-date").attr("data-msg", "Please enter at least 4 characters.");
        $("#book-time").attr("data-msg", "Please enter at least 4 characters.");
        $("#book-people").attr("data-msg", "Please enter at least 1 character.");

        /* Testimonials */
        $(".test-text").text("Testimonials");
        $(".test-desc").text("What they're saying about us");

        /* Gallery */
        $(".gallery-text").text("Gallery");
        $(".gallery-desc").text("Some photos of our restaurant");

        /* Chefs */
        $(".chefs-text").text("Chefs");
        $(".chefs-desc").text("Our professional chefs");
        $(".chef").text("Masterchef");
        $(".cook").text("Chef");
        $(".helper").text("Kitchen Helper");

        /* Contacts */
        $(".contacts-text").text("Contacts");
        $(".contacts-desc").text("Contact Us");
        $(".taddress").text("Visit Us:");
        $(".thour").text("Schedule:");
        $(".tschedule").text("Monday - Saturday:").append("<br>").append("12pm - 3pm").append("<br>").append("7pm - 10pm");
        $(".tphone").text("Telephone:");
        $(".temail").text("Email:");
        $("#cont-name").attr("placeholder", "Name");
        $("#cont-email").attr("placeholder", "Email");
        $("#cont-subject").attr("placeholder", "Subject");
        $("#cont-message").attr("placeholder", "Message");
        $(".send-btn").text("Send Message");

        /* Footer */
        $(".important-links").text("Important Links");
        $(".ilhome").text("Home");
        $(".ilabout").text("About");
        $(".ilmenu").text("Menu");
        $(".copyright").text("Alicarius \u00A9 2023. All rights reserved.");
    });
});

$(function () {
    $(".es").click(function () {
        /* Change Classes */
        $(".pt").removeClass("langsel");
        $(".en").removeClass("langsel");
        $(".es").addClass("langsel");
        $(".fr").removeClass("langsel");

        /* Top Bar */
        $(".tbhour").text("Lun-Sáb: 12h - 15h | 19h - 22h");

        /* Navigation */
        $(".navbar ul:nth-child(1) li:nth-child(1) a").text("Página de Inicio");
        $(".navbar ul:nth-child(1) li:nth-child(2) a").text("Acerca");
        $(".navbar ul:nth-child(1) li:nth-child(3) a").text("Menú");
        $(".navbar ul:nth-child(1) li:nth-child(4) a").text("Testimonios");
        $(".navbar ul:nth-child(1) li:nth-child(5) a").text("Galería");
        $(".navbar ul:nth-child(1) li:nth-child(6) a").text("Chefs");
        $(".navbar ul:nth-child(1) li:nth-child(7) a").text("Contactos");
        $(".book-a-table-btn").text("Reservar mesa");

        /* Hero */
        $(".hwelcome").text("Bienvenido a ").append("<span>Cervejaria Alicarius</span>");
        $(".htext").text("Aquí la tradición es de oro desde 1999");
        $(".btn-menu").text("El menú");
        $(".btn-book").text("Reservar mesa");

        /* About */
        $(".about-text").text("Acerca");
        $(".about-desc").text("Todo sobre nosotros");
        $(".about1").text("Bienvenido a Alicarius, un encantador restaurante que combina lo mejor de la cocina y la cultura en un ambiente acogedor. Ubicado en el corazón de la ciudad, Alicarius es un verdadero paraíso gastronómico que seguramente dejará su boca regando.");
        $(".about2").text("Especializado en un plato tradicional portugués conocido como \"Francesinhas\", Alicarius eleva esta delicia a un nuevo nivel de sabor y sofisticación. Las Francesinhas de Alicarius se preparan con maestría, combinando ingredientes frescos y cuidadosamente seleccionados, desde jugosos filetes de carne hasta una salsa especial y picante, lo que resulta en una experiencia culinaria verdaderamente única.");
        $(".about3").text("Además de las Francesinhas, Alicarius ofrece una variedad de deliciosas opciones para todos los gustos. Si busca algo más ligero, pruebe nuestros apetitosos Snacks, como crujientes aperitivos de papas o deliciosos pasteles rellenos. Para los amantes de la cerveza, tenemos una cuidadosa selección de Cervezas Artesanales, que traen lo mejor del mundo cervecero directamente a su vaso.");
        $(".about4").text("En Alicarius, creemos que la tradición es preciosa y merece ser valorada. Por eso, nuestra frase destacada es \"Aqui a Tradição é D'ouro\" (\"Aquí la tradición es de oro\"). Trabajamos con pasión y dedicación para preservar las raíces de la cocina y brindar a nuestros clientes una experiencia auténtica e inolvidable.");
        $(".about5").text("Por lo tanto, si busca la combinación perfecta de sabor, tradición y hospitalidad, no busque más. Venga a Alicarius y déjese llevar en un viaje gastronómico único, donde cada bocado es una celebración de los mejores sabores que la cocina portuguesa tiene para ofrecer.");

        /* Menu */
        $(".menu-text").text("Menú");
        $(".menu-desc").text("Nuestro delicioso menú");
        $(".menu-filt-all").text("Todo");
        $(".menu-filt-menus").text("Menús");
        $(".menu-filt-franc").text("Francesinhas");
        $(".menu-filt-snack").text("Snacks");
        $(".menu-ing-junior").text("Salchicha, o Pollo, o Hamburguesa, Papas Fritas, Huevo");
        $(".menu-ing-senior").text("Filete de Ternera, o Pollo, o Cerdo, o Hamburguesa, Papas Fritas, Huevo");
        $(".menu-ing-simples").text("Filete de Ternera, Salchicha, Linguiça, Jamón, Queso");
        $(".menu-ing-original").text("Filete de Ternera, Salchicha Fresca, Linguiça, Tocino, Jamón, Queso");
        $(".menu-ing-especial").text("Filete de Ternera, Salchicha Fresca, Linguiça, Tocino, Paio, Jamón, Queso");
        $(".menu-ing-dupla").text("Dos Filetes de Ternera, Salchicha, Linguiça, Tocino, Jamón, Queso");
        $(".menu-ing-porco").text("Filete de Cerdo, Salchicha, Linguiça, Tocino, Jamón, Queso");
        $(".menu-ing-frango").text("Filete de Pollo, Salchicha de Pollo, Jamón de Pollo, Queso");
        $(".menu-ing-atum").text("Atún, Queso");
        $(".menu-ing-vegi").text("Hamburguesa Vegetariana, Queso, Salsa Vegetariana");
        $(".menu-ing-franzina").text("Filete de Ternera, Tocino, Jamón, Queso");
        $(".menu-ing-brasileira").text("Filete de Ternera, Salchicha Brasileña, Jamón, Queso");
        $(".menu-ing-cachmolhado").text("Salchicha, Tocino, Jamón, Queso, Pan de Perrito Caliente");
        $(".menu-ing-cachmolhesp").text("Salchicha Fresca, Tocino, Jamón, Queso, Pan de Perrito Caliente");
        $(".menu-ing-burgerali").text("Hamburguesa, Salchicha, Linguiça, Tocino, Jamón, Queso, Pan de Hamburguesa");
        $(".menu-ing-cachorro").text("Salchicha, Jamón, Queso, Pan de Perrito Caliente");
        $(".menu-ing-burger").text("Hamburguesa, Jamón, Queso, Pan de Hamburguesa");

        /* Book Table */
        $(".book-text").text("Reservar");
        $(".book-desc").text("Reserve una mesa");
        $("#book-name").attr("placeholder", "Nombre");
        $("#book-email").attr("placeholder", "Correo electrónico");
        $("#book-phone").attr("placeholder", "Teléfono");
        $("#book-date").attr("placeholder", "Fecha");
        $("#book-time").attr("placeholder", "Hora");
        $("#book-people").attr("placeholder", "Número de personas");
        $("#book-message").attr("placeholder", "Mensaje");
        $("#book-name").attr("data-msg", "Por favor ingrese al menos 4 caracteres.");
        $("#book-email").attr("data-msg", "Por favor ingrese un correo electrónico válido.");
        $("#book-phone").attr("data-msg", "Por favor ingrese al menos 4 caracteres.");
        $("#book-date").attr("data-msg", "Por favor ingrese al menos 4 caracteres.");
        $("#book-time").attr("data-msg", "Por favor ingrese al menos 4 caracteres.");
        $("#book-people").attr("data-msg", "Por favor ingrese al menos 1 carácter.");

        /* Testimonials */
        $(".test-text").text("Testimonios");
        $(".test-desc").text("Lo que dicen de nosotros");

        /* Gallery */
        $(".gallery-text").text("Galería");
        $(".gallery-desc").text("Algunas fotos de nuestro restaurante");

        /* Chefs */
        $(".chefs-text").text("Chefs");
        $(".chefs-desc").text("Nuestros cocineros profesionales");
        $(".chef").text("Masterchef");
        $(".cook").text("Chef");
        $(".helper").text("Ayudante de Cocina");

        /* Contacts */
        $(".contacts-text").text("Contactos");
        $(".contacts-desc").text("Contáctenos");
        $(".taddress").text("Visítanos:");
        $(".thour").text("Tiempo:");
        $(".tschedule").text("Lunes - Sabado:").append("<br>").append("12h - 15h").append("<br>").append("19h - 22h");
        $(".tphone").text("Teléfono:");
        $(".temail").text("Correo Electrónico:");
        $("#cont-name").attr("placeholder", "Nombre");
        $("#cont-email").attr("placeholder", "Correo Electrónico");
        $("#cont-subject").attr("placeholder", "Sujeto");
        $("#cont-message").attr("placeholder", "Mensaje");
        $(".send-btn").text("Enviar Mensaje");

        /* Footer */
        $(".important-links").text("Links Importantes");
        $(".ilhome").text("Página de Inicio");
        $(".ilabout").text("Acerca");
        $(".ilmenu").text("Menú");
        $(".copyright").text("Alicarius \u00A9 2023. Reservados todos los derechos.");
    });
});

$(function () {
    $(".fr").click(function () {
        /* Change Classes */
        $(".pt").removeClass("langsel");
        $(".en").removeClass("langsel");
        $(".es").removeClass("langsel");
        $(".fr").addClass("langsel");

        /* Top Bar */
        $(".tbhour").text("Lun-Sam: 12h - 15h | 19h - 22h");

        /* Navigation */
        $(".navbar ul:nth-child(1) li:nth-child(1) a").text("Page d'Accueil");
        $(".navbar ul:nth-child(1) li:nth-child(2) a").text("Propos");
        $(".navbar ul:nth-child(1) li:nth-child(3) a").text("Menu");
        $(".navbar ul:nth-child(1) li:nth-child(4) a").text("Témoignages");
        $(".navbar ul:nth-child(1) li:nth-child(5) a").text("Galerie");
        $(".navbar ul:nth-child(1) li:nth-child(6) a").text("Chefs");
        $(".navbar ul:nth-child(1) li:nth-child(7) a").text("Contacts");
        $(".book-a-table-btn").text("Réserver table");

        /* Hero */
        $(".hwelcome").text("Bienvenue à ").append("<span>Cervejaria Alicarius</span>");
        $(".htext").text("Ici la tradition est d'or depuis 1999");
        $(".btn-menu").text("Le menu");
        $(".btn-book").text("Réserver table");

        /* About */
        $(".about-text").text("Propos");
        $(".about-desc").text("Tout sur nous");
        $(".about1").text("Bienvenue à Alicarius, un charmant restaurant qui associe le meilleur de la cuisine et de la culture dans une atmosphère chaleureuse. Situé en plein cœur de la ville, Alicarius est un véritable paradis gastronomique qui saura éveiller vos papilles.");
        $(".about2").text("Spécialisé dans un plat traditionnel portugais appelé \"Francesinhas\", Alicarius élève cette spécialité à un niveau de saveur et de sophistication inégalé. Les Francesinhas d'Alicarius sont préparées avec maestria, en associant des ingrédients frais et soigneusement sélectionnés, du juteux steak de bœuf à la sauce spéciale et épicée, pour une expérience culinaire vraiment unique.");
        $(".about3").text("En plus des Francesinhas, Alicarius propose une variété de délicieuses options pour tous les goûts. Si vous recherchez quelque chose de plus léger, essayez nos savoureux Snacks, tels que les croustillantes pommes de terre apéritives ou les délicieuses petites tourtes garnies. Pour les amateurs de bière, nous avons une sélection soigneuse de Bières Artisanales, apportant le meilleur du monde des bières directement dans votre verre.");
        $(".about4").text("Chez Alicarius, nous croyons que la tradition est précieuse et mérite d'être valorisée. C'est pourquoi notre phrase phare est \"Aqui a Tradição é D'ouro\" (\"Ici la tradition est d'or.\"). Nous travaillons avec passion et dévouement pour préserver les racines de la cuisine et offrir à nos clients une expérience authentique et inoubliable.");
        $(".about5").text("Si vous êtes à la recherche de la combinaison parfaite de saveurs, de tradition et d'hospitalité, ne cherchez plus. Venez chez Alicarius et laissez-vous emporter dans un voyage gastronomique unique, où chaque bouchée est une célébration des meilleures saveurs que la cuisine portugaise a à offrir.");

        /* Menu */
        $(".menu-text").text("Menu");
        $(".menu-desc").text("Notre délicieux menu");
        $(".menu-filt-all").text("Tout");
        $(".menu-filt-menus").text("Menus");
        $(".menu-filt-franc").text("Francesinhas");
        $(".menu-filt-snack").text("Snacks");
        $(".menu-ing-junior").text("Saucisse, ou Poulet, ou Burger, Frites, Œuf");
        $(".menu-ing-senior").text("Steak de Bœuf, ou Poulet, ou Porc, ou Burger, Frites, Œuf");
        $(".menu-ing-simples").text("Steak de Bœuf, Saucisse, Linguiça, Jambon, Fromage");
        $(".menu-ing-original").text("Steak de Bœuf, Saucisse Fraîche, Linguiça, Bacon, Jambon, Fromage");
        $(".menu-ing-especial").text("Steak de Bœuf, Saucisse Fraîche, Linguiça, Bacon, Paio, Jambon, Fromage");
        $(".menu-ing-dupla").text("Deux Steaks de Bœuf, Saucisse, Linguiça, Bacon, Jambon, Fromage");
        $(".menu-ing-porco").text("Steak de Porc, Saucisse, Linguiça, Bacon, Jambon, Fromage");
        $(".menu-ing-frango").text("Steak de Poulet, Saucisse de Poulet, Jambon de Poulet, Fromage");
        $(".menu-ing-atum").text("Thon, Fromage");
        $(".menu-ing-vegi").text("Burger Végétarien, Fromage, Sauce Végétarienne");
        $(".menu-ing-franzina").text("Steak de Bœuf, Bacon, Jambon, Fromage");
        $(".menu-ing-brasileira").text("Steak de Bœuf, Saucisse Brésilienne, Jambon, Fromage");
        $(".menu-ing-cachmolhado").text("Saucisse, Bacon, Jambon, Fromage, Pain à Hot-dog");
        $(".menu-ing-cachmolhesp").text("Saucisse Fraîche, Bacon, Jambon, Fromage, Pain à Hot-dog");
        $(".menu-ing-burgerali").text("Burger, Saucisse, Linguiça, Bacon, Jambon, Fromage, Pain à Burger");
        $(".menu-ing-cachorro").text("Saucisse, Jambon, Fromage, Pain à Hot-dog");
        $(".menu-ing-burger").text("Burger, Jambon, Fromage, Pain à Burger");

        /* Book Table */
        $(".book-text").text("Réserver");
        $(".book-desc").text("Réservez une table");
        $("#book-name").attr("placeholder", "Nom");
        $("#book-email").attr("placeholder", "Email");
        $("#book-phone").attr("placeholder", "Téléphone");
        $("#book-date").attr("placeholder", "Date");
        $("#book-time").attr("placeholder", "Heure");
        $("#book-people").attr("placeholder", "Nombre de personnes");
        $("#book-message").attr("placeholder", "Message");
        $("#book-name").attr("data-msg", "Veuillez entrer au moins 4 caractères.");
        $("#book-email").attr("data-msg", "Veuillez entrer une adresse email valide.");
        $("#book-phone").attr("data-msg", "Veuillez entrer au moins 4 caractères.");
        $("#book-date").attr("data-msg", "Veuillez entrer au moins 4 caractères.");
        $("#book-time").attr("data-msg", "Veuillez entrer au moins 4 caractères.");
        $("#book-people").attr("data-msg", "Veuillez entrer au moins 1 caractère.");

        /* Testimonials */
        $(".test-text").text("Témoignages");
        $(".test-desc").text("Ce qu'ils disent de nous");

        /* Gallery */
        $(".gallery-text").text("Galerie");
        $(".gallery-desc").text("Quelques photos de notre restaurant");

        /* Chefs */
        $(".chefs-text").text("Chefs");
        $(".chefs-desc").text("Nos cuisiniers professionnels");
        $(".chef").text("Masterchef");
        $(".cook").text("Chef");
        $(".helper").text("Aide de Cuisine");

        /* Contacts */
        $(".contacts-text").text("Contacts");
        $(".contacts-desc").text("Contactez-nous");
        $(".taddress").text("Rendez Nous Visite:");
        $(".thour").text("Temps:");
        $(".tschedule").text("Lundi - Samedi:").append("<br>").append("12h - 15h").append("<br>").append("19h - 22h");
        $(".tphone").text("Téléphone:");
        $(".temail").text("E-mail:");
        $("#cont-name").attr("placeholder", "Nom");
        $("#cont-email").attr("placeholder", "E-mail");
        $("#cont-subject").attr("placeholder", "Sujet");
        $("#cont-message").attr("placeholder", "Message");
        $(".send-btn").text("Envoyer Message");

        /* Footer */
        $(".important-links").text("Liens Importants");
        $(".ilhome").text("Page d'Accueil");
        $(".ilabout").text("Propos");
        $(".ilmenu").text("Menu");
        $(".copyright").text("Alicarius \u00A9 2023. Tous les droits sont réservés.");
    });
});