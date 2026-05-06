<script setup>
const emit = defineEmits(['change-page'])
// defineEmits lets this Home page send a message up to App.vue
// basicly, this is how the button tells the app to switch pages

function goToBeginning() {
    emit('change-page', 'beginning')
}
// when the button gets clicked, this sends "beginning" upward
// then App.vue knows to show the Beginning page
</script>

<template>
    <section class="home-page">
        <!-- main wrapper for the whole home page -->
        <!-- everything on this page sits inside here -->

        <section class="opening">
            <!-- background image is controlled in css down below -->

            <div class="large-content">
                <h2>Want to learn how to start, grow, and lead in the faith?</h2>

                <button class="large-button" @click="goToBeginning">
                    Get Started
                </button>
                <!-- clicking this button sends the user to the Beginning page.  @click is just vue shorthand for "listen for a click" -->

                <p class="verse">
                    “Have faith in God,” Jesus answered. “Truly I tell you, if anyone says to this mountain,
                    ‘Go, throw yourself into the sea,’ and does not doubt in their heart but believes that what
                    they say will happen, it will be done for them.” — Mark 11:22–23
                </p>
            </div>
        </section>

        <section class="section featured-section">
            <h3>This Week’s Featured Resources</h3>

            <div class="featured-grid">
                <!-- these are now real featured resources instead of placeholders -->

                <div class="feature-card">
                    <div class="feature-image-box">
                        <img src="https://covers.openlibrary.org/b/isbn/0156329301-L.jpg"
                            alt="The Four Loves book cover">
                    </div>

                    <h4>The Four Loves</h4>

                    <p>
                        C.S. Lewis explains affection, friendship, romantic love, and God’s love
                        in a clear and thoughtful way.
                    </p>
                </div>

                <div class="feature-card">
                    <div class="feature-image-box">
                        <img src="https://images-na.ssl-images-amazon.com/images/P/0593193822.01.L.jpg"
                            alt="Practicing the Way book cover">
                    </div>

                    <h4>Practicing the Way</h4>

                    <p>
                        A practical book on becoming an apprentice of Jesus and building habits
                        that shape spiritual growth.
                    </p>
                </div>

                <div class="feature-card">
                    <div class="feature-image-box">
                        <img src="/Orchard.png" alt="Great Commission">
                    </div>

                    <h4>10 Tips for Leading a Small Group</h4>

                    <p>
                        A short article with practical advice for leading a healthy small group
                        with humility, clarity, and care.
                    </p>
                </div>
            </div>
        </section>

        <section class="section about-section">
            <h3>About ScriptureFit</h3>

            <div class="about-grid">
                <!-- this grid lays the boxes out in rows + columns -->
                <!-- auto-fit helps it adjust without me hard coding every breakpoint -->

                <div class="about-box">
                    <h4>Who are we?</h4>
                    <p>
                        We are believers who desire to deeply know Christ and help others do the same. We believe
                        that Scripture is the foundation of the Christian life and that growing in faith is something
                        that should happen in community. This website was created by someone who has had the privilege
                        of leading Bible studies and walking alongside others as they learn what it means to follow
                        Jesus. Our heart is simply to point people to Christ and to His Word.
                    </p>
                </div>

                <div class="about-box">
                    <h4>Why are we passionate about the faith?</h4>
                    <p>
                        We are passionate about the faith because the Gospel changes lives. We have seen how God
                        transforms hearts and draws people closer to Him through prayer, scripture, and Christian
                        community. Many of us were once in a place where we did not know where to begin in our walk with
                        Christ. Because we have experienced the redemptive nature of Jesus, we want to help others
                        experience that same transformation.
                    </p>
                </div>

                <div class="about-box">
                    <h4>Why did we start this website?</h4>
                    <p>
                        This website was started to help people know where to begin and how to grow in their faith. Many
                        believers want to learn more about the Bible, discipleship, and spiritual leadership but are
                        unsure where to start. Our goal was to create a place where trusted Christian resources are
                        gathered together so that anyone seeking to grow in Christ can easily find guidance,
                        encouragement, and direction.
                    </p>
                </div>

                <div class="about-box">
                    <h4>What is the goal of this website?</h4>
                    <p>
                        The goal of this website is to help believers begin, grow, and lead in the Christian faith. We
                        want to provide resources that help people understand Scripture, strengthen their relationship
                        with God, and ultimately disciple others. As Jesus commanded in the Great Commission, we are
                        called to make disciples of all nations. This website seeks to play a small role in helping
                        believers live out that calling.
                    </p>
                </div>
            </div>
        </section>

        <!-- make sure to do <img src="/BStud.jpg" alt="Bible Study"> for local images -->
        <section class="bottom-images">
            <div class="image-row">
                <!-- this row is now centered on the page -->
                <!-- each image box keeps the pics the same general size -->

                <div class="bottom-image-box">
                    <img src="/BStud.jpg" alt="Bible Study">
                </div>

                <div class="bottom-image-box">
                    <img src="/GreatCom.jpg" alt="Great Commission">
                </div>

                <div class="bottom-image-box">
                    <img src="/FCA.jpeg" alt="Fellowship of Christian Athletes">
                </div>
            </div>
        </section>
    </section>
