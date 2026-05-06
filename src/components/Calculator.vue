<script setup>
import { ref, computed } from 'vue'

/*
    this is the full bible data for the calculator.
    I gave each one an id just to keep things cleaner and easier to loop through later
    each object has:
    - id
    - title
    - chapters
    - read soeed
    - brief  description
*/

// readSpeed categories:
// Very Fast, Fast, Medium, Long, Very Long

const books = [
    { id: 1, title: "Genesis", chapters: 50, description: "The beginning of creation and God's covenant with humanity.", readSpeed: "Very Long" },
    { id: 2, title: "Exodus", chapters: 40, description: "God delivers Israel from Egypt and gives His Law.", readSpeed: "Very Long" },
    { id: 3, title: "Leviticus", chapters: 27, description: "Instructions for worship, sacrifice, and holiness.", readSpeed: "Long" },
    { id: 4, title: "Numbers", chapters: 36, description: "Israel's wilderness journey and struggles.", readSpeed: "Very Long" },
    { id: 5, title: "Deuteronomy", chapters: 34, description: "Moses' final speeches before Israel enters the land.", readSpeed: "Long" },
    { id: 6, title: "Joshua", chapters: 24, description: "Israel enters and takes possession of the Promised Land.", readSpeed: "Medium" },
    { id: 7, title: "Judges", chapters: 21, description: "A repeated cycle of sin, oppression, and deliverance.", readSpeed: "Medium" },
    { id: 8, title: "Ruth", chapters: 4, description: "A story of loyalty, redemption, and God's providence.", readSpeed: "Very Fast" },
    { id: 9, title: "1 Samuel", chapters: 31, description: "The lives of Samuel and Saul, and the rise of David.", readSpeed: "Long" },
    { id: 10, title: "2 Samuel", chapters: 24, description: "The reign of King David and key moments in his life.", readSpeed: "Medium" },
    { id: 11, title: "1 Kings", chapters: 22, description: "Solomon's reign and the division of the kingdom.", readSpeed: "Medium" },
    { id: 12, title: "2 Kings", chapters: 25, description: "The decline and fall of Israel and Judah.", readSpeed: "Medium" },
    { id: 13, title: "1 Chronicles", chapters: 29, description: "A retelling of Israel's history with focus on David.", readSpeed: "Long" },
    { id: 14, title: "2 Chronicles", chapters: 36, description: "The history of Judah and the temple.", readSpeed: "Very Long" },
    { id: 15, title: "Ezra", chapters: 10, description: "The return from exile and rebuilding of the temple.", readSpeed: "Fast" },
    { id: 16, title: "Nehemiah", chapters: 13, description: "Rebuilding Jerusalem's walls and restoring the people.", readSpeed: "Fast" },
    { id: 17, title: "Esther", chapters: 10, description: "God preserves His people through Esther's courage.", readSpeed: "Fast" },
    { id: 18, title: "Job", chapters: 42, description: "A story about suffering, faith, and God's wisdom.", readSpeed: "Very Long" },
    { id: 19, title: "Psalms", chapters: 150, description: "Songs, prayers, and poems of worship and lament.", readSpeed: "Very Long" },
    { id: 20, title: "Proverbs", chapters: 31, description: "Wise sayings for everyday life and godly living.", readSpeed: "Medium" },
    { id: 21, title: "Ecclesiastes", chapters: 12, description: "Reflections on meaning, life, and what truly lasts.", readSpeed: "Fast" },
    { id: 22, title: "Song of Solomon", chapters: 8, description: "Poetry celebrating love and devotion.", readSpeed: "Very Fast" },
    { id: 23, title: "Isaiah", chapters: 66, description: "Prophecies of judgment, hope, and the coming Messiah.", readSpeed: "Very Long" },
    { id: 24, title: "Jeremiah", chapters: 52, description: "Warnings to Judah and promises of restoration.", readSpeed: "Very Long" },
    { id: 25, title: "Lamentations", chapters: 5, description: "Poems grieving the fall of Jerusalem.", readSpeed: "Very Fast" },
    { id: 26, title: "Ezekiel", chapters: 48, description: "Visions of judgment, renewal, and future hope.", readSpeed: "Very Long" },
    { id: 27, title: "Daniel", chapters: 12, description: "Stories of faithfulness in exile and prophetic visions.", readSpeed: "Fast" },
    { id: 28, title: "Hosea", chapters: 14, description: "A picture of God's faithful love toward an unfaithful people.", readSpeed: "Fast" },
    { id: 29, title: "Joel", chapters: 3, description: "A call to repentance and hope in the Day of the Lord.", readSpeed: "Very Fast" },
    { id: 30, title: "Amos", chapters: 9, description: "God calls His people to justice and righteousness.", readSpeed: "Fast" },
    { id: 31, title: "Obadiah", chapters: 1, description: "A short prophecy against Edom.", readSpeed: "Very Fast" },
    { id: 32, title: "Jonah", chapters: 4, description: "A reluctant prophet learns about God's mercy.", readSpeed: "Very Fast" },
    { id: 33, title: "Micah", chapters: 7, description: "Judgment mixed with hope and the promise of restoration.", readSpeed: "Very Fast" },
    { id: 34, title: "Nahum", chapters: 3, description: "A prophecy about Nineveh's downfall.", readSpeed: "Very Fast" },
    { id: 35, title: "Habakkuk", chapters: 3, description: "A conversation about trusting God in hard times.", readSpeed: "Very Fast" },
    { id: 36, title: "Zephaniah", chapters: 3, description: "Warnings of judgment and promises of renewal.", readSpeed: "Very Fast" },
    { id: 37, title: "Haggai", chapters: 2, description: "Encouragement to rebuild the temple.", readSpeed: "Very Fast" },
    { id: 38, title: "Zechariah", chapters: 14, description: "Visions of hope, restoration, and the coming King.", readSpeed: "Medium" },
    { id: 39, title: "Malachi", chapters: 4, description: "A final call to faithfulness before the New Testament.", readSpeed: "Very Fast" },
    { id: 40, title: "Matthew", chapters: 28, description: "The life, teachings, death, and resurrection of Jesus.", readSpeed: "Long" },
    { id: 41, title: "Mark", chapters: 16, description: "A fast-paced account of Jesus' ministry and works.", readSpeed: "Medium" },
    { id: 42, title: "Luke", chapters: 24, description: "A detailed account of Jesus' life and compassion.", readSpeed: "Long" },
    { id: 43, title: "John", chapters: 21, description: "Jesus revealed as the Son of God and source of life.", readSpeed: "Medium" },
    { id: 44, title: "Acts", chapters: 28, description: "The growth of the early church through the Holy Spirit.", readSpeed: "Long" },
    { id: 45, title: "Romans", chapters: 16, description: "A deep explanation of sin, grace, and salvation.", readSpeed: "Medium" },
    { id: 46, title: "1 Corinthians", chapters: 16, description: "Paul addresses church problems and spiritual maturity.", readSpeed: "Medium" },
    { id: 47, title: "2 Corinthians", chapters: 13, description: "Paul defends his ministry and encourages the church.", readSpeed: "Fast" },
    { id: 48, title: "Galatians", chapters: 6, description: "Freedom in Christ, not salvation by works.", readSpeed: "Fast" },
    { id: 49, title: "Ephesians", chapters: 6, description: "Identity, unity, and spiritual strength in Christ.", readSpeed: "Fast" },
    { id: 50, title: "Philippians", chapters: 4, description: "A joyful letter about Christ-centered living.", readSpeed: "Very Fast" },
    { id: 51, title: "Colossians", chapters: 4, description: "The supremacy of Christ over all things.", readSpeed: "Very Fast" },
    { id: 52, title: "1 Thessalonians", chapters: 5, description: "Encouragement in faith and hope in Christ's return.", readSpeed: "Very Fast" },
    { id: 53, title: "2 Thessalonians", chapters: 3, description: "Clarification about the end times and steady faithfulness.", readSpeed: "Very Fast" },
    { id: 54, title: "1 Timothy", chapters: 6, description: "Instructions for church leadership and godly living.", readSpeed: "Fast" },
    { id: 55, title: "2 Timothy", chapters: 4, description: "Paul's final encouragement to remain faithful.", readSpeed: "Very Fast" },
    { id: 56, title: "Titus", chapters: 3, description: "Guidance for leaders and good works in the church.", readSpeed: "Very Fast" },
    { id: 57, title: "Philemon", chapters: 1, description: "A short letter about forgiveness and Christian brotherhood.", readSpeed: "Very Fast" },
    { id: 58, title: "Hebrews", chapters: 13, description: "Jesus is greater and fulfills the old covenant.", readSpeed: "Medium" },
    { id: 59, title: "James", chapters: 5, description: "Practical faith shown through action.", readSpeed: "Very Fast" },
    { id: 60, title: "1 Peter", chapters: 5, description: "Hope and endurance in suffering.", readSpeed: "Very Fast" },
    { id: 61, title: "2 Peter", chapters: 3, description: "Warnings against false teachers and a call to faithfulness.", readSpeed: "Very Fast" },
    { id: 62, title: "1 John", chapters: 5, description: "Assurance, truth, and love for believers.", readSpeed: "Very Fast" },
    { id: 63, title: "2 John", chapters: 1, description: "A short call to walk in truth and love.", readSpeed: "Very Fast" },
    { id: 64, title: "3 John", chapters: 1, description: "Encouragement to support faithful believers.", readSpeed: "Very Fast" },
    { id: 65, title: "Jude", chapters: 1, description: "A warning to contend for the faith.", readSpeed: "Very Fast" },
    { id: 66, title: "Revelation", chapters: 22, description: "The final victory of Christ and the promise of new creation.", readSpeed: "Medium" }
]

