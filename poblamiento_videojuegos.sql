-- Poblamiento de videojuegos para phpMyAdmin (GameHub)
-- Base de datos: gamehub_db | Tabla: videojuegos_videojuego
-- Nota: todas las URLs tienen <= 100 caracteres (limite de ImageField / varchar(100)).

USE gamehub_db;

TRUNCATE TABLE videojuegos_videojuego;



USE gamehub_db;

TRUNCATE TABLE videojuegos_videojuego;

INSERT INTO videojuegos_videojuego
(nombre, descripcion, genero, plataforma, fecha_lanzamiento, precio, imagen)
VALUES
('Grand Theft Auto V','Explora Los Santos y completa misiones en un enorme mundo abierto.','Accion','PC','2013-09-17',15000,'https://cdn.akamai.steamstatic.com/steam/apps/271590/header.jpg'),
('Minecraft','Construye estructuras y sobrevive en un mundo de bloques.','Aventura','PC','2011-11-18',12000,'https://www.minecraft.net/content/dam/games/minecraft/key-art/Games_Subnav_Minecraft-300x465.jpg'),
('God of War Ragnarok','Acompaña a Kratos y Atreus en una aventura mitologica.','Accion','PlayStation 5','2022-11-09',45000,'https://cdn.akamai.steamstatic.com/steam/apps/2322010/header.jpg'),
('Resident Evil 4','Sobrevive a una peligrosa mision en una aldea infectada.','Terror','PC','2023-03-24',35000,'https://cdn.akamai.steamstatic.com/steam/apps/2050650/header.jpg'),
('Red Dead Redemption 2','Vive una aventura de mundo abierto en el viejo oeste.','Accion','PC','2018-10-26',25000,'https://cdn.akamai.steamstatic.com/steam/apps/1174180/header.jpg'),
('Forza Horizon 5','Compite en carreras por los paisajes de Mexico.','Carreras','Xbox','2021-11-09',30000,'https://cdn.akamai.steamstatic.com/steam/apps/1551360/header.jpg'),
('The Last of Us Part II','Sobrevive en un mundo devastado por una infeccion.','Aventura','PlayStation 4','2020-06-19',28000,'https://cdn.akamai.steamstatic.com/steam/apps/2531310/header.jpg'),
('Hollow Knight','Explora un reino subterraneo lleno de misterios.','Metroidvania','PC','2017-02-24',10000,'https://cdn.akamai.steamstatic.com/steam/apps/367520/header.jpg'),
('Elden Ring','Explora un mundo de fantasia y enfrenta poderosos enemigos.','RPG','PC','2022-02-25',40000,'https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg'),
('FIFA 23','Disfruta partidos de futbol con equipos internacionales.','Deportes','PlayStation 5','2022-09-30',20000,'https://cdn.akamai.steamstatic.com/steam/apps/1811260/header.jpg'),
('Cyberpunk 2077','Explora Night City en una aventura futurista.','RPG','PC','2020-12-10',35000,'https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg'),
('The Witcher 3 Wild Hunt','Conviertete en Geralt y busca a Ciri en un mundo fantastico.','RPG','PC','2015-05-18',18000,'https://cdn.akamai.steamstatic.com/steam/apps/292030/header.jpg'),
('Counter-Strike 2','Compite en enfrentamientos tacticos por equipos.','Shooter','PC','2023-09-27',0,'https://cdn.akamai.steamstatic.com/steam/apps/730/header.jpg'),
('Doom Eternal','Enfrentate a hordas de demonios en combates intensos.','Shooter','PC','2020-03-20',22000,'https://cdn.akamai.steamstatic.com/steam/apps/782330/header.jpg'),
('Left 4 Dead 2','Coopera con otros supervivientes para escapar de infectados.','Shooter','PC','2009-11-17',5000,'https://cdn.akamai.steamstatic.com/steam/apps/550/header.jpg'),
('Portal 2','Resuelve acertijos utilizando un dispositivo de portales.','Puzzle','PC','2011-04-19',7000,'https://cdn.akamai.steamstatic.com/steam/apps/620/header.jpg'),
('Terraria','Excava, construye y combate en un mundo bidimensional.','Aventura','PC','2011-05-16',6500,'https://cdn.akamai.steamstatic.com/steam/apps/105600/header.jpg'),
('Stardew Valley','Administra una granja y desarrolla relaciones con habitantes.','Simulacion','PC','2016-02-26',8500,'https://cdn.akamai.steamstatic.com/steam/apps/413150/header.jpg'),
('The Sims 4','Crea personajes, construye casas y controla sus vidas.','Simulacion','PC','2014-09-02',0,'https://cdn.akamai.steamstatic.com/steam/apps/1222670/header.jpg'),
('Euro Truck Simulator 2','Conduce camiones y transporta mercancias por Europa.','Simulacion','PC','2012-10-18',12000,'https://cdn.akamai.steamstatic.com/steam/apps/227300/header.jpg'),
('Sekiro Shadows Die Twice','Domina el combate con espada en el Japon feudal.','Accion','PC','2019-03-22',30000,'https://cdn.akamai.steamstatic.com/steam/apps/814380/header.jpg'),
('Dark Souls III','Enfrenta enemigos peligrosos en un mundo oscuro.','RPG','PC','2016-04-12',25000,'https://cdn.akamai.steamstatic.com/steam/apps/374320/header.jpg'),
('Hades','Escapa del inframundo en una aventura mitologica.','Roguelike','PC','2020-09-17',14000,'https://cdn.akamai.steamstatic.com/steam/apps/1145360/header.jpg'),
('Celeste','Supera desafios de plataformas mientras escalas una montaña.','Plataformas','PC','2018-01-25',9000,'https://cdn.akamai.steamstatic.com/steam/apps/504230/header.jpg'),
('Cuphead','Enfrenta jefes desafiantes con estetica de dibujos animados.','Plataformas','PC','2017-09-29',11000,'https://cdn.akamai.steamstatic.com/steam/apps/268910/header.jpg'),
('Undertale','Vive una aventura donde tus decisiones afectan la historia.','RPG','PC','2015-09-15',6000,'https://cdn.akamai.steamstatic.com/steam/apps/391540/header.jpg'),
('Among Us','Descubre al impostor en partidas multijugador.','Multijugador','PC','2018-11-16',4000,'https://cdn.akamai.steamstatic.com/steam/apps/945360/header.jpg'),
('Fall Guys','Compite en pruebas de obstaculos con otros jugadores.','Multijugador','PC','2020-08-04',0,'https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg'),
('Apex Legends','Participa en combates de supervivencia por equipos.','Shooter','PC','2019-02-04',0,'https://cdn.akamai.steamstatic.com/steam/apps/1172470/header.jpg'),
('Valorant','Compite en enfrentamientos tacticos con agentes especiales.','Shooter','PC','2020-06-02',0,'https://images.unsplash.com/photo-1542751371-adc38448a05e'),
('Overwatch 2','Combate por equipos utilizando heroes con habilidades unicas.','Shooter','PC','2022-10-04',0,'https://cdn.akamai.steamstatic.com/steam/apps/2357570/header.jpg'),
('Call of Duty Modern Warfare II','Participa en operaciones militares y combates multijugador.','Shooter','PC','2022-10-28',35000,'https://cdn.akamai.steamstatic.com/steam/apps/1962663/header.jpg'),
('Call of Duty Black Ops III','Disfruta una campaña futurista y un completo modo zombies.','Shooter','PC','2015-11-06',28000,'https://cdn.akamai.steamstatic.com/steam/apps/311210/header.jpg'),
('Battlefield 1','Participa en batallas ambientadas en la Primera Guerra Mundial.','Shooter','PC','2016-10-21',15000,'https://cdn.akamai.steamstatic.com/steam/apps/1238840/header.jpg'),
('Assassins Creed Valhalla','Explora la era vikinga y conquista nuevos territorios.','Accion','PC','2020-11-10',30000,'https://cdn.akamai.steamstatic.com/steam/apps/2208920/header.jpg'),
('Hogwarts Legacy','Descubre los secretos de Hogwarts en una aventura magica.','Aventura','PC','2023-02-10',38000,'https://cdn.akamai.steamstatic.com/steam/apps/990080/header.jpg'),
('Spider-Man Remastered','Recorre Nueva York como el famoso superheroe.','Accion','PC','2022-08-12',32000,'https://cdn.akamai.steamstatic.com/steam/apps/1817070/header.jpg'),
('Ghost of Tsushima','Conviertete en samurai y defiende la isla de Tsushima.','Accion','PlayStation 5','2020-07-17',40000,'https://cdn.akamai.steamstatic.com/steam/apps/2215430/header.jpg'),
('Gran Turismo 7','Conduce automoviles deportivos en circuitos internacionales.','Carreras','PlayStation 5','2022-03-04',42000,'https://image.api.playstation.com/vulcan/ap/rnd/202111/3016/0Y0pK0J2yV2YQ9Z5r1x0gF4G.png'),
('Forza Motorsport','Compite en circuitos profesionales con vehiculos deportivos.','Carreras','Xbox','2023-10-10',39000,'https://cdn.akamai.steamstatic.com/steam/apps/2440510/header.jpg'),
('Need for Speed Heat','Compite en carreras callejeras y escapa de la policia.','Carreras','PC','2019-11-08',16000,'https://cdn.akamai.steamstatic.com/steam/apps/1222680/header.jpg'),
('Mortal Kombat 11','Participa en combates con personajes legendarios.','Peleas','PC','2019-04-23',18000,'https://cdn.akamai.steamstatic.com/steam/apps/976310/header.jpg'),
('Street Fighter 6','Compite en combates de artes marciales.','Peleas','PlayStation 5','2023-06-02',35000,'https://cdn.akamai.steamstatic.com/steam/apps/1364780/header.jpg'),
('Tekken 8','Enfrenta a luchadores en combates de nueva generacion.','Peleas','PC','2024-01-26',40000,'https://cdn.akamai.steamstatic.com/steam/apps/1778820/header.jpg'),
('Super Mario Odyssey','Acompaña a Mario en una aventura por diferentes mundos.','Plataformas','Nintendo Switch','2017-10-27',35000,'https://cdn.akamai.steamstatic.com/steam/apps/413150/header.jpg'),
('The Legend of Zelda Breath of the Wild','Explora Hyrule y descubre sus secretos en un mundo abierto.','Aventura','Nintendo Switch','2017-03-03',38000,'https://images.unsplash.com/photo-1511512578047-dfb367046420'),
('Pokemon Scarlet','Captura criaturas y explora una extensa region Pokemon.','RPG','Nintendo Switch','2022-11-18',32000,'https://images.unsplash.com/photo-1542779283-429940ce8336'),
('Animal Crossing New Horizons','Construye una isla y desarrolla una comunidad.','Simulacion','Nintendo Switch','2020-03-20',30000,'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8'),
('Final Fantasy VII Remake Intergrade','Revive una historia fantastica con combates dinamicos.','RPG','PC','2021-12-16',30000,'https://cdn.akamai.steamstatic.com/steam/apps/1462040/header.jpg'),
('Death Stranding','Conecta comunidades mientras recorres un mundo devastado.','Aventura','PC','2019-11-08',20000,'https://cdn.akamai.steamstatic.com/steam/apps/1190460/header.jpg'),
('Ori and the Will of the Wisps','Explora un mundo fantastico lleno de desafios.','Plataformas','PC','2020-03-11',13000,'https://cdn.akamai.steamstatic.com/steam/apps/1057090/header.jpg'),
('CyberConnect Naruto Storm 4','Participa en combates inspirados en el universo Naruto.','Peleas','PC','2016-02-05',12000,'https://cdn.akamai.steamstatic.com/steam/apps/349040/header.jpg'),
('Dragon Ball FighterZ','Combate con personajes iconicos de Dragon Ball.','Peleas','PC','2018-01-26',16000,'https://cdn.akamai.steamstatic.com/steam/apps/678950/header.jpg'),
('Dragon Ball Z Kakarot','Revive las aventuras de Goku en un juego de rol.','RPG','PC','2020-01-17',22000,'https://cdn.akamai.steamstatic.com/steam/apps/851850/header.jpg'),
('Resident Evil Village','Sobrevive a criaturas terrorificas en una aldea misteriosa.','Terror','PC','2021-05-07',26000,'https://cdn.akamai.steamstatic.com/steam/apps/1196590/header.jpg'),
('Dead Space','Sobrevive a una pesadilla espacial llena de criaturas.','Terror','PC','2023-01-27',28000,'https://cdn.akamai.steamstatic.com/steam/apps/1693980/header.jpg'),
('Outlast','Investiga un hospital psiquiatrico abandonado.','Terror','PC','2013-09-04',8000,'https://cdn.akamai.steamstatic.com/steam/apps/238320/header.jpg'),
('Phasmophobia','Investiga lugares embrujados con otros jugadores.','Terror','PC','2020-09-18',9000,'https://cdn.akamai.steamstatic.com/steam/apps/739630/header.jpg'),
('Subnautica','Explora las profundidades de un planeta oceanico.','Supervivencia','PC','2018-01-23',14000,'https://cdn.akamai.steamstatic.com/steam/apps/264710/header.jpg'),
('The Forest','Construye refugios y sobrevive en una isla peligrosa.','Supervivencia','PC','2018-04-30',10000,'https://cdn.akamai.steamstatic.com/steam/apps/242760/header.jpg'),
('Sons of the Forest','Sobrevive en una isla habitada por criaturas peligrosas.','Supervivencia','PC','2024-02-22',18000,'https://cdn.akamai.steamstatic.com/steam/apps/1326470/header.jpg'),
('Rust','Construye una base y sobrevive frente a otros jugadores.','Supervivencia','PC','2018-02-08',17000,'https://cdn.akamai.steamstatic.com/steam/apps/252490/header.jpg'),
('ARK Survival Evolved','Domestica dinosaurios y construye tu propio refugio.','Supervivencia','PC','2017-08-29',15000,'https://cdn.akamai.steamstatic.com/steam/apps/346110/header.jpg'),
('No Mans Sky','Explora planetas y descubre un universo infinito.','Aventura','PC','2016-08-12',24000,'https://cdn.akamai.steamstatic.com/steam/apps/275850/header.jpg'),
('Sea of Thieves','Conviertete en pirata y explora los siete mares.','Aventura','PC','2018-03-20',20000,'https://cdn.akamai.steamstatic.com/steam/apps/1172620/header.jpg'),
('It Takes Two','Coopera para superar desafios en una aventura para dos.','Aventura','PC','2021-03-26',22000,'https://cdn.akamai.steamstatic.com/steam/apps/1426210/header.jpg'),
('Unravel Two','Resuelve desafios cooperativos utilizando personajes de lana.','Plataformas','PC','2018-06-09',9000,'https://cdn.akamai.steamstatic.com/steam/apps/1225570/header.jpg'),
('Rayman Legends','Supera niveles de plataformas con desafios y musica.','Plataformas','PC','2013-08-29',8000,'https://cdn.akamai.steamstatic.com/steam/apps/242550/header.jpg'),
('Sonic Mania','Corre a gran velocidad por escenarios clasicos.','Plataformas','PC','2017-08-15',7000,'https://cdn.akamai.steamstatic.com/steam/apps/584400/header.jpg'),
('Crash Bandicoot N Sane Trilogy','Disfruta tres aventuras clasicas de plataformas.','Plataformas','PC','2018-06-29',16000,'https://cdn.akamai.steamstatic.com/steam/apps/731490/header.jpg'),
('Spyro Reignited Trilogy','Explora mundos coloridos como el dragon Spyro.','Plataformas','PC','2019-09-03',16000,'https://cdn.akamai.steamstatic.com/steam/apps/996580/header.jpg'),
('Horizon Zero Dawn','Explora un mundo dominado por maquinas gigantes.','Accion','PC','2020-08-07',24000,'https://cdn.akamai.steamstatic.com/steam/apps/1151640/header.jpg'),
('Horizon Forbidden West','Descubre nuevos territorios y enfrenta maquinas peligrosas.','Accion','PlayStation 5','2022-02-18',40000,'https://cdn.akamai.steamstatic.com/steam/apps/2420110/header.jpg'),
('Days Gone','Sobrevive a hordas de infectados en un mundo abierto.','Accion','PC','2021-05-18',22000,'https://cdn.akamai.steamstatic.com/steam/apps/1259420/header.jpg'),
('Detroit Become Human','Toma decisiones que cambian el destino de androides.','Aventura','PC','2018-12-12',18000,'https://cdn.akamai.steamstatic.com/steam/apps/1222140/header.jpg'),
('Beyond Two Souls','Experimenta una historia interactiva sobrenatural.','Aventura','PC','2019-07-22',14000,'https://cdn.akamai.steamstatic.com/steam/apps/960990/header.jpg'),
('Heavy Rain','Investiga un misterio criminal mediante decisiones narrativas.','Aventura','PC','2019-06-24',12000,'https://cdn.akamai.steamstatic.com/steam/apps/960910/header.jpg'),
('Life is Strange','Vive una historia donde puedes alterar el tiempo.','Aventura','PC','2015-01-29',10000,'https://cdn.akamai.steamstatic.com/steam/apps/319630/header.jpg'),
('Life is Strange True Colors','Descubre secretos de un pequeño pueblo con poderes especiales.','Aventura','PC','2021-09-10',18000,'https://cdn.akamai.steamstatic.com/steam/apps/936790/header.jpg'),
('Persona 5 Royal','Vive una aventura de rol con estudiantes y ladrones fantasma.','RPG','PC','2022-10-21',28000,'https://cdn.akamai.steamstatic.com/steam/apps/1687950/header.jpg'),
('Persona 3 Reload','Descubre los misterios de la hora oscura.','RPG','PC','2024-02-02',35000,'https://cdn.akamai.steamstatic.com/steam/apps/2161700/header.jpg'),
('Baldurs Gate 3','Construye tu historia en una aventura de rol fantastica.','RPG','PC','2023-08-03',42000,'https://cdn.akamai.steamstatic.com/steam/apps/1086940/header.jpg'),
('Diablo IV','Enfrenta demonios en una aventura de accion y rol.','RPG','PC','2023-06-05',38000,'https://cdn.akamai.steamstatic.com/steam/apps/2344520/header.jpg'),
('Path of Exile','Explora un mundo oscuro y desarrolla poderosos personajes.','RPG','PC','2013-10-23',0,'https://cdn.akamai.steamstatic.com/steam/apps/238960/header.jpg'),
('World of Warcraft','Explora Azeroth y participa en aventuras multijugador.','MMORPG','PC','2004-11-23',0,'https://images.unsplash.com/photo-1542751371-adc38448a05e'),
('Final Fantasy XIV','Participa en aventuras online en un mundo de fantasia.','MMORPG','PC','2013-08-27',25000,'https://cdn.akamai.steamstatic.com/steam/apps/39210/header.jpg'),
('Black Desert Online','Explora un mundo abierto con combates y actividades.','MMORPG','PC','2015-12-17',8000,'https://cdn.akamai.steamstatic.com/steam/apps/582660/header.jpg'),
('Rocket League','Juega partidos de futbol utilizando automoviles.','Deportes','PC','2015-07-07',0,'https://cdn.akamai.steamstatic.com/steam/apps/252950/header.jpg'),
('eFootball','Disfruta partidos de futbol con clubes y selecciones.','Deportes','PC','2021-09-30',0,'https://cdn.akamai.steamstatic.com/steam/apps/1665460/header.jpg'),
('NBA 2K24','Participa en partidos de baloncesto profesional.','Deportes','PlayStation 5','2023-09-08',25000,'https://cdn.akamai.steamstatic.com/steam/apps/2338770/header.jpg'),
('WWE 2K24','Participa en combates de lucha libre profesional.','Deportes','PC','2024-03-08',32000,'https://cdn.akamai.steamstatic.com/steam/apps/2315690/header.jpg'),
('F1 23','Compite en carreras oficiales de Formula 1.','Carreras','PC','2023-06-16',25000,'https://cdn.akamai.steamstatic.com/steam/apps/2108330/header.jpg'),
('Dirt Rally 2.0','Conduce vehiculos de rally en circuitos desafiantes.','Carreras','PC','2019-02-26',12000,'https://cdn.akamai.steamstatic.com/steam/apps/690790/header.jpg'),
('The Crew 2','Explora Estados Unidos conduciendo diferentes vehiculos.','Carreras','PC','2018-06-29',15000,'https://cdn.akamai.steamstatic.com/steam/apps/646910/header.jpg'),
('Burnout Paradise Remastered','Disfruta carreras callejeras y choques espectaculares.','Carreras','PC','2018-08-21',13000,'https://cdn.akamai.steamstatic.com/steam/apps/1238080/header.jpg'),
('Trackmania','Supera circuitos de velocidad y mejora tus tiempos.','Carreras','PC','2020-07-01',0,'https://images.unsplash.com/photo-1511512578047-dfb367046420'),
('Super Mario Bros Wonder','Explora niveles sorprendentes en una aventura de Mario.','Plataformas','Nintendo Switch','2023-10-20',35000,'https://images.unsplash.com/photo-1578662996442-48f60103fc96'),
('Mario Kart 8 Deluxe','Compite en divertidas carreras con personajes de Nintendo.','Carreras','Nintendo Switch','2017-04-28',32000,'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8'),
('The Legend of Zelda Tears of the Kingdom','Explora Hyrule y descubre nuevas aventuras en el cielo.','Aventura','Nintendo Switch','2023-05-12',42000,'https://images.unsplash.com/photo-1511512578047-dfb367046420'),
('Super Smash Bros Ultimate','Enfrenta personajes iconicos de diferentes videojuegos.','Peleas','Nintendo Switch','2018-12-07',38000,'https://images.unsplash.com/photo-1542751371-adc38448a05e'),
('Luigis Mansion 3','Explora un hotel embrujado y captura fantasmas.','Aventura','Nintendo Switch','2019-10-31',30000,'https://images.unsplash.com/photo-1578662996442-48f60103fc96'),
('Metroid Dread','Explora instalaciones alienigenas y enfrenta peligros.','Accion','Nintendo Switch','2021-10-08',28000,'https://images.unsplash.com/photo-1511512578047-dfb367046420'),
('Fire Emblem Three Houses','Lidera estudiantes en una aventura estrategica.','Estrategia','Nintendo Switch','2019-07-26',32000,'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8'),
('Xenoblade Chronicles 3','Explora un mundo extenso en una aventura de rol.','RPG','Nintendo Switch','2022-07-29',35000,'https://images.unsplash.com/photo-1542751371-adc38448a05e'),
('Splatoon 3','Compite en batallas multijugador utilizando pintura.','Shooter','Nintendo Switch','2022-09-09',30000,'https://images.unsplash.com/photo-1542751371-adc38448a05e'),
('Kirby and the Forgotten Land','Explora mundos misteriosos en una aventura de Kirby.','Plataformas','Nintendo Switch','2022-03-25',28000,'https://images.unsplash.com/photo-1578662996442-48f60103fc96'),
('Pikmin 4','Dirige pequeñas criaturas para resolver desafios y explorar.','Estrategia','Nintendo Switch','2023-07-21',32000,'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8'),
('Metroid Prime Remastered','Explora un planeta alienigena en primera persona.','Aventura','Nintendo Switch','2023-02-08',25000,'https://images.unsplash.com/photo-1511512578047-dfb367046420');