</template>

<style scoped>
.home-page {
    width: 100%;
    background-color: #dccbb6;
}

/* main page wrapper */
/* just gives the whole page the tan background */

.opening {
    position: relative;
    width: 100%;
    min-height: calc(100vh - 95px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px 20px;
    background-image: url('/HomeMountain.jpg');
    background-size: cover;
    background-position: center;
    overflow: hidden;
}

/* background-size cover makes the image fill the whole area */
/* align-items + justify-content centers the text box dead in the middle */

.large-content {
    position: relative;
    z-index: 2;
    width: 100%;
    max-width: 1000px;
    text-align: center;
    color: #111;
}

/* z-index keeps the text above the background stuff */
/* max-width stops the heading from stretching  too far across */



.large-content h2 {
    margin: 0 auto 28px;
    font-size: clamp(2.2rem, 5vw, 5rem);
    line-height: 1.18;
    max-width: 900px;
    color: #111;
}

/* clamp makes the heading grow and shrink with screen size */
/* line-height controls space between lines so it doesnt look smashed */





.verse {
    margin: 40px auto 0;
    max-width: 900px;
    font-size: clamp(1rem, 1.4vw, 1.5rem);
    color: #fff;
    line-height: 1.6;
    text-shadow: 0 2px 6px rgba(0, 0, 0, 0.55);
}

/* text-shadow helps the verse show up on top of the mountain image */

.section {
    width: 100%;
    padding: 70px 40px;
}

/* shared spacing for the sections under the hero */

.section h3 {
    margin: 0 0 34px;
    text-align: center;
    color: #444;
    font-size: clamp(2rem, 3.5vw, 3.4rem);
    font-style: italic;
}

/* same general heading feel as the rest of the site */

.featured-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 320px));
    justify-content: center;
    gap: 28px;
}

/* using grid here keeps all 3 cards lined up cleaner */
/* justify-content center makes the whole row stay centered on the page */

.feature-card {
    background: #e8e8e8;
    border: 3px solid #7e7e7e;
    border-radius: 18px;
    padding: 22px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
}

/* each featured resource gets its own card */
/* flex column stacks image, title, and description vertically */

.feature-image-box {
    width: 100%;
    max-width: 210px;
    height: 230px;
    background: #f5f5f5;
    border: 2px solid #cfcfcf;
    border-radius: 12px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* fixed height helps the 3 featured cards feel even. overflow hidden keeps weird image sizes from sticking out */

.feature-image-box img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* cover fills the box without stretching the image weuid */


.feature-card h4 {
    margin: 0;
    font-size: 1.45rem;
    color: #444;
}

/* title inside each featured card */

.feature-card p {
    margin: 0;
    font-size: 1rem;
    line-height: 1.6;
    color: #333;
}

/* description text inside the feature card */

.about-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 24px;
}

/* grid automatically adjusts the columns depending on screen width */

.about-box {
    background: #eeeeee;
    border: 2px solid #6d6d6d;
    padding: 26px;
    min-height: 220px;
}

/* each about box gets the same spacing and border */

.about-box h4 {
    margin-top: 0;
    margin-bottom: 12px;
    font-size: 1.9rem;
    color: #444;
}

.about-box p {
    margin: 0;
    font-size: 1.15rem;
    line-height: 1.7;
    color: #333;
}


/* slightly zooms image with hover */

@media (max-width: 900px) {
    .section {
        padding: 60px 24px;
    }


}

/* on smaller screens the bottom image row stacks vertically */

@media (max-width: 700px) {
    .opening {
        padding: 30px 16px;
    }

    .large-content h2 {
        font-size: clamp(2rem, 8vw, 3.3rem);
    }

    .about-box h4 {
        font-size: 1.5rem;
    }

    .about-box p {
        font-size: 1rem;
    }
}

/* just tightens things up for phones so the page stays readable */
</style>