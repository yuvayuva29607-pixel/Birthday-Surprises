const page = document.getElementById("page");
const heading = document.getElementById("heading");
const content = document.getElementById("content");
const video = document.getElementById("bgVideo");

const PASSWORD = "1229";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxE8SxTCL_jfO5kluZKATVyGtS6yqrPpgOLzWYE8FUr13ZFguAL-7t8lsT98nZaySHyAw/exec";

const questions = [
  "Yenna pathi nee yenna nenaikkura, Un life la enakku evlo mukkiyamaana idam kuduthu erukka? ❤️",
  "Yennaikkachum yennala dhaa 2 years back oo life erundha oru nalla friendship onna vittu poiduchinu nenachi erukkiya😥",
  "Namma four years friendship-la unakku en kooda erundha romba special-aa theriyura vishayam or memmory enna? 🥰",
  "Naa pannuradhu yedhachum onakku pudikkama erundhu erukka? 💙",
  "Enkitta nee solla ninaikkura oru vishayam enna? 💌"
];

const questionPhotos = [
  "photo1.jpg",
  "photo2.jpg",
  "photo3.jpg",
  "photo4.jpg",
  "photo5.jpg"
];

const polaroidPhotos = [
  "polaroid1.jpg",
  "polaroid2.jpg",
  "polaroid3.jpg",
  "polaroid4.jpg",
  "polaroid5.jpg",
  "polaroid6.jpg",
  "polaroid7.jpg",
  "polaroid8.jpg",
  "polaroid9.jpg",
  "polaroid10.jpg",
  "polaroid11.jpg",
  "polaroid12.jpg",
  "polaroid13.jpg",
  "polaroid14.jpg",
  "polaroid15.jpg",
  "polaroid16.jpg",
  "polaroid17.jpg",
  "polaroid18.jpg",
  "polaroid19.jpg"
];

let questionIndex = 0;
let answers = [];
let enteredPassword = "";

/* PASSWORD SCREEN */

function start() {
  document.body.classList.remove("letter-mode", "gift-video-mode");

  video.pause();
  video.muted = true;

  try {
    video.currentTime = 0;
  } catch (error) {
    console.log("Video reset:", error);
  }

  questionIndex = 0;
  answers = [];
  enteredPassword = "";

  heading.textContent = "";

  content.innerHTML = `
    <div class="password-screen">
      <h2>💙 A Special Surprise 💙</h2>
      <p>Enter the secret password</p>

      <div class="password-display" id="passwordDisplay">
        ____
      </div>

      <div class="number-pad">
        <button onclick="pressNumber('1')">1</button>
        <button onclick="pressNumber('2')">2</button>
        <button onclick="pressNumber('3')">3</button>

        <button onclick="pressNumber('4')">4</button>
        <button onclick="pressNumber('5')">5</button>
        <button onclick="pressNumber('6')">6</button>

        <button onclick="pressNumber('7')">7</button>
        <button onclick="pressNumber('8')">8</button>
        <button onclick="pressNumber('9')">9</button>

        <span></span>
        <button onclick="pressNumber('0')">0</button>
        <span></span>
      </div>

      <button onclick="clearPassword()">Clear</button>
      <button onclick="checkPassword()">Unlock ❤️</button>

      <p id="passwordMessage"></p>
    </div>
  `;
}

function pressNumber(number) {
  if (enteredPassword.length >= 4) return;

  enteredPassword += number;

  document.getElementById("passwordDisplay").textContent =
    "●".repeat(enteredPassword.length) +
    "_".repeat(4 - enteredPassword.length);

  document.getElementById("passwordMessage").textContent = "";
}

function clearPassword() {
  enteredPassword = "";

  document.getElementById("passwordDisplay").textContent = "____";
  document.getElementById("passwordMessage").textContent = "";
}