/*
    refs hold what the user types or what the page changes later.
    these are reactive, so vue keeps the page updated when they change
*/

const amount = ref('')
const unit = ref('days')
const hasSearched = ref(false)
const errorMessage = ref('')

/*
    this computed value turns weeks into total days.
    so if a person picks 3 weeks, the calculator treats that as 21 reading days.
    I think that makes more sense for a reading plan than just 3 chapters in 3 weeks.
*/

const totalReadingDays = computed(() => {
    const numericAmount = Number(amount.value)

    if (!numericAmount || numericAmount < 1) {
        return 0
    }

    return unit.value === 'weeks' ? numericAmount * 7 : numericAmount
})

/*
    exact matches:
    these are books with chapters exactly equal to the total reading days.
    example: 4 days -> Ruth and Philippians both work
*/

const exactMatches = computed(() => {
    if (!hasSearched.value || totalReadingDays.value === 0) {
        return []
    }

    return books.filter(book => book.chapters === totalReadingDays.value)
})

/*
    similar matches:
    if there is no exact book, or even if there is, we still give nearby options.
    this finds the smallest difference in chapters compared to the target.
    I also removed exact matches from this list so primary and secondary dont repeat the same thing.
*/

const similarMatches = computed(() => {
    if (!hasSearched.value || totalReadingDays.value === 0) {
        return []
    }

    const nonExactBooks = books.filter(book => book.chapters !== totalReadingDays.value)

    if (nonExactBooks.length === 0) {
        return []
    }

    let smallestDifference = Infinity

    for (let i = 0; i < nonExactBooks.length; i++) {
        const difference = Math.abs(nonExactBooks[i].chapters - totalReadingDays.value)

        if (difference < smallestDifference) {
            smallestDifference = difference
        }
    }

    return nonExactBooks.filter(book =>
        Math.abs(book.chapters - totalReadingDays.value) === smallestDifference
    )
})

