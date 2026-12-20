// Сгенерировано tools/build-single.mjs. Кэш сначала: игра открывается без сети.
// Установка: страница и иконки — обязательно, картинки карточек — все, что удалось скачать (упавшие
// докачаются при первом показе). Пока установка идёт, игра работает из сети как обычный сайт.
const CORE = 'memo-core-cf15dba95c';
const IMAGES = 'memo-img-d1c357c9d4';
const CORE_FILES = ["./","index.html","manifest.webmanifest","icons/favicon-32.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/apple-touch-icon.png","assets/rules/about.webp","assets/rules/scoring.webp"];
const IMAGE_FILES = ["assets/things/accordion.webp","assets/things/advent-candle.webp","assets/things/alarm-clock.webp","assets/things/anchor.webp","assets/things/antique-key.webp","assets/things/apple.webp","assets/things/artist-palette.webp","assets/things/avocado.webp","assets/things/backpack.webp","assets/things/balance-bike.webp","assets/things/banana.webp","assets/things/bass-guitar.webp","assets/things/bat.webp","assets/things/beignet.webp","assets/things/birch-tree.webp","assets/things/blackbird.webp","assets/things/bottle-of-water.webp","assets/things/bowling-pin.webp","assets/things/broccoli.webp","assets/things/broom.webp","assets/things/bubble-level.webp","assets/things/bubble-wand.webp","assets/things/burrata.webp","assets/things/bus.webp","assets/things/butter.webp","assets/things/butterfly.webp","assets/things/cactus.webp","assets/things/camera-lens.webp","assets/things/canvas-shoes.webp","assets/things/carrot.webp","assets/things/cheese.webp","assets/things/chihuahua-1.webp","assets/things/chocolate-chip-cookie.webp","assets/things/croissant.webp","assets/things/crown.webp","assets/things/desert-rose-crystal.webp","assets/things/dice.webp","assets/things/elephant.webp","assets/things/emoji-1f40d.webp","assets/things/emoji-1f41a.webp","assets/things/emoji-1f41c.webp","assets/things/emoji-1f435.webp","assets/things/emoji-1f4c5.webp","assets/things/emoji-1f4e3.webp","assets/things/emoji-1f4f9.webp","assets/things/emoji-1f52a.webp","assets/things/emoji-1f9e6.webp","assets/things/emoji-1f9f2.webp","assets/things/emoji-26bd.webp","assets/things/emoji-2712-fe0f.webp","assets/things/fern.webp","assets/things/fiddler-crab.webp","assets/things/filter-coffee.webp","assets/things/flamingo.webp","assets/things/flying-squirrel.webp","assets/things/frog.webp","assets/things/ghost.webp","assets/things/giraffe.webp","assets/things/globe.webp","assets/things/hamburger.webp","assets/things/hammer.webp","assets/things/hedgehog.webp","assets/things/helicopter.webp","assets/things/hot-air-balloon.webp","assets/things/hourglass.webp","assets/things/ice-cream-box.webp","assets/things/inline-roller-skate.webp","assets/things/instant-ramen-brick.webp","assets/things/jeweled-egg.webp","assets/things/jigsaw-puzzle-1.webp","assets/things/kite.webp","assets/things/ladybug.webp","assets/things/levitating-lantern.webp","assets/things/light-bulb.webp","assets/things/lighthouse.webp","assets/things/lion.webp","assets/things/magnifying-glass.webp","assets/things/molten-lava-chocolate-cake.webp","assets/things/monocle-1.webp","assets/things/motorcycle.webp","assets/things/motorsport-trophy.webp","assets/things/octopus.webp","assets/things/orange-juice.webp","assets/things/owl.webp","assets/things/paintbrush.webp","assets/things/panda.webp","assets/things/peanut.webp","assets/things/pencil.webp","assets/things/penguin.webp","assets/things/piano.webp","assets/things/pig.webp","assets/things/pineapple.webp","assets/things/pizza.webp","assets/things/popcorn.webp","assets/things/potato-masher.webp","assets/things/potions-book.webp","assets/things/pumpkin.webp","assets/things/quaker-parrot.webp","assets/things/racehorse.webp","assets/things/radio-transmitter.webp","assets/things/red-fox.webp","assets/things/retro-computer-mouse.webp","assets/things/rocket.webp","assets/things/rotary-phone.webp","assets/things/rubber-duck.webp","assets/things/sailboat.webp","assets/things/satellite-dish.webp","assets/things/saxophone.webp","assets/things/scissors.webp","assets/things/scottish-fold.webp","assets/things/seahorse.webp","assets/things/seesaw.webp","assets/things/shorts.webp","assets/things/silver-medal-2.webp","assets/things/skateboard.webp","assets/things/sliced-onion.webp","assets/things/snail.webp","assets/things/snowflake-ornament.webp","assets/things/snowman.webp","assets/things/sunflower.webp","assets/things/sunglasses.webp","assets/things/swan-boat.webp","assets/things/teddy-bear.webp","assets/things/television.webp","assets/things/tennis-racket.webp","assets/things/tent.webp","assets/things/top-hat.webp","assets/things/tractor.webp","assets/things/tulip.webp","assets/things/typewriter.webp","assets/things/umbrella-kpw0ub.webp","assets/things/unboxing-gift.webp","assets/things/violin.webp","assets/things/watering-can.webp","assets/things/watermelon.webp","assets/things/wild-berry.webp","assets/things/wind-spinner.webp","assets/things/wired-headphones.webp","assets/things/world-war-1-airship.webp","assets/things/wrench-basic.webp","assets/things/zebra.webp"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE).then((cache) => cache.addAll(CORE_FILES))
      .then(() => caches.open(IMAGES))
      .then((cache) => Promise.all(IMAGE_FILES.map((url) =>
        cache.match(url).then((hit) => hit || cache.add(url).catch(() => {}))
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((k) => k.startsWith('memo-') && k !== CORE && k !== IMAGES)
        .map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok && url.pathname.includes('/assets/things/')) {
        const copy = res.clone();
        caches.open(IMAGES).then((cache) => cache.put(req, copy));
      }
      return res;
    }))
  );
});