function checkPassword() {
  if (enteredPassword === PASSWORD) {
    enteredPassword = "";
    showWelcome();
  } else {
    clearPassword();

    document.getElementById("passwordMessage").textContent =
      "Wrong password! Try again 💙";
  }
}

/* WELCOME SCREEN */

function showWelcome() {
  document.body.classList.remove("letter-mode", "gift-video-mode");

  heading.textContent = "";

  content.innerHTML = `
    <div class="welcome-screen">

      <h1>Happy Birthday My Dear💙</h1>

      <p>You're one of the most special person in my life!</p>

      <img
        src="welcome-teddy.png"
        class="welcome-teddy"
        alt="Infinity teddy"
      >

      <button onclick="showCake()">
        Let's Celebrate 🎂
      </button>

    </div>
  `;
}

/* CAKE */

function showCake() {
  heading.textContent = "A Special Cake for You, Moni! 💙";

  content.innerHTML = `
    <div class="cake-area">
      <div class="cake">
        <div class="cake-bottom"></div>
        <div class="cake-middle"></div>
        <div class="cake-top"></div>

        <div class="cake-decoration">
          ✨ 💙 ✨
        </div>

        <div class="candle">
          <div class="flame" id="flame"></div>
        </div>
      </div>
    </div>

    <p class="message" id="cakeMessage">
      First, blow the candle! 🕯️
    </p>

    <button id="cakeButton" onclick="blowCandle()">
      Blow the Candle 🌬️
    </button>
  `;
}

function blowCandle() {
  const flame = document.getElementById("flame");
  const button = document.getElementById("cakeButton");
  const message = document.getElementById("cakeMessage");

  if (!flame || !button) return;

  flame.classList.add("off");

  message.textContent = "Yay! Happy Birthday Moni! 💙🎂";
  button.textContent = "Continue 💙";

  button.onclick = function () {
    questionIndex = 0;
    showQuestion();
  };
}

/* QUESTIONS */

function showQuestion() {
  heading.textContent = "A Few Memories 💙";

  content.innerHTML = `
    <div class="question-screen">

      <h2>${questions[questionIndex]}</h2>

      <input
        id="answerInput"
        type="text"
        placeholder="Un answer sollu..."
      >

      <button onclick="submitAnswer()">
        Submit ❤️
      </button>

    </div>
  `;

  document.getElementById("answerInput")
    .addEventListener("keydown", function (event) {
      if (event.key === "Enter") submitAnswer();
    });
}

/* SAVE ANSWERS TO GOOGLE SHEET */

async function submitAnswer() {
  const answerInput = document.getElementById("answerInput");
  const answer = answerInput.value.trim();

  if (!answer) {
    alert("Un answer type pannu 💙");
    return;
  }

  answers[questionIndex] = answer;

  if (questionIndex === questions.length - 1) {
    const button = document.querySelector(".question-screen button");

    button.disabled = true;
    button.textContent = "Saving your answers... 💙";

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
          q1: answers[0],
          q2: answers[1],
          q3: answers[2],
          q4: answers[3],
          q5: answers[4]
        })
      });
    } catch (error) {
      console.error("Answer submission error:", error);
      alert("Answer send aagala. Internet connection check pannu.");

      button.disabled = false;
      button.textContent = "Submit ❤️";
      return;
    }
  }

  showQuestionPhoto();
}

/* QUESTION PHOTOS */

function showQuestionPhoto() {
  heading.textContent = "";

  content.innerHTML = `
    <div class="memory-photo-screen" id="memoryScreen">

      <img
        src="${questionPhotos[questionIndex]}"
        alt="Our memory"
      >

      <div class="swipe-hint">
        Swipe left to continue 💙
      </div>

    </div>
  `;

  const screen = document.getElementById("memoryScreen");

  let startX = 0;
  let startY = 0;

  screen.addEventListener("touchstart", function (event) {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  }, { passive: true });

  screen.addEventListener("touchend", function (event) {
    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;

    const diffX = startX - endX;
    const diffY = startY - endY;

    if (diffX > 50 && Math.abs(diffX) > Math.abs(diffY)) {
      nextQuestionPhoto();
    }
  }, { passive: true });

  /* LAPTOP MOUSE SWIPE */

  let mouseStartX = 0;

  screen.addEventListener("mousedown", function (event) {
    mouseStartX = event.clientX;
  });

  screen.addEventListener("mouseup", function (event) {
    const diffX = mouseStartX - event.clientX;

    if (diffX > 50) {
      nextQuestionPhoto();
    }
  });
}

