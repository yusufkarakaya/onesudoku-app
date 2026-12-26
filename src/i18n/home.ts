/**
 * Landing page copy, per language. `HomePage.astro` renders it and builds the
 * structured data from it, so the FAQ a reader sees and the FAQPage schema a
 * crawler gets can never diverge.
 *
 * Mode and level names follow the localized store listings in the app repo
 * (store-assets/app-store/localized). Premium prices are quoted only in
 * English, where they are US prices; elsewhere the store shows the local one.
 *
 * `howTo.rules` is HTML (it carries <strong>); everything else is plain text.
 */
import type { Lang } from './ui';

interface HomeCopy {
  meta: { title: string; description: string };
  hero: { badge: string; headline: string; headlineAccent: string; body: string };
  screenshotAlt: string;
  schema: { description: string; features: string[] };
  trust: { label: string; sub: string }[];
  features: { title: string; sub: string; items: { title: string; body: string }[] };
  inside: { title: string; sub: string; points: { title: string; body: string }[] };
  howTo: { eyebrow: string; title: string; body: string; rules: string[]; link: string };
  faq: { title: string; sub: string; items: { q: string; a: string }[] };
  finalCta: { title: string; body: string };
}

const strong = (s: string) => `<strong class="text-green-950 font-semibold">${s}</strong>`;

