<script setup>
import { ref } from 'vue'
import { loadStoredUserFromBrowser, saveCartForUser } from '../firebase'

// this keeps track of which dropdown is open right now
// null means every section starts closed when the page first loads
const activeIndex = ref(null)

const emit = defineEmits(['cart-updated'])
// this lets app.vue know that the cart changed
// so the little number in the navbar can update right after the click

// same idea as the other accordion pages
// click once = opens that section
// click it again = closes it
function toggleTopic(index) {
    activeIndex.value = activeIndex.value === index ? null : index
}

// this adds a resource into localStorage so the cart page can read it later
// i kept the same setup as the growing page so both pages work with the SAME cart
const addToCart = async (resource, topicTitle) => {
    const existingCart = JSON.parse(localStorage.getItem('cartItems')) || []

    // adding the topic title as "type" helps label where it came from inside the cart
    const itemToAdd = {
        ...resource,
        type: topicTitle
    }

    // this stops the same exact item from being added 500 times by accident
    const alreadyInCart = existingCart.some(item => item.id === resource.id)

    if (!alreadyInCart) {
        existingCart.push(itemToAdd)
        localStorage.setItem('cartItems', JSON.stringify(existingCart))

        // if the user already put in their name/email on the cart page,
        // save this new version of the cart to firebase too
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

// all page content lives here
// each topic becomes one dropdown section
// each topic has a short intro sentence + 3 resources
const topics = [
    {
        title: "How do I lead discipleship?",
        content: "Discipleship means helping others follow Jesus through example, teaching, consistency, and everyday obedience.",
        resources: [
            {
                id: 101,
                title: "Practicing the Way",
                image: "https://images-na.ssl-images-amazon.com/images/P/0593193822.01.L.jpg",
                description: "A practical book on becoming an apprentice of Jesus and building habits that shape spiritual growth.",
                link: "https://www.amazon.com/Practicing-Way-Jesus-Become-like/dp/0593193822"
            },
            {
                id: 102,
                title: "Practicing the Way Podcast",
                image: "/Mentor.png",
                description: "A podcast that helps listeners think through discipleship, spiritual formation, and following Jesus in daily life.",
                link: "https://open.spotify.com/show/6G8rAsjqeSRMIoURe3IStn"
            },
            {
                id: 103,
                title: "10 Tips for Leading a Small Group",
                image: "/Orchard.png",
                description: "A short article with practical advice for leading a healthy small group with humility, clarity, and care.",
                link: "https://www.orchardhillchurch.com/blog-post/2022/5/13/10-tips-for-leading-a-small-group"
            }
        ]
    },
    {
        title: "How do I know I should be a pastor?",
        content: "A call to pastoral ministry usually involves godly desire, biblical qualification, church affirmation, and a willingness to serve faithfully.",
        resources: [
            {
                id: 104,
                title: "The Path to Being a Pastor",
                image: "https://images-na.ssl-images-amazon.com/images/P/1433576651.01.L.jpg",
                description: "A guide for men considering pastoral ministry that points them toward character, prayer, counsel, and church life.",
                link: "https://www.amazon.com/Path-Being-Pastor-Aspiring-9Marks/dp/1433576651"
            },
            {
                id: 105,
                title: "How Do I Know If I'm Called to Be a Pastor?",
                image: "https://i.ytimg.com/vi/RJcG1Ul7gA8/hqdefault.jpg",
                description: "A video discussing how men can think carefully and biblically about whether God may be leading them into pastoral ministry.",
                link: "https://www.youtube.com/watch?v=RJcG1Ul7gA8"
            },
            {
                id: 106,
                title: "Practical Guide to Pastoral Leadership",
                image: "https://data.efca.org/files/view/1604",
                description: "A large pastoral leadership guide with teaching notes on ministry, leadership, character, and church life.",
                link: "https://data.efca.org/files/view/1604"
            }
        ]
    },
    {
        title: "How do I teach someone the Bible?",
        content: "Teaching the Bible well means understanding the text clearly, explaining it simply, and helping others apply it faithfully.",
        resources: [
            {
                id: 107,
                title: "Bible Study for Beginners",
                image: "https://i.ytimg.com/vi/vLBZOYG4GrQ/hqdefault.jpg",
                description: "A beginner-friendly resource that helps people start reading and studying the Bible with confidence.",
                link: "https://www.keithferrin.com/blog/bible-study-beginners"
            },
            {
                id: 108,
                title: "Help Me Teach the Bible",
                image: "/Teach Bib.png",
                description: "A podcast from The Gospel Coalition designed to equip Bible teachers to teach Scripture more clearly and faithfully.",
                link: "https://www.thegospelcoalition.org/podcasts/help-me-teach-the-bible/"
            },
            {
                id: 109,
                title: "A Basic Guide to Interpreting the Bible",
                image: "https://images-na.ssl-images-amazon.com/images/P/080103373X.01.L.jpg",
                description: "A readable introduction to biblical interpretation that helps readers understand and apply Scripture carefully.",
                link: "https://www.amazon.com/Basic-Guide-Interpreting-Bible-Playing/dp/080103373X"
            }
        ]
    }
]
</script>

<template>
    <section class="page">
        <!-- main page shell -->
        <!-- this just gives the whole page its tan background + spacing -->
        <div class="content-wrap">
            <!-- keeps the teaching page centered so it doesnt stretch too wide on a big monitor -->

            <div class="title-box">
                <h2>Teaching and Leading Others</h2>
            </div>

            <div class="accordion-list">
                <!-- looping through each teaching topic -->
                <!-- vue makes one dropdown for each object inside the topics array -->
                <div v-for="(topic, index) in topics" :key="index" class="accordion-item">

                    <button class="accordion-header" @click="toggleTopic(index)">
                        {{ topic.title }}
                        <span class="accordion-symbol">
                            {{ activeIndex === index ? "-" : "+" }}
                        </span>
                    </button>
                    <!-- this button is the accordion header -->
                    <!-- display:flex in css pushes the title left and the arrow to the right -->
                    <!-- the arrow swaps depending on whether this section is open -->

                    <div v-if="activeIndex === index" class="accordion-content">
                        <!-- v-if means this panel ONLY appears when that exact topic is open -->
                        <!-- so the page stays clean instead of showing everything at once -->

                        <p class="topic-text">{{ topic.content }}</p>

                        <div class="resource-grid">
                            <!-- grid container for the resource cards -->
                            <!-- on bigger screens this shows 3 cards across -->
                            <!-- on smaller screens the media queries stack them down -->

                            <div v-for="(resource, rIndex) in topic.resources" :key="rIndex" class="resource-card">
                                <!-- each card is one resource under the topic -->

                                <div class="resource-image-box">
                                    <img :src="resource.image" :alt="resource.title">
                                </div>
                                <!-- object-fit: cover in css keeps the image from stretching weird -->
                                <!-- overflow hidden trims off the extra if the image ratio is off -->

                                <div class="resource-title">
                                    {{ resource.title }}
                                </div>

                                <p class="resource-description">
                                    {{ resource.description }}
                                </p>

                                <a class="resource-link" :href="resource.link" target="_blank"
                                    rel="noopener noreferrer">
                                    View Resource
                                </a>
                                <!-- opens the actual resource in a new tab -->
                                <!-- rel protects the original page a bit when using target blank -->

                                <button class="add-cart-button" @click="addToCart(resource, topic.title)">
                                    Add to Cart
                                </button>
                                <!-- this sends the whole resource object into localStorage -->
                                <!-- the cart page then reads it back and prints it out -->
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
                        <img src="/churchcamp.jpeg" alt="Bible Study">
                    </div>

                    <div class="bottom-image-box">
                        <img src="/worship-cross.jpeg" alt="Church Worship Service">
                    </div>

                    <div class="bottom-image-box">
                        <img src="/boycross.jpeg" alt="Group Worship">
                    </div>

                </div>
            </section>

        </div>
    </section>
</template>

<style scoped>
/* scoped means these styles stay on THIS component only */
/* so they wont randomly mess with growing.vue or home.vue */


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

.accordion-text {
    margin: 0 0 22px;
    line-height: 1.6;
    color: #555;
    font-size: 0.98rem;
}

/* basic intro sentence for each section */
/* line-height makes paragraph text easier to read */
</style>