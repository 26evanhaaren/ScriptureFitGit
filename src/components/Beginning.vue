<script setup>
import { ref } from 'vue'

const activeIndex = ref(null)
// this stores which accordion topic is open
// null means nothing is open at first

const emit = defineEmits(['change-page'])
// this lets the beginning page tell app to switch pages
// same idea as the home page get started button

function goToGrowing() {
    emit('change-page', 'growing')
}
// when this button gets clicked, it sends "growing" up to app.vue
// then app.vue knows to show the Growing page


const topics = [
    // this is an array of topic objects.
    // each object has a title and content.
    {
        title: "What is Christianity?",
        content: "Christianity is the belief that Jesus Christ is the Son of God, and that he came to save us from sin. It is about having a relationship with Jesus, it is not just about going to church or trying to be a good person. Christians believe that Jesus lived a perfect life, died on the cross, and rose again so that we could be forgiven and have eternal life. It gives us a new life, hope, and a purpose that is bigger than ourselves."
    },
    {
        title: "Who is God?",
        content: "God is the creator of the universe and the source of all life. He made us, knows us, and cares about us. Christians believe God is one God who exists in three persons: the Father, the Son, and the Holy Spirit. This can be hard to fully understand. He is not distant or uninterested in our lives. He is holy, loving, just, and merciful. God is the one who gives life meaning, and he wants us to know him."
    },
    {
        title: "Why do I pray?",
        content: "Prayer is how we talk to God. It is not supposed to be a performance or a speech with perfect words. It is a real conversation with the one who made us. We pray because we need God, not because he needs information from us. Prayer helps us grow closer to him, trust him, confess what is wrong, ask for help, and thank him for what he has done. This is very similar to how we communicate with other people in our lives. How can we expect to be connected to the source of life if we never plug into him?"
    },
    {
        title: "How do I pray?",
        content: "Prayer can start very simply. You can talk to God about what is actually on your heart. You can thank him, ask him for help, confess sin, or pray for other people. You do not need to sound impressive. God already knows what you are thinking, so honesty matters more than fancy words. A good way to begin is by saying something like, 'God, help me know you more.' There are more tips on the Growing page, but for now, prayer is simply speaking honestly with God."
    },
    {
        title: "How do I read the Bible?",
        content: "Reading the Bible can feel overwhelming at first, so it helps to start in a clear place. A good place to begin is with the Gospels: Matthew, Mark, Luke, or John. These books focus on the life, teaching, death, and resurrection of Jesus. Gospel means 'good news,' so these books are about the good news of Jesus Christ. When you read, do not just rush through it. Ask questions like: What does this show me about God? What does this show me about people? What is Jesus teaching here? Even reading a small section each day can help you grow."
    },
    {
        title: "How can I get plugged into a spiritual community?",
        content: "Christianity was never meant to be lived alone. A spiritual community helps you grow, ask questions, be encouraged, and stay grounded. A good step is finding a local church that teaches the Bible and points people to Jesus. You can also join a Bible study, a small group, or a campus ministry. Try to be all-in at these spaces. Introduce yourself, ask questions, attend regularly, volunteer, and build real friendships. It can feel awkward at first, but community becomes easier when you keep showing up."
    },
    {
        title: "Fun fact about Christianity!",
        content: "The Bible was written by over 40 authors across about 1500 years. It includes history, poetry, letters, prophecy, wisdom, and eyewitness accounts. Even though it was written by many different people in many different times, Christians believe it tells one big story. The story is God creating the world and loving his creation (humans specifically), people falling into sin, and God making a way for us to be restored through Jesus."
    }
]

function toggleTopic(index) {
    activeIndex.value = activeIndex.value === index ? null : index
}
// this runs when a topic is clicked
// this line toggles the accordion open or closed
// if the clicked topic is already ope,  close it
// if it is closed, it opens it
</script>

<template>
    <section class="page">
        <!-- main container for the page -->

        <div class="content-wrap">
            <!-- centers the content and controls width -->

            <div class="title-box">
                <h2>Beginning in the Christian Faith</h2>
            </div>

            <div class="accordion-list">
                <!-- container for the accordion list -->

                <div v-for="(topic, index) in topics" :key="index" class="accordion-item">

                    <button class="accordion-header" @click="toggleTopic(index)">
                        {{ topic.title }}
                        <!-- vue inserts the title from the object -->
                        <span class="accordion-symbol">{{ activeIndex === index ? "-" : "+" }}</span>
                        <!-- this arrow changes depending on whether topic is open -->
                    </button>

                    <div v-if="activeIndex === index" class="accordion-content">
                        <!-- this only appears if the topic is currently active -->
                        <p>{{ topic.content }}</p>
                        <!-- displays the content text -->
                    </div>

                </div>

            </div>
            <div class="next-page-box">
                <!-- this button moves the user to the next stage of the site -->
                <!-- it keeps the same get started idea from the home page -->

                <button class="large-button" @click="goToGrowing">
                    Continue to Growing
                </button>
            </div>

            <section class="bottom-images">
                <div class="image-row">
                    <!-- same structure reused so styling stays consistent -->

                    <div class="bottom-image-box">
                        <img src="/cross.jpeg" alt="Bible Study">
                    </div>
                    <!-- this is the same formatting as teh otehr pages  -->



                </div>
            </section>

        </div>

    </section>
</template>

<style scoped>
@media (max-width: 700px) {
    .page {
        padding: 30px 14px 50px;
    }

    .topic-title {
        padding: 16px 18px;
    }

    .topic-panel {
        padding: 18px;
    }
}
</style>