/*
    this runs when the user presses the button. right now it mainly validates the input and then shows the result section
*/

function calculatePlan() {
    const numericAmount = Number(amount.value)

    if (!numericAmount || numericAmount < 1) {
        errorMessage.value = 'Please enter a number greater than 0.'
        hasSearched.value = false
        return
    }

    errorMessage.value = ''
    hasSearched.value = true
}

/*
    this clears everything and gives the user a fresh start.
*/

function resetCalculator() {
    amount.value = ''
    unit.value = 'days'
    hasSearched.value = false
    errorMessage.value = ''
}
</script>

<template>
    <section class="page">
        <!-- again. a main outer wrapper for the calculator page -->

        <div class="content-wrap">
            <!-- keeps the page content centered and stops it from stretching too wide -->

            <div class="title-box">
                <!-- area for the page heading -->

                <h2>Calculate Your Personal Study Plan</h2>
            </div>
            <h4>
                See what book you should read based off of how much time you have.
            </h4>

            <div class="calculator-layout">
                <!-- main 2-column layout for the page -->


                <!-- this is the large explanation box on the left side -->

                <div class="calculator-card">
                    <!-- this is the darker box on the right side -->

                    <img src="/SFlogo.jpg" alt="ScriptureFit logo" class="calc-logo" />
                    <!-- shows the logo image from the public folder -->

                    <div class="form-area">
                        <!-- this is now the REAL input area, not just a placeholder -->

                        <label for="amount" class="form-label">Enter # of Days or Weeks</label>
                        <input id="amount" v-model="amount" type="number" min="1" class="calc-input"
                            placeholder="Example: 7" />

                        <label for="unit" class="form-label">Choose Time Type</label>
                        <select id="unit" v-model="unit" class="calc-select">
                            <option value="days">Days</option>
                            <option value="weeks">Weeks</option>
                        </select>

                        <div class="button-row">
                            <button class="calc-button" @click="calculatePlan">
                                Show Suggestions
                            </button>

                            <button class="reset-button" @click="resetCalculator">
                                Reset
                            </button>
                        </div>

                        <p v-if="errorMessage" class="error-text">
                            {{ errorMessage }}
                        </p>
                    </div>
                </div>
                <div class="info-box">
                    <div>
                        In this box, input the number of days or weeks that you have to study or plan on
                        leading a study. The calculator will suggest biblical books that fit that amount
                        of time based on the number of chapters in the book. It will give you a primary
                        option with an exact chapter match and a secondary option with a close match.
                    </div>
                </div>
            </div>

            <div v-if="hasSearched" class="results-section">
                <!-- result area that appears AFTER the user does a search -->

                <div class="results-title-box">
                    <h3>Your Study Suggestions</h3>
                    <p class="results-subtitle">
                        You entered {{ amount }} {{ unit }}.
                        These suggestion(s) are based on you reading <strong>{{ totalReadingDays }}</strong>
                        chapter<span v-if="totalReadingDays !== 1">s</span> in {{ totalReadingDays }} day<span
                            v-if="totalReadingDays !== 1">s</span>.
                        <!-- i could have just put "day(s)" here. but wanted to be fancy. i had AI assisit me in this part-->
                    </p>
                </div>

                <div class="results-grid">
                    <!-- Primary suggestion box -->
                    <div class="result-card">
                        <h4>Primary Suggestion</h4>
                        <p class="result-note">
                            These books match your available time exactly.
                        </p>

                        <div v-if="exactMatches.length > 0">
                            <div v-for="book in exactMatches" :key="book.id" class="book-result">
                                <h5>{{ book.title }}</h5>
                                <p><strong>Chapters:</strong> {{ book.chapters }}</p>
                                <p><strong>Reading Speed:</strong> {{ book.readSpeed }}</p>
                                <p>{{ book.description }}</p>
                            </div>
                        </div>

                        <div v-else class="no-match-box">
                            No exact match was found for {{ totalReadingDays }} chapter<span
                                v-if="totalReadingDays !== 1">s</span>.
                        </div>
                    </div>

                    <!-- Secondary suggestion box -->
                    <div class="result-card">
                        <h4>Secondary Suggestion</h4>
                        <p class="result-note">
                            These books are the closest in length to your available time.
                        </p>

                        <div v-if="similarMatches.length > 0">
                            <div v-for="book in similarMatches" :key="book.id" class="book-result">
                                <h5>{{ book.title }}</h5>
                                <p><strong>Chapters:</strong> {{ book.chapters }}</p>
                                <p><strong>Reading Speed:</strong> {{ book.readSpeed }}</p>
                                <p>{{ book.description }}</p>
                            </div>
                        </div>

                        <div v-else class="no-match-box">
                            There was not a nearby suggestion to show.
                        </div>
                    </div>
                </div>
            </div>

            <div class="extra-photo-section">
                <img src="/biblepraying.jpeg" alt="People praying over an open Bible" class="bottom-photo" />


            </div>
        </div>
    </section>