function nextQuestionPhoto() {
  questionIndex++;

  if (questionIndex < questions.length) {
    showQuestion();
  } else {
    showGallery();
  }
}

/* 19 POLAROID PHOTOS */

function showGallery() {
  heading.textContent = "";

  const cards = polaroidPhotos.map((photo, index) => `
    <div class="polaroid">
      <img
        src="${photo}"
        alt="Friendship memory ${index + 1}"
      >
      <p>Our Memory 💙</p>
    </div>
  `).join("");

  content.innerHTML = `
    <div class="gallery-screen">

      <h2 class="gallery-title">
        Our Beautiful Memories 💙
      </h2>

      <div class="photo-string"></div>

      <div class="gallery-track" id="galleryTrack">
        ${cards}
      </div>

      <p class="small-text">
        Swipe left or right to see our memories ✨
      </p>

      <button onclick="showGift()">
        Continue 💙
      </button>

    </div>
  `;
}

/* GIFT BOX BEFORE ENVELOPE */

function showGift() {
  document.body.classList.remove("letter-mode", "gift-video-mode");

  video.pause();
  video.muted = true;

  try {
    video.currentTime = 0;
  } catch (error) {
    console.log("Video reset:", error);
  }

  heading.textContent = "";

  content.innerHTML = `
    <div class="gift-screen">

      <p class="gift-instruction">
        Indha vachikko 💙💋
      </p>

      <div class="gift" onclick="openGiftVideo()">
        🎁
      </div>

      <p>Tap the gift box to open it! ✨</p>

    </div>
  `;
}

/* OPEN GIFT AND PLAY VIDEO */

function openGiftVideo() {
  document.body.classList.add("gift-video-mode");
  document.body.classList.remove("letter-mode");

  heading.textContent = "";

  content.innerHTML = `
    <div class="video-controls">
      <button id="soundButton" onclick="enableGiftSound()">
        Enable Video Sound 🎵
      </button>
    </div>
  `;

  video.pause();
  video.loop = false;
  video.muted = false;

  try {
    video.currentTime = 0;
  } catch (error) {
    console.log("Video position reset:", error);
  }

  const playPromise = video.play();

  if (playPromise !== undefined) {
    playPromise.catch(function () {
      video.muted = true;

      const soundButton = document.getElementById("soundButton");

      if (soundButton) {
        soundButton.textContent = "Tap to Enable Sound 🎵";
      }

      video.play().catch(function (error) {
        console.log("Video playback error:", error);
      });
    });
  }
}

function enableGiftSound() {
  video.muted = false;

  video.play().catch(function () {
    alert("Tap the sound button once more to enable sound.");
  });

  const button = document.getElementById("soundButton");

  if (button) {
    button.textContent = "Sound Enabled 🎵";
  }
}

/* WHEN VIDEO ENDS, GO TO ENVELOPE PAGE */

video.addEventListener("ended", function () {
  video.pause();

  document.body.classList.remove("gift-video-mode");

  showEnvelopePage();
});

/* ENVELOPE PAGE */

function showEnvelopePage() {
  heading.textContent = "";

  content.innerHTML = `
    <div class="envelope-screen">

      <h2>One More Surprise for You 💙</h2>

      <div class="envelope" onclick="openLetter()">
        💌
      </div>

      <p>Tap the envelope to open it ❤️</p>

    </div>
  `;
}

/* LETTER */