SELECT COUNT(*) AS total_videojuegos
FROM videojuegos_videojuego;


-- =========================================================================
-- ALTERNATIVA: si prefieres NO vaciar la tabla y solo agregar la imagen a los
-- registros que ya existen en tu MySQL, ejecuta únicamente estos UPDATE:
-- =========================================================================
-- UPDATE videojuegos_videojuego SET imagen = 'https://cdn.akamai.steamstatic.com/steam/apps/271590/header.jpg' WHERE nombre = 'Grand Theft Auto V';
-- UPDATE videojuegos_videojuego SET imagen = 'https://www.minecraft.net/content/dam/games/minecraft/key-art/Games_Subnav_Minecraft-300x465.jpg' WHERE nombre = 'Minecraft';
-- UPDATE videojuegos_videojuego SET imagen = 'https://cdn.akamai.steamstatic.com/steam/apps/2322010/header.jpg' WHERE nombre = 'God of War Ragnarok';
-- UPDATE videojuegos_videojuego SET imagen = 'https://cdn.akamai.steamstatic.com/steam/apps/2050650/header.jpg' WHERE nombre = 'Resident Evil 4';
-- UPDATE videojuegos_videojuego SET imagen = 'https://cdn.akamai.steamstatic.com/steam/apps/1174180/header.jpg' WHERE nombre = 'Red Dead Redemption 2';
-- UPDATE videojuegos_videojuego SET imagen = 'https://cdn.akamai.steamstatic.com/steam/apps/1551360/header.jpg' WHERE nombre = 'Forza Horizon 5';
-- UPDATE videojuegos_videojuego SET imagen = 'https://cdn.akamai.steamstatic.com/steam/apps/2531310/header.jpg' WHERE nombre = 'The Last of Us Part II';
-- UPDATE videojuegos_videojuego SET imagen = 'https://cdn.akamai.steamstatic.com/steam/apps/367520/header.jpg' WHERE nombre = 'Hollow Knight';
-- UPDATE videojuegos_videojuego SET imagen = 'https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg' WHERE nombre = 'Elden Ring';
-- UPDATE videojuegos_videojuego SET imagen = 'https://cdn.akamai.steamstatic.com/steam/apps/1811260/header.jpg' WHERE nombre = 'FIFA 23';
-- UPDATE videojuegos_videojuego SET imagen = 'https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg' WHERE nombre = 'Cyberpunk 2077';
