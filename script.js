const currentDate = document.getElementById("current-date");

function getToday() {
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60_000;
    return new Date(now - offset).toISOString().slice(0, 10);
}

currentDate.textContent = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});

const catImage = document.getElementById("cat-image");
const newCatButton = document.getElementById("new-cat-button");

const catFallback = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="500" height="375">
    <rect width="100%" height="100%" fill="#eee9f4"/>
    <text x="50%" y="48%" text-anchor="middle" font-size="85">🐈</text>
    <text x="50%" y="72%" text-anchor="middle" font-size="22" fill="#514052">Cat temporarily hiding!</text>
</svg>
`)}`;

function loadCat() {
    newCatButton.disabled = true;
    newCatButton.textContent = "Finding a cat... ♡";
    catImage.style.opacity = "0.4";

    const imageUrl = `https://cataas.com/cat?width=900&height=675&time=${Date.now()}`;
    const newImage = new Image();

    newImage.onload = () => {
        catImage.src = newImage.src;
        catImage.style.opacity = "1";
        newCatButton.disabled = false;
        newCatButton.textContent = "Show me another cat! ♡";
    };

    newImage.onerror = () => {
        catImage.src = catFallback;
        catImage.style.opacity = "1";
        newCatButton.disabled = false;
        newCatButton.textContent = "Try another cat! ♡";
    };

    newImage.src = imageUrl;
}

loadCat();
newCatButton.addEventListener("click", loadCat);

const zodiacSelect = document.getElementById("zodiac-sign");
const horoscopeResult = document.getElementById("horoscope-result");

const horoscopeAPI = "https://zodiactimeline.com/feed.xml";
const savedSign = localStorage.getItem("karmaZodiacSign");

if (savedSign) {
    zodiacSelect.value = savedSign;
}

function getXMLValue(item, tagName) {
    const element = [...item.children].find(child => child.localName === tagName);
    return element ? element.textContent.trim() : "";
}

async function loadHoroscope(sign) {
    if (!sign) {
        horoscopeResult.textContent =
            "Select your star sign above!";
        return;
    }

    horoscopeResult.textContent = "Consulting the stars...";

    try {
        const response = await fetch(horoscopeAPI);
        if (!response.ok) {
            throw new Error("Horoscope service unavailable");
        }

        const parser = new DOMParser();
        const xml = parser.parseFromString(await response.text(), "text/xml");

        if (xml.querySelector("parsererror")) {
            throw new Error("Could not read horoscope data");
        }

        const items = [...xml.getElementsByTagName("item")];
        const today = getToday();
        const horoscope = items.find(item => {
            return getXMLValue(item, "sign") === sign &&
                getXMLValue(item, "date") === today;
        });

        if (!horoscope) {
            throw new Error("Today's horoscope wasn't found");
        }

        const description = getXMLValue(horoscope, "description");
        const heading = document.createElement("h3");
        heading.textContent = sign[0].toUpperCase() + sign.slice(1);
        const reading = document.createElement("p");
        reading.textContent = description;

        horoscopeResult.replaceChildren(heading, reading);
    } catch (error) {
        console.error("Horoscope error:", error);
        horoscopeResult.textContent =
            "The stars are being a little mysterious today. Please try again later!";
    }
}

zodiacSelect.addEventListener("change", () => {
    const sign = zodiacSelect.value;
    localStorage.setItem("karmaZodiacSign", sign);
    loadHoroscope(sign);
});

if (savedSign) {
    loadHoroscope(savedSign);
}


