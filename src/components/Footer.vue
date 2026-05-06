<script setup>
// the footer is similar to the navbar
// it can send a page name back to App.vue when a footer link gets clicked

const emit = defineEmits(['change-page'])

// this function sends the page name up to the parent file
// App.vue then changes which page is showing
function goTo(page) {
    emit('change-page', page)
}
</script>

<template>
    <footer class="footer">

        <!-- this holds the main footer columns , flex-wrap lets the columns stack if the screen gets smaller -->
        <div class="footer-content">

            <!-- first footer column. and summary -->
            <div class="footer-section">
                <h3>ScriptureFit</h3>

                <p>
                    Helping users begin, grow, and lead in the Christian faith.
                </p>

                <!--  small text adds a resource disclaimer -->
                <p class="small-text">
                    Resources are for educational and faith-building purposes.
                </p>
            </div>


            <div class="footer-section">
                <h4>Quick Links</h4>

                <!-- works same as navbar.  goTo tells App.vue what page to show -->
                <ul>
                    <li @click="goTo('home')">Home</li>
                    <li @click="goTo('beginning')">Beginning</li>
                    <li @click="goTo('growing')">Growing</li>
                    <li @click="goTo('teaching')">Teaching</li>
                    <li @click="goTo('calculator')">Calculator</li>
                    <li @click="goTo('cart')">Cart</li>
                </ul>
            </div>

            <!-- third footer column -->

            <div class="footer-section">
                <h4>Contact</h4>

                <p>Email: evanhaaren2@icloud.com</p>
                <p>DePauw University</p>
                <p>408 S. Locust St.</p>
                <p>Greencastle, IN</p>
            </div>

        </div>

        <!-- i dont think i need a copyright mentoin. but other sites do  -->
        <div class="footer-bottom">
            <p>Built as a CS Seminar project at DePauw University</p>
            <p>© 2026 ScriptureFit</p>
        </div>
    </footer>
</template>

<style scoped>
.footer {
    width: 100%;
    background-color: #3a3a3a;
    color: #f0f0f0;
    margin-top: 60px;
}

/* this holds the three footer columns. max-width keeps the footer content from spreading too far on big screens */
.footer-content {
    max-width: 1400px;
    margin: 0 auto;
    padding: 40px 20px;

    display: flex;
    justify-content: space-between;
    gap: 40px;
    flex-wrap: wrap;
}

/* min-width helps the columns wrap*/
.footer-section {
    flex: 1;
    min-width: 220px;
}

/* this controls the headings inside each footer column */
.footer-section h3,
.footer-section h4 {
    margin-bottom: 12px;
}

.footer-section p {
    margin: 6px 0;
    line-height: 1.5;
}

.small-text {
    font-size: 0.9rem;
    color: #cccccc;
}

/* i dont want bullet points */
.footer-section ul {
    list-style: none;
    padding: 0;
}

/* pointer shows its clickalbe  */
.footer-section li {
    margin: 6px 0;
    cursor: pointer;
}

.footer-section li:hover {
    text-decoration: underline;
}



/* this is the very bottom strip of the footer . the top border seperates it from the main footer content */
.footer-bottom {
    text-align: center;
    border-top: 1px solid #666;
    padding: 16px;
    font-size: 0.9rem;
    color: #cccccc;
}
</style>