</template>

<style scoped>
/* width 100% makes it stretch across the screen */
/* min-height helps it fill most of the visible page */
/* calc(100vh - 95px) means full screen height - the navbar space */
/* padding adds spacing around the inside */

.content-wrap {
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
}

/* keeps content centered */
/* max-width stops it from becoming too wide on large screens */

.title-box {
    text-align: center;
    margin-bottom: 40px;
}

/* centers the title and adds space below it */




.calculator-layout {
    display: grid;
    grid-template-columns: 1.4fr 0.9fr;
    gap: 40px;
    align-items: stretch;
    margin-bottom: 50px;
}

/* creates a grid layout with 2 columns */
/* left side is a bit wider */
/* stretch makes both sections feel more even in height */

.info-box {
    min-height: 360px;
    background: #efefef;
    border: 2px solid #777;
    border-radius: 45px;
    padding: 34px;
    color: #666;
    font-size: clamp(1.25rem, 2vw, 2.1rem);
    line-height: 1.55;
    display: flex;
    align-items: center;
}

/* large instruction box */
/* I lowered the font just a little so bigger chunks of text fit better */

.calculator-card {
    min-height: 380px;
    background: #09111c;
    border: 2px solid #666;
    border-radius: 28px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 28px;
    padding: 28px;
}

