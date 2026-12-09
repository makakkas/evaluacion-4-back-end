-- Poblamiento de videojuegos para phpMyAdmin (GameHub)
-- Base de datos: gamehub_db | Tabla: videojuegos_videojuego
-- Nota: todas las URLs tienen <= 100 caracteres (limite de ImageField / varchar(100)).

USE gamehub_db;

TRUNCATE TABLE videojuegos_videojuego;

INSERT INTO videojuegos_videojuego
(nombre, descripcion, genero, plataforma, fecha_lanzamiento, precio, imagen)
VALUES
(
  'Grand Theft Auto V',
  'Juego de mundo abierto donde puedes explorar Los Santos.',
  'Accion',
  'PC',
  '2013-09-17',
  15000,
  'https://cdn.akamai.steamstatic.com/steam/apps/271590/header.jpg'
),
(
  'Minecraft',
  'Juego de construccion y supervivencia en un mundo abierto.',
  'Aventura',
  'PC',
  '2011-11-18',
  12000,
  'https://www.minecraft.net/content/dam/games/minecraft/key-art/Games_Subnav_Minecraft-300x465.jpg'
),
(
  'God of War Ragnarok',
  'Aventura de accion protagonizada por Kratos y Atreus.',
  'Accion',
  'PlayStation 5',
  '2022-11-09',
  45000,
  'https://cdn.akamai.steamstatic.com/steam/apps/2322010/header.jpg'
),
(
  'Resident Evil 4',
  'Juego de terror y supervivencia.',
  'Terror',
  'PC',
  '2023-03-24',
  35000,
  'https://cdn.akamai.steamstatic.com/steam/apps/2050650/header.jpg'
),
(
  'Red Dead Redemption 2',
  'Aventura de mundo abierto ambientada en el viejo oeste.',
  'Accion',
  'PC',
  '2018-10-26',
  25000,
  'https://cdn.akamai.steamstatic.com/steam/apps/1174180/header.jpg'
),
(
  'Forza Horizon 5',
  'Juego de carreras ambientado en Mexico.',
  'Carreras',
  'Xbox',
  '2021-11-09',
  30000,
  'https://cdn.akamai.steamstatic.com/steam/apps/1551360/header.jpg'
),
(
  'The Last of Us Part II',
  'Aventura narrativa de supervivencia.',
  'Aventura',
  'PlayStation 4',
  '2020-06-19',
  28000,
  'https://cdn.akamai.steamstatic.com/steam/apps/2531310/header.jpg'
),
(
  'Hollow Knight',
  'Juego de aventura y exploracion en un reino subterraneo.',
  'Metroidvania',
  'PC',
  '2017-02-24',
  10000,
  'https://cdn.akamai.steamstatic.com/steam/apps/367520/header.jpg'
),
(
  'Elden Ring',
  'Juego de rol y accion en un mundo de fantasia.',
  'RPG',
  'PC',
  '2022-02-25',
  40000,
  'https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg'
),
(
  'FIFA 23',
  'Simulador de futbol con clubes y selecciones.',
  'Deportes',
  'PlayStation 5',
  '2022-09-30',
  20000,
  'https://cdn.akamai.steamstatic.com/steam/apps/1811260/header.jpg'
),
(
  'Cyberpunk 2077',
  'Juego de rol en un mundo futurista.',
  'RPG',
  'PC',
  '2020-12-10',
  35000,
  'https://cdn.akamai.steamstatic.com/steam/apps/1091500/header.jpg'
);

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
