<script setup>
import { ref } from 'vue'
import { loadStoredUserFromBrowser, saveCartForUser } from '../firebase'

// this keeps track of which dropdown is open
// null means none are open
const activeIndex = ref(null)

const emit = defineEmits(['cart-updated', 'change-page'])
// cart-updated refreshes the navbar cart number
// change-page lets this page move the user to the teaching page

// toggles dropdown open/closed
const toggleSection = (index) => {
    activeIndex.value = activeIndex.value === index ? null : index
}
// the === is a strict equlity operator
function goToTeaching() {
    emit('change-page', 'teaching')
}
// when this button gets clicked, it sends "teaching" up to app.vue
// then app.vue knows to show the Teaching page

// this function adds an item to the cart (stored in localStorage)
const addToCart = async (resource, sectionTitle) => {
    // get current cart or start empty
    const existingCart = JSON.parse(localStorage.getItem('cartItems')) || []

    // add extra info 
    const itemToAdd = {
        ...resource,
        // this takes info from growing page resource and adds sitto the cart oage 
        type: sectionTitle
    }

    // prevent duplicates
    const alreadyInCart = existingCart.some(item => item.id === resource.id)

    if (!alreadyInCart) {
        existingCart.push(itemToAdd)
        localStorage.setItem('cartItems', JSON.stringify(existingCart))

        // if somebody already made a simple account on the cart page,
        // save the updated cart to firebase too so it is still there next time
        const currentUser = loadStoredUserFromBrowser()

        if (currentUser?.email) {
            try {
                await saveCartForUser(currentUser.email, existingCart)
            } catch (error) {
                console.error('Error syncing cart to firebase:', error)
            }
        }

        emit('cart-updated')
    }
}

//  content sections
// each section becomes a dropdown
const sections = [
    {
        title: "Books",
        resources: [
            {
                id: 1,
                title: "Redeeming Love",
                image: "https://covers.openlibrary.org/b/isbn/1590525132-L.jpg",
                description: "A novel inspired by Hosea that shows God's redeeming love through a powerful story of grace.",
                link: "https://www.amazon.com/Redeeming-Love-Francine-Rivers/dp/1590525132"
            },
            {
                id: 2,
                title: "The Four Loves",
                image: "https://covers.openlibrary.org/b/isbn/0156329301-L.jpg",
                description: "C.S. Lewis explains affection, friendship, romantic love, and God's love in a clear and thoughtful way.",
                link: "https://www.amazon.com/Four-Loves-C-S-Lewis/dp/0156329301"
            },
            {
                id: 3,
                title: "Gentle and Lowly",
                image: "https://covers.openlibrary.org/b/isbn/1433566133-L.jpg",
                description: "A deep look at the heart of Christ for sinners and sufferers, offering comfort and hope.",
                link: "https://www.amazon.com/Gentle-Lowly-Christ-Sinners-Sufferers/dp/1433566133"
            }
        ]
    },
    {
        title: "Podcasts",
        resources: [
            {
                id: 4,
                title: "BibleProject Podcast",
                image: "/BibProjPod.png",
                description: "Conversations that explore biblical themes and deepen understanding of Scripture.",
                link: "https://bibleproject.com/podcasts/shows/the-bible-project-podcast/"
            },
            {
                id: 5,
                title: "The Holy Post",
                image: "/HPM.png",
                description: "A mix of humor and serious discussion about faith, culture, and the modern church.",
                link: "https://www.holypost.com/"
            },
            {
                id: 6,
                title: "Exploring My Strange Bible",
                image: "/BibProjPod.png",
                description: "Teachings from Tim Mackie that help you understand the Bible in a deeper way.",
                link: "https://bibleproject.com/podcasts/shows/exploring-my-strange-bible/"
            }
        ]
    },
    {
        title: "Devotionals",
        resources: [
            {
                id: 7,
                title: "New Morning Mercies",
                image: "/NMM.png",
                description: "A gospel-centered daily devotional that offers encouragement and truth for everyday life.",
                link: "https://www.christianbook.com/new-morning-mercies-daily-gospel-devotional/9781433592300/pd/592300?en=google&event=SHOP&kw=christian-living-0-20%7C592300&p=1179710&utm_source=google&dv=c&p=1237903&cb_src=google&cb_typ=pmax&cb_cmp=21575499752&cb_adg=&cb_kyw=&utm_medium=shopping&gad_source=1&gad_campaignid=21575516855&gbraid=0AAAAAD_dTHYaEDxq5XRwvrYSQLXHfIQ9A&gclid=Cj0KCQjwkrzPBhCqARIsAJN460kf5BMaTY1vbQ1ikTaPihNfrBS06FxHA0CMJzifW4NkwyW20s9XA7waAtpUEALw_wcB"
            },
            {
                id: 8,
                title: "My Utmost for His Highest",
                image: "/Utomst.png",
                description: "A classic devotional that challenges readers to deeper surrender and faithfulness to Christ.",
                link: "https://www.christianbook.com/new-morning-mercies-daily-gospel-devotional/9781433592300/pd/592300?en=google&event=SHOP&kw=christian-living-0-20%7C592300&p=1179710&utm_source=google&dv=c&p=1237903&cb_src=google&cb_typ=pmax&cb_cmp=21575499752&cb_adg=&cb_kyw=&utm_medium=shopping&gad_source=1&gad_campaignid=21575516855&gbraid=0AAAAAD_dTHYaEDxq5XRwvrYSQLXHfIQ9A&gclid=Cj0KCQjwkrzPBhCqARIsAJN460kf5BMaTY1vbQ1ikTaPihNfrBS06FxHA0CMJzifW4NkwyW20s9XA7waAtpUEALw_wcB"
            },
            {
                id: 9,
                title: "Morning and Evening",
                image: "/Spurgeoon.png",
                description: "Daily reflections from Charles Spurgeon meant to guide believers in morning and evening worship.",
                link: "https://www.christianbook.com/morning-evening-revised-updated-language-edition/charles-spurgeon/9781627074797/pd/074797?en=google&event=SHOP&kw=christian-living-0-20%7C074797&p=1179710&utm_source=google&p=1229913&dv=c&cb_src=google&cb_typ=shopping&cb_cmp=23253333512&cb_adg=191394764591&cb_kyw=&utm_medium=shopping&gad_source=4&gad_campaignid=23253333512&gbraid=0AAAAAD_dTHZ6y4qNdZhz-uZTxE5f3vU6h&gclid=Cj0KCQjwkrzPBhCqARIsAJN460kYzp-fps-sP77rE0bpzYk4K7Rc4CI6wDeSTcM3axExBKo6yBi2qK4aAqu7EALw_wcB"
            }
        ]
    }
]
</script>