export const home: Record<Lang, HomeCopy> = {
  en: {
    meta: {
      title: 'One Sudoku — Offline Sudoku App for iPhone & Android',
      description:
        'One Sudoku is a free sudoku app for iPhone, iPad, and Android. Play offline with no Wi‑Fi: Classic, Killer, and Rescue sudoku, one new puzzle a day, and dark mode. No account needed, ad-free with Premium.',
    },
    hero: {
      badge: 'Free on the App Store & Google Play',
      headline: 'The sudoku app.',
      headlineAccent: 'Pure and simple.',
      body: 'A free, offline sudoku app for iPhone, iPad, and Android: a few quiet minutes with one puzzle and nothing else competing for your attention. Classic, Killer, and Rescue sudoku, a new daily challenge every day, and 8,000+ puzzles with no Wi‑Fi — no account and no clutter.',
    },
    screenshotAlt:
      'The One Sudoku home screen on iPhone in dark mode, showing the Daily Challenge and the Classic, Killer, and Rescue play modes.',
    schema: {
      description:
        'A clean, free offline sudoku app for iPhone, iPad, and Android: number games with Classic, Killer, and Rescue modes, a new daily challenge every day, smart notes, and 8,000+ offline puzzles.',
      features: [
        'Classic sudoku with six difficulty levels (Easy, Medium, Hard, Expert, Master, Extreme)',
        'Killer sudoku and Rescue mode',
        'Daily challenge with streaks',
        '8,000+ offline puzzles',
        'Candidate notes, unlimited undo, auto-save',
        'Optional cloud sync with Google, Apple, or email sign-in',
        'Free to play, light and dark themes',
      ],
    },
    // Every claim here is one a visitor can verify from the store listing or by
    // opening the app — no invented ratings or download counts, which would also
    // put the structured data at risk.
    trust: [
      { label: 'Free to play', sub: 'Ad-free Premium supports updates' },
      { label: 'No account needed', sub: 'Open it and start solving' },
      { label: 'Works fully offline', sub: 'Puzzles made on your device' },
      { label: 'iPhone, iPad & Android', sub: 'Same app on every screen' },
    ],
    features: {
      title: 'Built for sudoku lovers',
      sub: 'Every detail is designed to keep you focused on what matters — solving the puzzle.',
      items: [
        { title: 'Classic, Killer & Rescue sudoku', body: 'Classic 9×9 from Easy to Extreme, Killer’s sum cages, and Rescue, where you take over a badly solved puzzle and save it.' },
        { title: 'One sudoku a day', body: 'The Daily Challenge: a fresh puzzle every day, the same for every player worldwide. Build your streak one solve at a time. Missed a day? Open the calendar and play it.' },
        { title: 'Clean design, dark mode', body: 'Light or dark, following your phone. Ads never interrupt a puzzle, and there is no forced sign-up.' },
        { title: 'Play offline, no Wi‑Fi needed', body: 'Puzzles are generated on your device. Play anywhere — on a plane, underground, or off the grid — no connection needed.' },
        { title: 'Smart solving tools', body: 'Candidate notes, unlimited undo, and auto-save. Every tool you need, and nothing you don’t.' },
        { title: 'Track your progress', body: 'Best times, win rate, and streaks across every difficulty. Sign in with Google, Apple, or email if you want it synced across your devices — entirely optional.' },
      ],
    },
    inside: {
      title: 'A look inside',
      sub: 'The same clean interface on iPhone, iPad, and Android.',
      points: [
        { title: 'Three ways to play', body: 'Classic from Easy to Extreme, Killer with its sum cages, and Rescue, where you save a puzzle someone else got wrong.' },
        { title: 'Pick up where you left off', body: 'Every puzzle auto-saves, so a game survives the phone going in your pocket.' },
        { title: 'A daily challenge', body: 'One shared puzzle a day, with a streak that only grows if you keep showing up.' },
        { title: 'Nothing you did not ask for', body: 'No ads mid-puzzle, no forced sign-up, no feed to scroll. Just the grid.' },
      ],
    },
    howTo: {
      eyebrow: 'How to play',
      title: 'The rules of sudoku, in one minute',
      body: 'Sudoku is a logic puzzle played on a 9×9 grid divided into nine 3×3 boxes. Some numbers are filled in to start — your job is to complete the rest using reasoning alone. No math required.',
      rules: [
        `Fill every ${strong('row')} with the numbers 1 to 9 — each used exactly once.`,
        `Fill every ${strong('column')} with 1 to 9 — no number may repeat.`,
        `Fill every ${strong('3×3 box')} with 1 to 9, again with no repeats.`,
        `When the whole grid is filled with no conflicts, the puzzle is solved. Use ${strong('notes')} to track candidates as you go.`,
      ],
      link: 'Learn the techniques, from Easy to Expert',
    },
    faq: {
      title: 'Frequently asked questions',
      sub: 'Everything you might want to know before you download.',
      items: [
        { q: 'Is One Sudoku free?', a: 'Yes. One Sudoku is free to download and play, with unobtrusive ads that never interrupt a puzzle. No account required.' },
        { q: 'Can I play sudoku offline, without Wi‑Fi?', a: 'Completely. Puzzles are generated on your device, so you can play anywhere — on a plane, on the subway, or with no signal at all. No internet connection is ever needed.' },
        { q: 'What game modes are there?', a: 'Three kinds of sudoku: Classic, Killer, where cages with sums replace the given numbers, and Rescue, where you take over a badly solved puzzle and fix it.' },
        { q: 'What difficulty levels are there?', a: 'Classic has six difficulty levels — Easy, Medium, Hard, Expert, Master, and Extreme — so it works for both newcomers and experienced solvers. Killer has four levels and Rescue has three.' },
        { q: 'What is the Daily Challenge?', a: 'Every day there is one fresh puzzle that is the same for every player worldwide. Solve it each day to build and keep your streak. If you miss one, you can still play it later from the calendar.' },
        { q: 'Can I play One Sudoku without ads?', a: 'Yes, with Premium. To keep the app free, the free version shows a small banner at the bottom of the screen and a short full-screen ad after every third finished puzzle — never while you are playing. You can also watch an optional video for extra hints. Premium removes every ad, and it is a small way to support One Sudoku so new puzzles and updates keep coming: $1.99 a month, $11.99 a year, or $29.99 once.' },
        { q: 'Is One Sudoku available on Android?', a: 'Yes. One Sudoku is available on the App Store for iPhone and iPad, and on Google Play for Android phones and tablets.' },
        { q: 'Does One Sudoku have a dark mode?', a: 'Yes. One Sudoku follows your phone’s light or dark appearance, and you can pin either one in Settings.' },
        { q: 'Do I need an account?', a: 'No. You can play everything as a guest, and your progress is saved on your device. Signing in with Google, Apple, or an email address is optional — it syncs your progress and streaks across your devices so nothing is lost when you switch phones.' },
      ],
    },
    finalCta: { title: 'Get the sudoku app', body: 'Download One Sudoku free for iPhone, iPad, or Android and start solving today — offline, no account required, no catch.' },
  },

  tr: {
    meta: {
      title: 'One Sudoku — İnternetsiz Sudoku Uygulaması, iPhone ve Android',
      description:
        'One Sudoku; iPhone, iPad ve Android için ücretsiz bir sudoku uygulaması. İnternetsiz, Wi‑Fi olmadan oyna: Klasik Sudoku, Killer Sudoku, Sudoku Kurtarma, her gün yeni bir Günlük Bulmaca ve koyu tema. Hesap gerekmez, Premium ile reklamsız.',
    },
    hero: {
      badge: 'App Store ve Google Play’de ücretsiz',
      headline: 'Sudoku uygulaması.',
      headlineAccent: 'Sade ve yalın.',
      body: 'iPhone, iPad ve Android için ücretsiz, internetsiz bir sudoku uygulaması: birkaç sakin dakika, tek bir bulmaca ve dikkatini dağıtacak başka hiçbir şey. Klasik, Killer ve Kurtarma modları, her gün yeni bir bulmaca ve Wi‑Fi gerektirmeyen 8.000’den fazla bulmaca. Hesapsız, karmaşasız.',
    },
    screenshotAlt:
      'iPhone’da koyu temada One Sudoku ana ekranı: Günlük Bulmaca ile Klasik, Killer ve Kurtarma modları.',
    schema: {
      description:
        'iPhone, iPad ve Android için sade, ücretsiz ve internetsiz bir sudoku uygulaması: Klasik, Killer ve Kurtarma modlarıyla sayı oyunları, her gün yeni bir Günlük Bulmaca, akıllı notlar ve 8.000’den fazla internetsiz bulmaca.',
      features: [
        'Altı zorluk seviyeli klasik sudoku (Kolay, Orta, Zor, Uzman, Usta, Ekstrem)',
        'Killer Sudoku ve Sudoku Kurtarma modu',
        'Seri tutan Günlük Bulmaca',
        '8.000’den fazla internetsiz bulmaca',
        'Kalem notları, sınırsız geri alma, otomatik kayıt',
        'Google, Apple veya e-posta ile isteğe bağlı eşitleme',
        'Ücretsiz, açık ve koyu tema',
      ],
    },
    trust: [
      { label: 'Ücretsiz', sub: 'Reklamsız Premium güncellemelere destek olur' },
      { label: 'Hesap gerekmez', sub: 'Aç ve çözmeye başla' },
      { label: 'Tamamen internetsiz', sub: 'Bulmacalar cihazında üretilir' },
      { label: 'iPhone, iPad ve Android', sub: 'Her ekranda aynı uygulama' },
    ],
    features: {
      title: 'Sudoku sevenler için',
      sub: 'Her ayrıntı, dikkatini asıl önemli olana vermen için tasarlandı: bulmacayı çözmek.',
      items: [
        { title: 'Klasik, Killer ve Kurtarma sudoku', body: 'Kolay’dan Ekstrem’e klasik 9×9, toplam kafesli Killer ve kötü çözülmüş bir bulmacayı devralıp kurtardığın Kurtarma modu.' },
        { title: 'Günde bir sudoku', body: 'Günlük Bulmaca: her gün, dünyadaki tüm oyuncular için aynı olan yeni bir bulmaca. Serini her gün bir çözümle büyüt. Bir gün mü kaçırdın? Takvimi aç ve oyna.' },
        { title: 'Sade tasarım, koyu tema', body: 'Açık ya da koyu, telefonuna göre. Reklamlar bulmacayı asla bölmez, zorunlu kayıt yok.' },
        { title: 'İnternetsiz oyna, Wi‑Fi gerekmez', body: 'Bulmacalar cihazında üretilir. Uçakta, metroda ya da çekmeyen bir yerde, bağlantı olmadan oyna.' },
        { title: 'Akıllı çözüm araçları', body: 'Kalem notları, sınırsız geri alma ve otomatik kayıt. İhtiyacın olan her şey, fazlası değil.' },
        { title: 'Gelişimini takip et', body: 'Her zorlukta en iyi süreler, kazanma oranı ve seriler. İstersen Google, Apple veya e-posta ile giriş yapıp cihazların arasında eşitle; tamamen isteğe bağlı.' },
      ],
    },
    inside: {
      title: 'İçeriden bir bakış',
      sub: 'iPhone, iPad ve Android’de aynı sade arayüz.',
      points: [
        { title: 'Üç oyun türü', body: 'Kolay’dan Ekstrem’e Klasik, toplam kafesli Killer ve başkasının yanlış çözdüğü bir bulmacayı kurtardığın Kurtarma.' },
        { title: 'Kaldığın yerden devam et', body: 'Her bulmaca otomatik kaydedilir; telefon cebe girse de oyun kaybolmaz.' },
        { title: 'Günlük bulmaca', body: 'Günde bir ortak bulmaca ve sadece her gün geldiğinde büyüyen bir seri.' },
        { title: 'İstemediğin hiçbir şey yok', body: 'Bulmaca ortasında reklam yok, zorunlu kayıt yok, kaydırılacak bir akış yok. Sadece tahta.' },
      ],
    },
    howTo: {
      eyebrow: 'Nasıl oynanır',
      title: 'Bir dakikada sudoku kuralları',
      body: 'Sudoku, dokuz adet 3×3 kutuya bölünmüş 9×9’luk bir tahtada oynanan bir mantık bulmacasıdır. Bazı sayılar baştan verilir; senin işin kalanı sadece akıl yürüterek tamamlamak. Matematik gerekmez.',
      rules: [
        `Her ${strong('satırı')} 1’den 9’a kadar sayılarla doldur; her sayı tam bir kez.`,
        `Her ${strong('sütunu')} 1’den 9’a kadar doldur; hiçbir sayı tekrar etmesin.`,
        `Her ${strong('3×3 kutuyu')} 1’den 9’a kadar doldur; yine tekrar yok.`,
        `Tahta çakışmasız dolduğunda bulmaca çözülmüştür. Olasılıkları takip etmek için ${strong('notları')} kullan.`,
      ],
      link: 'Kolay’dan Uzman’a teknikleri öğren',
    },
    faq: {
      title: 'Sıkça sorulan sorular',
      sub: 'İndirmeden önce bilmek isteyebileceğin her şey.',
      items: [
        { q: 'One Sudoku ücretsiz mi?', a: 'Evet. One Sudoku’yu indirmek ve oynamak ücretsiz; reklamlar rahatsız etmez ve bulmacayı asla bölmez. Hesap gerekmez.' },
        { q: 'Uygulama Türkçe mi?', a: 'Hayır, uygulamanın dili İngilizce. Ama sudoku sayılarla oynanır ve kurallar her dilde aynıdır; bu sitedeki Türkçe rehberler başlaman için yeterli.' },
        { q: 'İnternetsiz, Wi‑Fi olmadan sudoku oynayabilir miyim?', a: 'Tamamen. Bulmacalar cihazında üretilir; uçakta, metroda ya da hiç çekmeyen bir yerde oynayabilirsin. İnternet bağlantısı hiç gerekmez.' },
        { q: 'Hangi oyun modları var?', a: 'Üç tür sudoku: Klasik; verilen sayılar yerine toplamlı kafeslerin olduğu Killer; ve kötü çözülmüş bir bulmacayı devralıp düzelttiğin Kurtarma (uygulamada “Rescue”).' },
        { q: 'Hangi zorluk seviyeleri var?', a: 'Klasik’te altı seviye var: Kolay, Orta, Zor, Uzman, Usta ve Ekstrem. Yeni başlayanlara da deneyimlilere de uygun. Killer’da dört, Kurtarma’da üç seviye var.' },
        { q: 'Günlük Bulmaca nedir?', a: 'Her gün, dünyadaki tüm oyuncular için aynı olan yeni bir bulmaca. Serini korumak için her gün çöz. Kaçırdığın günü sonradan takvimden oynayabilirsin.' },
        { q: 'One Sudoku’yu reklamsız oynayabilir miyim?', a: 'Evet, Premium ile. Uygulamayı ücretsiz tutmak için ekranın altında küçük bir banner ve her üç bitmiş bulmacadan sonra kısa bir tam ekran reklam gösterilir; oyun sırasında asla. İstersen ekstra ipucu için video izleyebilirsin. Premium tüm reklamları kaldırır ve uygulamaya küçük bir destek olur; böylece yeni bulmacalar ve güncellemeler gelmeye devam eder. Aylık, yıllık ya da tek seferlik; bölgendeki fiyat satın almadan önce uygulamada gösterilir.' },
        { q: 'Android’de var mı?', a: 'Evet. One Sudoku iPhone ve iPad için App Store’da, Android telefon ve tabletler için Google Play’de.' },
        { q: 'One Sudoku’da koyu tema var mı?', a: 'Evet. One Sudoku telefonunun açık ya da koyu görünümünü takip eder; istersen Ayarlar’dan (uygulamada “Settings”) birini sabitleyebilirsin.' },
        { q: 'Hesap gerekiyor mu?', a: 'Hayır. Her şeyi misafir olarak oynayabilirsin; ilerlemen cihazında saklanır. Google, Apple veya e-posta ile giriş isteğe bağlıdır; ilerlemeni ve serini cihazların arasında eşitler, telefon değiştirdiğinde hiçbir şey kaybolmaz.' },
      ],
    },
    finalCta: { title: 'Sudoku uygulamasını indir', body: 'One Sudoku’yu iPhone, iPad ya da Android’e ücretsiz indir ve bugün çözmeye başla. İnternetsiz, hesap gerekmez, sürpriz yok.' },
  },

  es: {
    meta: {
      title: 'One Sudoku — App de Sudoku sin Conexión para iPhone y Android',
      description:
        'One Sudoku es una app de sudoku gratis para iPhone, iPad y Android. Juega sin conexión y sin wifi: sudoku clásico, Killer Sudoku, Rescate de Sudoku, un Reto Diario y modo oscuro. Sin cuenta y sin anuncios con Premium.',
    },
    hero: {
      badge: 'Gratis en el App Store y Google Play',
      headline: 'La app de sudoku.',
      headlineAccent: 'Simple y sin más.',
      body: 'Una app de sudoku gratis y sin conexión para iPhone, iPad y Android: unos minutos tranquilos con un solo puzle y nada más que te distraiga. Sudoku clásico, Killer y Rescate, un Reto Diario nuevo cada día y más de 8.000 puzles sin wifi. Sin cuenta y sin ruido.',
    },
    screenshotAlt:
      'La pantalla de inicio de One Sudoku en iPhone en modo oscuro, con el Reto Diario y los modos Clásico, Killer y Rescate.',
    schema: {
      description:
        'Una app de sudoku limpia, gratuita y sin conexión para iPhone, iPad y Android: juegos de números con modos Clásico, Killer y Rescate, un Reto Diario nuevo cada día, notas inteligentes y más de 8.000 puzles sin conexión.',
      features: [
        'Sudoku clásico con seis niveles (Fácil, Medio, Difícil, Experto, Maestro, Extremo)',
        'Killer Sudoku y modo Rescate',
        'Reto Diario con rachas',
        'Más de 8.000 puzles sin conexión',
        'Notas de candidatos, deshacer ilimitado, guardado automático',
        'Sincronización opcional con Google, Apple o correo',
        'Gratis, con tema claro y oscuro',
      ],
    },
    trust: [
      { label: 'Gratis', sub: 'Premium sin anuncios apoya las novedades' },
      { label: 'Sin cuenta', sub: 'Ábrela y empieza a jugar' },
      { label: 'Totalmente sin conexión', sub: 'Puzles creados en tu dispositivo' },
      { label: 'iPhone, iPad y Android', sub: 'La misma app en cada pantalla' },
    ],
    features: {
      title: 'Hecho para amantes del sudoku',
      sub: 'Cada detalle está pensado para que te centres en lo importante: resolver el puzle.',
      items: [
        { title: 'Sudoku Clásico, Killer y Rescate', body: 'Sudoku clásico de 9×9 de Fácil a Extremo, las jaulas con sumas del Killer y Rescate, donde recoges un puzle mal resuelto y lo salvas.' },
        { title: 'Un sudoku al día', body: 'El Reto Diario: un puzle nuevo cada día, el mismo para todos los jugadores del mundo. Construye tu racha día a día. ¿Te perdiste un día? Abre el calendario y juégalo.' },
        { title: 'Diseño limpio, modo oscuro', body: 'Claro u oscuro, según tu móvil. Los anuncios nunca interrumpen un puzle y no hay registro obligatorio.' },
        { title: 'Juega sin conexión, sin wifi', body: 'Los puzles se generan en tu dispositivo. Juega donde sea, en un avión, en el metro o sin cobertura.' },
        { title: 'Herramientas inteligentes', body: 'Notas de candidatos, deshacer ilimitado y guardado automático. Todo lo que necesitas y nada más.' },
        { title: 'Sigue tu progreso', body: 'Mejores tiempos, porcentaje de victorias y rachas en cada nivel. Inicia sesión con Google, Apple o correo si quieres sincronizarlo entre dispositivos; es totalmente opcional.' },
      ],
    },
    inside: {
      title: 'Un vistazo por dentro',
      sub: 'La misma interfaz limpia en iPhone, iPad y Android.',
      points: [
        { title: 'Tres formas de jugar', body: 'Clásico de Fácil a Extremo, Killer con sus jaulas de sumas y Rescate, donde salvas un puzle que otro resolvió mal.' },
        { title: 'Sigue donde lo dejaste', body: 'Cada partida se guarda sola, así que sobrevive aunque guardes el móvil en el bolsillo.' },
        { title: 'Un reto diario', body: 'Un puzle compartido al día, con una racha que solo crece si vuelves cada día.' },
        { title: 'Nada que no hayas pedido', body: 'Sin anuncios a mitad de puzle, sin registro obligatorio, sin feed infinito. Solo el tablero.' },
      ],
    },
    howTo: {
      eyebrow: 'Cómo jugar',
      title: 'Las reglas del sudoku en un minuto',
      body: 'El sudoku es un rompecabezas de lógica que se juega en una cuadrícula de 9×9 dividida en nueve cajas de 3×3. Algunos números vienen dados; tu tarea es completar el resto solo con razonamiento. No hace falta saber matemáticas.',
      rules: [
        `Rellena cada ${strong('fila')} con los números del 1 al 9, cada uno una sola vez.`,
        `Rellena cada ${strong('columna')} del 1 al 9, sin repetir ningún número.`,
        `Rellena cada ${strong('caja de 3×3')} del 1 al 9, de nuevo sin repeticiones.`,
        `Cuando toda la cuadrícula está llena sin conflictos, el puzle está resuelto. Usa las ${strong('notas')} para apuntar candidatos.`,
      ],
      link: 'Aprende las técnicas, de Fácil a Experto',
    },
    faq: {
      title: 'Preguntas frecuentes',
      sub: 'Todo lo que quizá quieras saber antes de descargarla.',
      items: [
        { q: '¿One Sudoku es gratis?', a: 'Sí. Descargar y jugar a One Sudoku es gratis, con anuncios discretos que nunca interrumpen un puzle. No necesitas cuenta.' },
        { q: '¿La app está en español?', a: 'No, la app está en inglés. Pero el sudoku se juega con números y las reglas son las mismas en cualquier idioma; las guías en español de esta web bastan para empezar.' },
        { q: '¿Puedo jugar al sudoku sin conexión, sin wifi?', a: 'Por completo. Los puzles se generan en tu dispositivo, así que puedes jugar en cualquier parte: en un avión, en el metro o sin cobertura. Nunca necesitas internet.' },
        { q: '¿Qué modos de juego hay?', a: 'Tres tipos de sudoku: Clásico; Killer, donde jaulas con sumas sustituyen a los números dados; y Rescate (“Rescue” en la app), donde recoges un puzle mal resuelto y lo arreglas.' },
        { q: '¿Qué niveles de dificultad hay?', a: 'El Clásico tiene seis niveles: Fácil, Medio, Difícil, Experto, Maestro y Extremo, así que sirve tanto para principiantes como para expertos. Killer tiene cuatro niveles y Rescate, tres.' },
        { q: '¿Qué es el Reto Diario?', a: 'Cada día hay un puzle nuevo que es el mismo para todos los jugadores del mundo. Resuélvelo cada día para construir y mantener tu racha. Si te pierdes uno, puedes jugarlo después desde el calendario.' },
        { q: '¿Puedo jugar a One Sudoku sin anuncios?', a: 'Sí, con Premium. Para seguir siendo gratis, la versión gratuita muestra un pequeño banner en la parte inferior y un breve anuncio a pantalla completa cada tres puzles terminados, nunca mientras juegas. También puedes ver un vídeo opcional para conseguir pistas extra. Premium quita todos los anuncios y es un pequeño apoyo para que sigan llegando puzles nuevos y actualizaciones: mensual, anual o pago único. El precio de tu región aparece en la app antes de comprar.' },
        { q: '¿Está disponible en Android?', a: 'Sí. One Sudoku está en el App Store para iPhone y iPad, y en Google Play para móviles y tabletas Android.' },
        { q: '¿One Sudoku tiene modo oscuro?', a: 'Sí. One Sudoku sigue el aspecto claro u oscuro de tu móvil, y puedes fijar uno de los dos en Ajustes (“Settings” en la app).' },
        { q: '¿Necesito una cuenta?', a: 'No. Puedes jugar a todo como invitado y tu progreso se guarda en tu dispositivo. Iniciar sesión con Google, Apple o correo es opcional: sincroniza tu progreso y tus rachas entre dispositivos para no perder nada al cambiar de móvil.' },
      ],
    },
    finalCta: { title: 'Descarga la app de sudoku', body: 'Descarga One Sudoku gratis para iPhone, iPad o Android y empieza hoy. Sin conexión, sin cuenta y sin trampas.' },
  },

  de: {
    meta: {
      title: 'One Sudoku — Offline Sudoku-App für iPhone & Android',
      description:
        'One Sudoku ist eine kostenlose Sudoku-App für iPhone, iPad und Android. Offline spielen, ohne Internet: klassisches Sudoku, Killer-Sudoku, Sudoku-Rettung, eine tägliche Herausforderung und Dunkelmodus. Ohne Konto, ohne Werbung mit Premium.',
    },
    hero: {
      badge: 'Kostenlos im App Store und bei Google Play',
      headline: 'Die Sudoku-App.',
      headlineAccent: 'Klar und einfach.',
      body: 'Eine kostenlose Offline-Sudoku-App für iPhone, iPad und Android: ein paar ruhige Minuten mit einem Rätsel und nichts, was dich ablenkt. Klassisches Sudoku, Killer und Rettung, jeden Tag eine neue Herausforderung und über 8.000 Rätsel ohne Internet. Ohne Konto, ohne Schnickschnack.',
    },
    screenshotAlt:
      'Der Startbildschirm von One Sudoku auf dem iPhone im Dunkelmodus mit der täglichen Herausforderung und den Modi Klassisch, Killer und Rettung.',
    schema: {
      description:
        'Eine klare, kostenlose Offline-Sudoku-App für iPhone, iPad und Android: Zahlenspiele mit den Modi Klassisch, Killer und Rettung, jeden Tag einer neuen Herausforderung, smarten Notizen und über 8.000 Rätseln offline.',
      features: [
        'Klassisches Sudoku in sechs Stufen (Leicht, Mittel, Schwer, Experte, Meister, Extrem)',
        'Killer-Sudoku und Sudoku-Rettung',
        'Tägliche Herausforderung mit Serien',
        'Über 8.000 Rätsel offline',
        'Kandidaten-Notizen, unbegrenztes Rückgängig, automatisches Speichern',
        'Optionale Synchronisierung mit Google, Apple oder E-Mail',
        'Kostenlos, helles und dunkles Design',
      ],
    },
    trust: [
      { label: 'Kostenlos', sub: 'Werbefreies Premium unterstützt Updates' },
      { label: 'Kein Konto nötig', sub: 'Öffnen und loslegen' },
      { label: 'Komplett offline', sub: 'Rätsel entstehen auf deinem Gerät' },
      { label: 'iPhone, iPad & Android', sub: 'Dieselbe App auf jedem Gerät' },
    ],
    features: {
      title: 'Für Sudoku-Fans gemacht',
      sub: 'Jedes Detail soll dich bei dem halten, worum es geht: beim Lösen.',
      items: [
        { title: 'Sudoku: Klassisch, Killer & Rettung', body: 'Klassisches 9×9 von Leicht bis Extrem, Killer mit Summenkäfigen und die Rettung, bei der du ein schlecht gelöstes Rätsel übernimmst und rettest.' },
        { title: 'Ein Sudoku am Tag', body: 'Die tägliche Herausforderung: jeden Tag ein neues Rätsel, für alle Spieler weltweit dasselbe. Bau deine Serie Tag für Tag aus. Einen Tag verpasst? Öffne den Kalender und spiel ihn nach.' },
        { title: 'Klares Design, Dunkelmodus', body: 'Hell oder dunkel, passend zu deinem Handy. Werbung unterbricht nie ein Rätsel, und es gibt keine Pflicht-Anmeldung.' },
        { title: 'Offline spielen, ohne Internet', body: 'Die Rätsel entstehen auf deinem Gerät. Spiel überall, im Flugzeug, in der U-Bahn oder im Funkloch.' },
        { title: 'Smarte Werkzeuge', body: 'Kandidaten-Notizen, unbegrenztes Rückgängig und automatisches Speichern. Alles, was du brauchst, und nichts darüber hinaus.' },
        { title: 'Verfolge deinen Fortschritt', body: 'Bestzeiten, Gewinnquote und Serien für jede Stufe. Melde dich mit Google, Apple oder E-Mail an, wenn du alles zwischen Geräten synchronisieren willst; ganz freiwillig.' },
      ],
    },
    inside: {
      title: 'Ein Blick hinein',
      sub: 'Dieselbe klare Oberfläche auf iPhone, iPad und Android.',
      points: [
        { title: 'Drei Spielarten', body: 'Klassisch von Leicht bis Extrem, Killer mit Summenkäfigen und die Rettung, bei der du ein falsch gelöstes Rätsel rettest.' },
        { title: 'Weiter, wo du aufgehört hast', body: 'Jedes Rätsel wird automatisch gespeichert, auch wenn das Handy in der Tasche verschwindet.' },
        { title: 'Eine tägliche Herausforderung', body: 'Ein gemeinsames Rätsel pro Tag und eine Serie, die nur wächst, wenn du dranbleibst.' },
        { title: 'Nichts, worum du nicht gebeten hast', body: 'Keine Werbung mitten im Rätsel, keine Pflicht-Anmeldung, kein Feed zum Scrollen. Nur das Gitter.' },
      ],
    },
    howTo: {
      eyebrow: 'Spielregeln',
      title: 'Die Sudoku-Regeln in einer Minute',
      body: 'Sudoku ist ein Logikrätsel auf einem 9×9-Gitter, das in neun 3×3-Blöcke unterteilt ist. Einige Zahlen sind vorgegeben, den Rest füllst du allein durch logisches Denken. Rechnen musst du nicht.',
      rules: [
        `Fülle jede ${strong('Zeile')} mit den Zahlen 1 bis 9, jede genau einmal.`,
        `Fülle jede ${strong('Spalte')} mit 1 bis 9, ohne Wiederholung.`,
        `Fülle jeden ${strong('3×3-Block')} mit 1 bis 9, ebenfalls ohne Wiederholung.`,
        `Ist das ganze Gitter ohne Konflikte gefüllt, ist das Rätsel gelöst. Mit ${strong('Notizen')} behältst du die Kandidaten im Blick.`,
      ],
      link: 'Die Techniken lernen, von Leicht bis Experte',
    },
    faq: {
      title: 'Häufige Fragen',
      sub: 'Alles, was du vor dem Download wissen möchtest.',
      items: [
        { q: 'Ist One Sudoku kostenlos?', a: 'Ja. One Sudoku ist kostenlos zum Laden und Spielen, mit unaufdringlicher Werbung, die nie ein Rätsel unterbricht. Ein Konto brauchst du nicht.' },
        { q: 'Gibt es die App auf Deutsch?', a: 'Nein, die App ist auf Englisch. Sudoku spielt man aber mit Zahlen, und die Regeln sind in jeder Sprache gleich; die deutschen Anleitungen auf dieser Seite reichen für den Einstieg.' },
        { q: 'Kann ich Sudoku offline spielen, ohne Internet?', a: 'Vollständig. Die Rätsel entstehen auf deinem Gerät, du kannst also überall spielen: im Flugzeug, in der U-Bahn oder ganz ohne Empfang. Eine Internetverbindung ist nie nötig.' },
        { q: 'Welche Spielmodi gibt es?', a: 'Drei Arten Sudoku: Klassisch; Killer, bei dem Käfige mit Summen die Vorgaben ersetzen; und die Rettung („Rescue“ in der App), bei der du ein schlecht gelöstes Rätsel übernimmst und reparierst.' },
        { q: 'Welche Schwierigkeitsstufen gibt es?', a: 'Klassisch hat sechs Stufen: Leicht, Mittel, Schwer, Experte, Meister und Extrem, für Einsteiger wie für erfahrene Rätsler. Killer hat vier Stufen, die Rettung drei.' },
        { q: 'Was ist die tägliche Herausforderung?', a: 'Jeden Tag gibt es ein neues Rätsel, das für alle Spieler weltweit gleich ist. Löse es täglich, um deine Serie aufzubauen und zu halten. Einen verpassten Tag kannst du später im Kalender nachspielen.' },
        { q: 'Kann ich One Sudoku ohne Werbung spielen?', a: 'Ja, mit Premium. Damit die App kostenlos bleibt, zeigt die Gratisversion ein kleines Banner am unteren Rand und nach jedem dritten gelösten Rätsel eine kurze Vollbildanzeige, nie während du spielst. Freiwillig kannst du ein Video ansehen, um zusätzliche Tipps zu bekommen. Premium entfernt alle Anzeigen und ist eine kleine Unterstützung, damit neue Rätsel und Updates weiter kommen: monatlich, jährlich oder einmalig. Den Preis für deine Region zeigt die App vor dem Kauf.' },
        { q: 'Gibt es One Sudoku für Android?', a: 'Ja. One Sudoku gibt es im App Store für iPhone und iPad und bei Google Play für Android-Smartphones und -Tablets.' },
        { q: 'Hat One Sudoku einen Dunkelmodus?', a: 'Ja. One Sudoku folgt dem hellen oder dunklen Erscheinungsbild deines Handys, und du kannst eines davon in den Einstellungen („Settings“ in der App) festlegen.' },
        { q: 'Brauche ich ein Konto?', a: 'Nein. Du kannst alles als Gast spielen, dein Fortschritt wird auf dem Gerät gespeichert. Die Anmeldung mit Google, Apple oder E-Mail ist freiwillig: Sie synchronisiert Fortschritt und Serien zwischen deinen Geräten, damit beim Handywechsel nichts verloren geht.' },
      ],
    },
    finalCta: { title: 'Hol dir die Sudoku-App', body: 'Lade One Sudoku kostenlos für iPhone, iPad oder Android und leg heute los. Offline, ohne Konto, ohne Haken.' },
  },

  fr: {
    meta: {
      title: 'One Sudoku — Application Sudoku Hors Ligne, iPhone et Android',
      description:
        'One Sudoku est une application de sudoku gratuite pour iPhone, iPad et Android. Jouez hors ligne, sans Wi‑Fi : sudoku classique, Killer Sudoku, Sauvetage de Sudoku, un Défi du jour et un mode sombre. Sans compte, sans pub avec Premium.',
    },
    hero: {
      badge: 'Gratuit sur l’App Store et Google Play',
      headline: 'L’appli de sudoku.',
      headlineAccent: 'Simple et épurée.',
      body: 'Une application de sudoku gratuite et hors ligne pour iPhone, iPad et Android : quelques minutes de calme avec une seule grille et rien d’autre pour vous distraire. Sudoku classique, Killer et Sauvetage, un nouveau défi chaque jour et plus de 8 000 grilles sans Wi‑Fi. Sans compte, sans encombrement.',
    },
    screenshotAlt:
      'L’écran d’accueil de One Sudoku sur iPhone en mode sombre, avec le Défi du jour et les modes Classique, Killer et Sauvetage.',
    schema: {
      description:
        'Une application de sudoku épurée, gratuite et hors ligne pour iPhone, iPad et Android : des jeux de chiffres avec les modes Classique, Killer et Sauvetage, un nouveau défi chaque jour, des notes intelligentes et plus de 8 000 grilles hors ligne.',
      features: [
        'Sudoku classique en six niveaux (Facile, Moyen, Difficile, Expert, Maître, Extrême)',
        'Killer Sudoku et Sauvetage de Sudoku',
        'Défi du jour avec séries',
        'Plus de 8 000 grilles hors ligne',
        'Notes de candidats, annulation illimitée, sauvegarde automatique',
        'Synchronisation facultative avec Google, Apple ou e-mail',
        'Gratuit, thèmes clair et sombre',
      ],
    },
    trust: [
      { label: 'Gratuit', sub: 'Premium sans pub, pour soutenir les mises à jour' },
      { label: 'Sans compte', sub: 'Ouvrez et jouez' },
      { label: 'Entièrement hors ligne', sub: 'Grilles créées sur l’appareil' },
      { label: 'iPhone, iPad et Android', sub: 'La même app sur chaque écran' },
    ],
    features: {
      title: 'Pensé pour les amateurs de sudoku',
      sub: 'Chaque détail vous garde concentré sur l’essentiel : résoudre la grille.',
      items: [
        { title: 'Sudoku classique, Killer et Sauvetage', body: 'Le 9×9 classique de Facile à Extrême, les cages à somme du Killer, et le Sauvetage, où vous reprenez une grille mal résolue pour la sauver.' },
        { title: 'Un sudoku par jour', body: 'Le Défi du jour : une nouvelle grille chaque jour, la même pour tous les joueurs du monde. Construisez votre série, un jour après l’autre. Un jour manqué ? Ouvrez le calendrier et jouez-le.' },
        { title: 'Design épuré, mode sombre', body: 'Clair ou sombre, selon votre téléphone. Les publicités n’interrompent jamais une grille, et aucune inscription n’est imposée.' },
        { title: 'Jouez hors ligne, sans Wi‑Fi', body: 'Les grilles sont générées sur votre appareil. Jouez partout, en avion, dans le métro ou sans réseau.' },
        { title: 'Outils de résolution', body: 'Notes de candidats, annulation illimitée et sauvegarde automatique. Tout ce qu’il faut, rien de plus.' },
        { title: 'Suivez vos progrès', body: 'Meilleurs temps, taux de victoire et séries à chaque niveau. Connectez-vous avec Google, Apple ou un e-mail pour synchroniser vos appareils ; c’est entièrement facultatif.' },
      ],
    },
    inside: {
      title: 'Un aperçu',
      sub: 'La même interface épurée sur iPhone, iPad et Android.',
      points: [
        { title: 'Trois façons de jouer', body: 'Classique de Facile à Extrême, Killer et ses cages à somme, et Sauvetage, où vous réparez une grille que quelqu’un d’autre a ratée.' },
        { title: 'Reprenez où vous en étiez', body: 'Chaque grille est sauvegardée automatiquement, même quand le téléphone retourne dans la poche.' },
        { title: 'Un défi quotidien', body: 'Une grille partagée par jour, avec une série qui ne grandit que si vous revenez.' },
        { title: 'Rien que vous n’ayez demandé', body: 'Pas de pub en pleine grille, pas d’inscription forcée, pas de fil à faire défiler. Juste la grille.' },
      ],
    },
    howTo: {
      eyebrow: 'Règles',
      title: 'Les règles du sudoku en une minute',
      body: 'Le sudoku est un casse-tête de logique sur une grille de 9×9 divisée en neuf carrés de 3×3. Certains chiffres sont donnés au départ ; à vous de compléter le reste par le seul raisonnement. Aucun calcul nécessaire.',
      rules: [
        `Remplissez chaque ${strong('ligne')} avec les chiffres de 1 à 9, chacun une seule fois.`,
        `Remplissez chaque ${strong('colonne')} de 1 à 9, sans répétition.`,
        `Remplissez chaque ${strong('carré de 3×3')} de 1 à 9, toujours sans répétition.`,
        `Quand toute la grille est remplie sans conflit, le sudoku est résolu. Utilisez les ${strong('notes')} pour suivre les candidats.`,
      ],
      link: 'Apprendre les techniques, de Facile à Expert',
    },
    faq: {
      title: 'Questions fréquentes',
      sub: 'Tout ce que vous voulez savoir avant de télécharger.',
      items: [
        { q: 'One Sudoku est-il gratuit ?', a: 'Oui. One Sudoku se télécharge et se joue gratuitement, avec des publicités discrètes qui n’interrompent jamais une grille. Aucun compte n’est nécessaire.' },
        { q: 'L’app est-elle en français ?', a: 'Non, l’app est en anglais. Mais le sudoku se joue avec des chiffres et les règles sont les mêmes dans toutes les langues ; les guides en français de ce site suffisent pour bien démarrer.' },
        { q: 'Puis-je jouer au sudoku hors ligne, sans Wi‑Fi ?', a: 'Entièrement. Les grilles sont générées sur votre appareil : vous pouvez jouer partout, en avion, dans le métro ou sans réseau. Aucune connexion n’est jamais nécessaire.' },
        { q: 'Quels sont les modes de jeu ?', a: 'Trois types de sudoku : Classique ; Killer, où des cages à somme remplacent les chiffres donnés ; et Sauvetage (« Rescue » dans l’app), où vous reprenez une grille mal résolue pour la corriger.' },
        { q: 'Quels niveaux de difficulté ?', a: 'Le mode Classique a six niveaux : Facile, Moyen, Difficile, Expert, Maître et Extrême, pour les débutants comme pour les joueurs aguerris. Killer a quatre niveaux, et Sauvetage trois.' },
        { q: 'Qu’est-ce que le Défi du jour ?', a: 'Chaque jour, une nouvelle grille, la même pour tous les joueurs du monde. Résolvez-la chaque jour pour construire et garder votre série. Un jour manqué se rattrape depuis le calendrier.' },
        { q: 'Puis-je jouer à One Sudoku sans publicité ?', a: 'Oui, avec Premium. Pour rester gratuite, la version gratuite affiche une petite bannière en bas de l’écran et une courte publicité plein écran toutes les trois grilles terminées, jamais pendant que vous jouez. Vous pouvez aussi regarder une vidéo facultative pour gagner des indices. Premium supprime toutes les publicités et c’est un petit soutien pour que les nouvelles grilles et les mises à jour continuent d’arriver : au mois, à l’année ou en achat unique. Le prix pour votre région s’affiche dans l’app avant l’achat.' },
        { q: 'One Sudoku est-il disponible sur Android ?', a: 'Oui. One Sudoku est sur l’App Store pour iPhone et iPad, et sur Google Play pour les téléphones et tablettes Android.' },
        { q: 'One Sudoku a-t-il un mode sombre ?', a: 'Oui. One Sudoku suit l’apparence claire ou sombre de votre téléphone, et vous pouvez fixer l’une ou l’autre dans les Réglages (« Settings » dans l’app).' },
        { q: 'Faut-il un compte ?', a: 'Non. Vous pouvez tout jouer en invité, et votre progression est enregistrée sur l’appareil. La connexion avec Google, Apple ou un e-mail est facultative : elle synchronise progression et séries entre vos appareils pour ne rien perdre en changeant de téléphone.' },
      ],
    },
    finalCta: { title: 'Téléchargez l’appli de sudoku', body: 'Téléchargez One Sudoku gratuitement sur iPhone, iPad ou Android et commencez dès aujourd’hui. Hors ligne, sans compte, sans piège.' },
  },
};