/* dark box on the right */
/* rounded corners make it match your other pages a bit better */

.calc-logo {
    width: min(100%, 240px);
    max-height: 180px;
    object-fit: contain;
}

/* controls logo size */
/* object-fit contain keeps the image from being cropped */

.form-area {
    width: 100%;
    max-width: 320px;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

/* this holds all the form parts together */

.form-label {
    color: #f2f2f2;
    font-size: 1rem;
    font-weight: 600;
    text-align: left;
}

/* small label above each input */

.calc-input,
.calc-select {
    width: 100%;
    min-height: 52px;
    padding: 12px 14px;
    border: none;
    border-radius: 12px;
    font-size: 1rem;
    color: #333;
    background: #f0f0f0;
}

/* real input styles */
/* this replaces the fake input box you had before */

.button-row {
    display: flex;
    gap: 12px;
    margin-top: 8px;
    flex-wrap: wrap;
}

/* buttons can wrap on smaller screens */

.calc-button,
.reset-button {
    flex: 1;
    min-height: 50px;
    border: none;
    border-radius: 12px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.2s ease, opacity 0.2s ease;
}

.calc-button {
    background: #d9b47b;
    color: #111;
}

.reset-button {
    background: #d7d7d7;
    color: #222;
}

/* kept buttons simple and readable */

.calc-button:hover,
.reset-button:hover {
    transform: translateY(-2px);
    opacity: 0.92;
}

/* just a little movement so it feels nicer */

.error-text {
    color: #ffb3b3;
    font-size: 0.95rem;
    margin-top: 4px;
}

/* validation message */

.results-section {
    margin-top: 20px;
}

/* result block under the calculator */

.results-title-box {
    text-align: center;
    margin-bottom: 26px;
}

h3 {
    font-size: clamp(1.7rem, 2.6vw, 2.4rem);
    color: #444;
    margin-bottom: 10px;
}

.results-subtitle {
    font-size: 1.05rem;
    color: #555;
}

/* little summary sentence after they search */

.results-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 28px;
}

/* primary and secondary result cards side by side */

.result-card {
    background: #efefef;
    border: 2px solid #777;
    border-radius: 32px;
    padding: 28px;
}

/* keeps the result area visually similar to your other rounded boxes */

h4 {
    font-size: 1.4rem;
    color: #333;
    margin-bottom: 8px;
}

.result-note {
    color: #666;
    margin-bottom: 18px;
    line-height: 1.45;
}

/* the explanatory sentence under each result title */

.book-result {
    background: #fff;
    border: 1px solid #c9c9c9;
    border-radius: 18px;
    padding: 18px;
    margin-bottom: 14px;
}

.book-result h5 {
    font-size: 1.2rem;
    color: #222;
    margin-bottom: 8px;
}

/* each actual book match is in one of these  cards */

.no-match-box {
    background: #fff;
    border: 1px dashed #999;
    border-radius: 18px;
    padding: 18px;
    color: #666;
    line-height: 1.5;
}

/* this shows when there is no exact match */

.extra-photo-section {
    margin-top: 40px;
    text-align: center;
}

.bottom-photo {
    width: min(30%, 650px);
    max-height: 320px;
    object-fit: cover;
    border-radius: 28px;
    border: 2px solid #777;
    box-shadow: 0 8px 18px rgba(0, 0, 0, 0.18);
}

@media (max-width: 950px) {
    .calculator-layout {
        grid-template-columns: 1fr;
    }

    .results-grid {
        grid-template-columns: 1fr;
    }
}

/* on smaller screens everything stacks into one column */

@media (max-width: 600px) {
    .page {
        padding: 36px 18px 56px;
    }

    .info-box,
    .result-card {
        padding: 22px;
    }
}

/* a little tighter on phones so it doesnt feel too huge */
</style>