<template>
    <section class="page">
        <div class="content-wrap">

            <div class="title-box">
                <h2>Growing in the Christian Faith</h2>
            </div>

            <!-- loop through each section -->
            <div class="accordion-list">
                <div v-for="(section, index) in sections" :key="index" class="accordion-item">

                    <!-- dropdown button -->
                    <button class="accordion-header" @click="toggleSection(index)">
                        <span>{{ section.title }}</span>
                        <span class="accordion-symbol">{{ activeIndex === index ? '-' : '+' }}</span>
                    </button>

                    <!-- dropdown content -->
                    <div v-if="activeIndex === index" class="accordion-content">

                        <!-- grid of resources -->
                        <div class="resource-grid">

                            <!-- loop through each resource -->
                            <div v-for="resource in section.resources" :key="resource.id" class="resource-card">

                                <!-- image -->
                                <div class="resource-image-box">
                                    <img :src="resource.image" :alt="resource.title" />
                                </div>

                                <!-- title -->
                                <p class="resource-title">{{ resource.title }}</p>

                                <!-- description -->
                                <p class="resource-description">{{ resource.description }}</p>

                                <!-- link -->
                                <a :href="resource.link" target="_blank" rel="noopener noreferrer">View Resource</a>

                                <!-- add to cart -->
                                <button class="add-cart-button" @click="addToCart(resource, section.title)">
                                    Add to Cart
                                </button>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <!-- bottom images section (same layout as home page) -->
            <section class="bottom-images">
                <div class="image-row">
                    <!-- same structure reused so styling stays consistent -->

                    <div class="bottom-image-box">
                        <img src="/Bstud.jpeg" alt="Bible Study">
                    </div>

                    <div class="bottom-image-box">
                        <img src="/catholic.jpeg" alt="Church Worship Service">
                    </div>

                    <div class="bottom-image-box">
                        <img src="/worship.jpeg" alt="Group Worship">
                    </div>

                </div>
            </section>
            <div class="next-page-box">
                <!-- this gives the growing page a clear next step -->
                <!-- same button style as the home page -->

                <button class="large-button" @click="goToTeaching">
                    Continue to Teaching
                </button>
            </div>

        </div>
    </section>
</template>

<style scoped>
.accordion-content {
    margin-top: 12px;
    background:
        linear-gradient(rgba(247, 247, 247, 0.82), rgba(247, 247, 247, 0.82)),
        url("/openbible.jpeg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    border: 2px solid #7b6d5d;
    border-radius: 16px;
    padding: 20px;
    min-height: 300px;
}

/* this makes sre tht the image box stays in a horizontal line when changig screen size  */

.image-row {
    display: grid;
    grid-template-columns: repeat(3, minmax(180px, 260px));
    justify-content: center;
    gap: 14px;
    width: fit-content;
    padding: 8px;
    border: 8px solid black;
    border-radius: 12px;
}
</style>