function openLetter() {
  document.body.classList.add("letter-mode");
  document.body.classList.remove("gift-video-mode");

  video.pause();
  video.muted = true;

  heading.textContent = "";

  content.innerHTML = `
    <div class="letter-screen">

      <div class="letter-paper">

        <h2>A Little Letter for You, Moni 💙</h2>

        <div class="letter-text" id="letterText">
Chelloww... 💙

Oru vishayam sollava...

Naa periyaa introvert nu onakku therium adhanala dhan
indha letter😁

Unna en life-la eppo meet pannen,
eppo ivlo close aana,
eppo nee ivlo mukkiyamaana nu enakke theriyala💖

Aana onnu mattum theriyum...
Nee en life-la vandhadhu enakku kidaicha
oru azhagaana gift😍

Sila per namma life-la just oru part-aa mattum erukkama
Avanga namma life-oda oru azhagaana memory-aa maariduvaanga.
Enakku nee appadithaan♾

Namma friendship start aagi four years agapodhu
Indha four years-la evlo memories,
silly talks, sirippu, sandaigal,
chinna chinna happiness nu sollitte pogalaam😊

Sometimes namma old conversations paakkumbodhu,
andha moments ellam thirumba nyabagam varum.
Innum andha maari neraya memories create pannanum pola irukkum💙

Namba tution la cut adichittu onga amma kadaikku poradhuuu
yen crush pakkuradhu, thambi ya pakkuradhu, super market poi
jimjam saapduradhuu. Yevlo jolly aa erundhuchii. Nee andha
tution aala dhan yen uda ivlo close ana..

Unakku theriyuma...
Sila neram edhuvum reason illaama kooda
namma friends nyabagam varuvaanga.
Appadi enakku nyabagam varra special person nee❣

Yen life la sila peru vandhuttu ponadhukku aprm
yarkudaium enimale close agavee kudathunu nenachaa ana epa paaru
onna kanna mudittu namburaa. Yen life la oru bestuuuuu
part aah nee erukka.

Onakku neraiyaa frds vandhuttanga namba bond apdiyee
mudunjidumonu lam nenachii erukka theriuma.

Yenakkum kovam lam varum nee vera yar kudaiyachum close aa pesunaa
especially unnodaiyaa school nanbargal. Onta pesave
kudathungura alavukku kovam varum. Aprm konjam neram
kazhichii yosippa nee yenna avungala(...) maariya erukka
apdinu nenachittu vittuduvaa.

Chinna vayasula erudhu pragadeesh thavara constant aah
yaa life la yarum frd aa erundhadhe ella. Naanaa yellartaium
poi pesuva ana yarukkumee yenna pudikkadhu ozhunga pesamattanga.
yennaku evlo value kuduthu close friend aa vachi erukkuradhu needhaan🥰

Friendship naahh yennane yenakku epa dhan theriudhuu😊

Naa idhu varaikkum oo kuda sandai pottutu pesamaa erundhadhu
ella oru vela future la apdi nadandhlum nee yenn vittutu poidadhaa..

Nee yevlo brave ana ponnunu yenakku therium
un life la onakku yevlo kastam erukkunu therium
ana nee adha yedhaium velila kamichikka matta..
ana onnnume elladha visayathukku azhudhuttu okkandhu eruppa nee..

Nee yeppavum nambala yaram purunjikkula nu nenaikkadhaa
yar purinjikittallum ellanalum adha pathi kavalai padadhaa
onga mummy purinjippanga nee explain pannamaaleee😘

Onakke therium naa yartaium pesa matta yennakku neraiyaa
frds lam ellanu ana adha nenachii lam naa feel pannadheee ella adhukku reason nee😍

Naa nenachii erukka nee hostel ponadhum yeppadium new frds
varuvanga yenna marandhuvanu ana apdiyee opposite aahh
nee hosel ponadhum dhan namba romba close anom..

yepdiooo oo frd kku dhan thanks sollanum namba pesa arambichadhukku
reason adhudhan naa oo kuda evlo close anadhukku um reason adhudhan.

Naa yen life la yaa family kku aprm yenakku romba mukkiyam
nu nenaikkura person nee..

Naa yella visayamum onta erundhu dhan kathuppa ooo kuda
erukkurappa dhan thonum life la ivlo jolly yya kuda erukkamlam polaanuu😁

Naan solla ninaikkira vishayam onnu dhaan...

Onakku yeppdi nu yenakku theriyala ana yenakku onna rommba romba 
pudikkum. Yedhachum sandai vandhalum yenta pesama mattum erukadha.
yenakku unna vitta yaaru monisha erukka😥

Aprm,
En life-la vandhadhukku thanks.
Enna purinjukittadhukkum,
ennoda happiness-la part-aa irundhadhukkum,
indha four years memories ellathukum oru periya thanks💓
Aprm naa oru introvet pro max ngura reason aalla
neraiyaa yedathula yenakku mouth aa erundhu erukka
adhukku oru periyaa thanks😁 

Aprm namba velila pogumbothu road cross pannurappa yaa kaiyyya pudichippala apalam yenakku yeppadi erukkum theriuma.💋
epdilam oru frd kku priority aa erukkanum nu yevlo aasai pattu erukka theriuma..

Aprm yennaikkumee naa mattum dhan onakku mukkiayama erukkanum first priority aa erukkanum nenachadhee ella oo life la naanu mukkiyamana person aa erukkanum nu nenachi erukka💕

Nee enakku evlo special nu
words-la explain panna mudiyadhu.
Aana indha letter padikkumbodhu
adhu konjamavathu unakku puriyanum.

Indha birthday-la naan kekkura wish...

Nee yeppvumeee happy yaa erukkanu monishaa💗
unnoda dream yelam sekkarama nadakkanum.

Oo kuda yaaru erundhalum ellanalum 
naaa yeppavumee eruppa monishaa💘

Oruvelai yaa life vera frds vndhalum oo yedatha replace
panna mudiyaadhuuu😥

Namma friendship ippadiye azhaga continue aaganum.
Un life full-aa happiness, success,
love from family and beautiful 
memories niraiya irukkanum💞

Distance may keep us apart, but you'll always have a special
place in my heart💖

Therinjo theriyamaloo yedhacum onnnaa hurt panni erundhaa
i'm very very sorry😢

Your are the best soul ever💞

Thank you for coming into my life, Monii! ❤️

Once again pirandhanal vazhthukkal my dearrrr💗

With lots of love,
Un Frienduu 💙
        </div>

        <button onclick="showThankYou()">
          Continue 💙
        </button>

      </div>
    </div>
  `;
}

/* THANK YOU PAGE */

function showThankYou() {
  document.body.classList.remove("letter-mode", "gift-video-mode");

  video.pause();
  video.muted = true;

  heading.textContent = "";

  content.innerHTML = `
    <div class="welcome-screen">

      <div class="final-teddy">🧸</div>

      <h1>Thank You, Moni! 💙</h1>

      <div class="final-message">
        Thank you for coming into my life.

        Your friendship has made my life more beautiful,
        and I'm so lucky to have you as a part of my journey. ❤️

        <br><br>

        Forever Grateful for You! ✨
      </div>

      <button onclick="showLastPage()">
        One Last Thing 💙
      </button>

    </div>
  `;
}

/* FINAL PAGE */

function showLastPage() {
  document.body.classList.remove("letter-mode", "gift-video-mode");

  video.pause();
  video.muted = true;

  heading.textContent = "";

  content.innerHTML = `
    <div class="last-page">

      <div class="last-title">
        YOU ARE MY 
      </div>

      <div class="last-time">
        11:11
      </div>

      <button onclick="start()">
        Replay 💙
      </button>

    </div>
  `;
}

/* START WEBSITE */

start();