const taylorSongs = [
    { title: "Tim McGraw", album: "Taylor Swift" },
    { title: "Picture To Burn", album: "Taylor Swift" },
    { title: "Teardrops On My Guitar", album: "Taylor Swift" },
    { title: "A Place in this World", album: "Taylor Swift" },
    { title: "Cold As You", album: "Taylor Swift" },
    { title: "The Outside", album: "Taylor Swift" },
    { title: "Tied Together with a Smile", album: "Taylor Swift" },
    { title: "Stay Beautiful", album: "Taylor Swift" },
    { title: "Should've Said No", album: "Taylor Swift" },
    { title: "Mary's Song (Oh My My My)", album: "Taylor Swift" },
    { title: "Our Song", album: "Taylor Swift" },
    { title: "I'm Only Me When I'm With You", album: "Taylor Swift" },
    { title: "Invisible", album: "Taylor Swift" },
    { title: "A Perfectly Good Heart", album: "Taylor Swift" },

    { title: "Fearless", album: "Fearless" },
    { title: "Fifteen", album: "Fearless" },
    { title: "Love Story", album: "Fearless" },
    { title: "Hey Stephen", album: "Fearless" },
    { title: "White Horse", album: "Fearless" },
    { title: "You Belong With Me", album: "Fearless" },
    { title: "Breathe", album: "Fearless" },
    { title: "Tell Me Why", album: "Fearless" },
    { title: "You're Not Sorry", album: "Fearless" },
    { title: "The Way I Loved You", album: "Fearless" },
    { title: "Forever & Always", album: "Fearless" },
    { title: "The Best Day", album: "Fearless" },
    { title: "Change", album: "Fearless" },
    { title: "Jump Then Fall", album: "Fearless" },
    { title: "Untouchable", album: "Fearless" },
    { title: "Come In With The Rain", album: "Fearless" },
    { title: "Superstar", album: "Fearless" },
    { title: "The Other Side Of The Door", album: "Fearless" },
    { title: "Today Was A Fairytale", album: "Fearless" },
    { title: "You All Over Me", album: "Fearless" },
    { title: "Mr. Perfectly Fine", album: "Fearless" },
    { title: "We Were Happy", album: "Fearless" },
    { title: "That's When", album: "Fearless" },
    { title: "Don't You", album: "Fearless" },
    { title: "Bye Bye Baby", album: "Fearless" },

    { title: "Mine", album: "Speak Now" },
    { title: "Sparks Fly", album: "Speak Now" },
    { title: "Back To December", album: "Speak Now" },
    { title: "Speak Now", album: "Speak Now" },
    { title: "Dear John", album: "Speak Now" },
    { title: "Mean", album: "Speak Now" },
    { title: "The Story of Us", album: "Speak Now" },
    { title: "Never Grow Up", album: "Speak Now" },
    { title: "Enchanted", album: "Speak Now" },
    { title: "Better Than Revenge", album: "Speak Now" },
    { title: "Innocent", album: "Speak Now" },
    { title: "Haunted", album: "Speak Now" },
    { title: "Last Kiss", album: "Speak Now" },
    { title: "Long Live", album: "Speak Now" },
    { title: "Ours", album: "Speak Now" },
    { title: "Superman", album: "Speak Now" },
    { title: "Electric Touch", album: "Speak Now" },
    { title: "When Emma Falls in Love", album: "Speak Now" },
    { title: "I Can See You", album: "Speak Now" },
    { title: "Castles Crumbling", album: "Speak Now" },
    { title: "Foolish One", album: "Speak Now" },
    { title: "Timeless", album: "Speak Now (Taylor's Version)" },

    { title: "State Of Grace", album: "Red" },
    { title: "Red", album: "Red" },
    { title: "Treacherous", album: "Red" },
    { title: "I Knew You Were Trouble", album: "Red" },
    { title: "All Too Well", album: "Red" },
    { title: "22", album: "Red" },
    { title: "I Almost Do", album: "Red" },
    { title: "We Are Never Ever Getting Back Together", album: "Red" },
    { title: "Stay Stay Stay", album: "Red" },
    { title: "The Last Time", album: "Red" },
    { title: "Holy Ground", album: "Red" },
    { title: "Sad Beautiful Tragic", album: "Red" },
    { title: "The Lucky One", album: "Red" },
    { title: "Everything Has Changed", album: "Red" },
    { title: "Starlight", album: "Red" },
    { title: "Begin Again", album: "Red" },
    { title: "The Moment I Knew", album: "Red" },
    { title: "Come Back... Be Here", album: "Red" },
    { title: "Girl At Home", album: "Red" },
    { title: "Better Man", album: "Red" },
    { title: "Nothing New", album: "Red" },
    { title: "Babe", album: "Red" },
    { title: "Message In A Bottle", album: "Red (Taylor's Version)" },
    { title: "I Bet You Think About Me", album: "Red (Taylor's Version)" },
    { title: "Forever Winter", album: "Red (Taylor's Version)" },
    { title: "Run", album: "Red (Taylor's Version)" },
    { title: "The Very First Night", album: "Red (Taylor's Version)" },
    { title: "All Too Well (10 Minute Version)", album: "Red" },

    { title: "Welcome To New York", album: "1989" },
    { title: "Blank Space", album: "1989" },
    { title: "Style", album: "1989" },
    { title: "Out Of The Woods", album: "1989" },
    { title: "All You Had To Do Was Stay", album: "1989" },
    { title: "Shake It Off", album: "1989" },
    { title: "I Wish You Would", album: "1989" },
    { title: "Bad Blood", album: "1989" },
    { title: "Wildest Dreams", album: "1989" },
    { title: "How You Get The Girl", album: "1989" },
    { title: "This Love", album: "1989" },
    { title: "I Know Places", album: "1989" },
    { title: "Clean", album: "1989" },
    { title: "Wonderland", album: "1989" },
    { title: "You Are In Love", album: "1989" },
    { title: "New Romantics", album: "1989" },
    { title: "Slut!", album: "1989" },
    { title: "Say Don't Go", album: "1989" },
    { title: "Now That We Don't Talk", album: "1989" },
    { title: "Suburban Legends", album: "1989" },
    { title: "Is It Over Now?", album: "1989" },

    { title: "...Ready For It?", album: "reputation" },
    { title: "End Game", album: "reputation" },
    { title: "I Did Something Bad", album: "reputation" },
    { title: "Don't Blame Me", album: "reputation" },
    { title: "Delicate", album: "reputation" },
    { title: "Look What You Made Me Do", album: "reputation" },
    { title: "So It Goes...", album: "reputation" },
    { title: "Gorgeous", album: "reputation" },
    { title: "Getaway Car", album: "reputation" },
    { title: "King Of My Heart", album: "reputation" },
    { title: "Dancing With Our Hands Tied", album: "reputation" },
    { title: "Dress", album: "reputation" },
    { title: "This Is Why We Can't Have Nice Things", album: "reputation" },
    { title: "Call It What You Want", album: "reputation" },
    { title: "New Year's Day", album: "reputation" },

    { title: "I Forgot That You Existed", album: "Lover" },
    { title: "Cruel Summer", album: "Lover" },
    { title: "Lover", album: "Lover" },
    { title: "The Man", album: "Lover" },
    { title: "The Archer", album: "Lover" },
    { title: "I Think He Knows", album: "Lover" },
    { title: "Miss Americana & The Heartbreak Prince", album: "Lover" },
    { title: "Paper Rings", album: "Lover" },
    { title: "Cornelia Street", album: "Lover" },
    { title: "Death By A Thousand Cuts", album: "Lover" },
    { title: "London Boy", album: "Lover" },
    { title: "Soon You'll Get Better", album: "Lover" },
    { title: "False God", album: "Lover" },
    { title: "You Need To Calm Down", album: "Lover" },
    { title: "Afterglow", album: "Lover" },
    { title: "ME!", album: "Lover" },
    { title: "It's Nice To Have A Friend", album: "Lover" },
    { title: "Daylight", album: "Lover" },
    
    { title: "the 1", album: "folklore" },
    { title: "cardigan", album: "folklore" },
    { title: "the last great american dynasty", album: "folklore" },
    { title: "exile", album: "folklore" },
    { title: "my tears ricochet", album: "folklore" },
    { title: "mirrorball", album: "folklore" },
    { title: "seven", album: "folklore" },
    { title: "august", album: "folklore" },
    { title: "this is me trying", album: "folklore" },
    { title: "illicit affairs", album: "folklore" },
    { title: "invisile string", album: "folklore" },
    { title: "mad woman", album: "folklore" },
    { title: "epiphany", album: "folklore" },
    { title: "betty", album: "folklore" },
    { title: "peace", album: "folklore" },
    { title: "hoax", album: "folklore" },
    { title: "the lakes", album: "folklore" },

    { title: "willow", album: "evermore" },
    { title: "champagne problems", album: "evermore" },
    { title: "gold rush", album: "evermore" },
    { title: "'tis the damn season", album: "evermore" },
    { title: "tolerate it", album: "evermore" },
    { title: "no body, no crime", album: "evermore" },
    { title: "happiness", album: "evermore" },
    { title: "dorothea", album: "evermore" },
    { title: "coney island", album: "evermore" },
    { title: "ivy", album: "evermore" },
    { title: "cowboy like me", album: "evermore" },
    { title: "long story short", album: "evermore" },
    { title: "marjorie", album: "evermore" },
    { title: "closure", album: "evermore" },
    { title: "evermore", album: "evermore" },
    { title: "right where you left me", album: "evermore" },
    { title: "it's time to go", album: "evermore" },

    { title: "Lavender Haze", album: "Midnights" },
    { title: "Maroon", album: "Midnights" },
    { title: "Anti-Hero", album: "Midnights" },
    { title: "Snow On The Beach", album: "Midnights" },
    { title: "You're On Your Own, Kid", album: "Midnights" },
    { title: "Midnight Rain", album: "Midnights" },
    { title: "Question...?", album: "Midnights" },
    { title: "Vigilante Shit", album: "Midnights" },
    { title: "Bejeweled", album: "Midnights" },
    { title: "Labyrinth", album: "Midnights" },
    { title: "Karma", album: "Midnights" },
    { title: "Sweet Nothing", album: "Midnights" },
    { title: "Mastermind", album: "Midnights" },
    { title: "The Great War", album: "Midnights" },
    { title: "Bigger Than The Whole Sky", album: "Midnights" },
    { title: "Paris", album: "Midnights" },
    { title: "High Infidelity", album: "Midnights" },
    { title: "Glitch", album: "Midnights" },
    { title: "Would've, Could've Should've", album: "Midnights" },
    { title: "Dear Reader", album: "Midnights" },
    { title: "Hits Different", album: "Midnights" },
    { title: "You're Losing Me", album: "Midnights" },
    
    { title: "Fortnight", album: "The Tortured Poets Department" },
    { title: "The Tortured Poets Department", album: "The Tortured Poets Department" },
    { title: "My Boy Only Breaks His Favourite Toys", album: "The Tortured Poets Department" },
    { title: "Down Bad", album: "The Tortured Poets Department" },
    { title: "So Long, London", album: "The Tortured Poets Department" },
    { title: "But Daddy I Love Him", album: "The Tortured Poets Department" },
    { title: "Fresh Out The Slammer", album: "The Tortured Poets Department" },
    { title: "Florida!!!", album: "The Tortured Poets Department" },
    { title: "Guilty as Sin?", album: "The Tortured Poets Department" },
    { title: "Who's Afraid of Little Old Me?", album: "The Tortured Poets Department" },
    { title: "I Can Fix Him (No Really I Can)", album: "The Tortured Poets Department" },
    { title: "loml", album: "The Tortured Poets Department" },
    { title: "I Can Do It With a Broken Heart", album: "The Tortured Poets Department" },
    { title: "The Smallest Man Who Ever Lived", album: "The Tortured Poets Department" },
    { title: "The Alchemy", album: "The Tortured Poets Department" },
    { title: "Clara Bow", album: "The Tortured Poets Department" },
    { title: "The Black Dog", album: "The Tortured Poets Department" },
    { title: "imgonnagetyouback", album: "The Tortured Poets Department" },
    { title: "The Albatross", album: "The Tortured Poets Department" },
    { title: "Chloe or Sam or Sophia or Marcus", album: "The Tortured Poets Department" },
    { title: "How Did It End?", album: "The Tortured Poets Department" },
    { title: "I Hate It Here", album: "The Tortured Poets Department" },
    { title: "thanK you aIMee", album: "The Tortured Poets Department" },
    { title: "I Look in People's Windows", album: "The Tortured Poets Department" },
    { title: "The Prophecy", album: "The Tortured Poets Department" },
    { title: "Cassandra", album: "The Tortured Poets Department" },
    { title: "Peter", album: "The Tortured Poets Department" },
    { title: "The Bolter", album: "The Tortured Poets Department" },
    { title: "Robin", album: "The Tortured Poets Department" },
    { title: "The Manuscript", album: "The Tortured Poets Department" },

    { title: "The Fate of Ophelia", album: "The Life of a Showgirl" },
    { title: "Elizabeth Taylor", album: "The Life of a Showgirl" },
    { title: "Opalite", album: "The Life of a Showgirl" },
    { title: "Father Figure", album: "The Life of a Showgirl" },
    { title: "Ruin The Friendship", album: "The Life of a Showgirl" },
    { title: "Actually Romantic", album: "The Life of a Showgirl" },
    { title: "Wi$h Li$t", album: "The Life of a Showgirl" },
    { title: "Wood", album: "The Life of a Showgirl" },
    { title: "CANCELLED!", album: "The Life of a Showgirl" },
    { title: "Honey", album: "The Life of a Showgirl" },
    { title: "The Life of a Showgirl", album: "The Life of a Showgirl" },
    { title: "Patient Zero", album: "The Life of a Showgirl" },
    { title: "Cleveland!", album: "The Life of a Showgirl" },
    { title: "Pink Clouding", album: "The Life of a Showgirl" },
    { title: "Babylon", album: "The Life of a Showgirl" },
];

function getDailySong() {
    const date = getToday();
    const dateNumber = Number(date.replaceAll("-", ""));
    return taylorSongs[dateNumber % taylorSongs.length];
}

function loadTaylorSong() {
    const song = getDailySong();
    const titleElement = document.getElementById("song-title");
    const albumElement = document.getElementById("song-album");
    const linkElement = document.getElementById("song-link");

    titleElement.textContent = song.title;
    albumElement.textContent = song.album;
    linkElement.href = `https://open.spotify.com/search/${encodeURIComponent(`Taylor Swift ${song.title}`)}`;
}

loadTaylorSong();
