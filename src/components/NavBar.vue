<script setup>
defineProps({
    currentPage: String,
    cartCount: {
        type: Number,
        default: 0
    }
})
// this tells vue that this component expects a prop
// props are basically inputs coming down from the parent. App.vue
const emit = defineEmits(['change-page'])

// defineEmits allows this component to send events
// back up to the parent. this component can emitan event called "change-page"
function goTo(page) {
    emit('change-page', page)
}
// this function runs when a nav button is clicked.
// it sends a message to App.vue saying which page to switch to
</script>

<template>
    <nav class="navbar">
        <!-- this is the navigatoin bar at the topd -->
        <div class="logo-title">
            <!-- holds the logo image and a title -->
            <img src="/SFlogo.jpg" alt="ScriptureFit logo" class="logo" />
            <h1>ScriptureFit</h1>
        </div>

        <div class="links">
            <button :class="{ active: currentPage === 'home' }" @click="goTo('home')">Home</button>
            <!-- :class is vue dynamic styling. if currentPage equals 'home', the active class gets used -->
            <button :class="{ active: currentPage === 'beginning' }" @click="goTo('beginning')">Beginning</button>
            <button :class="{ active: currentPage === 'growing' }" @click="goTo('growing')">Growing</button>
            <button :class="{ active: currentPage === 'teaching' }" @click="goTo('teaching')">Teaching</button>
            <button :class="{ active: currentPage === 'calculator' }" @click="goTo('calculator')">Bible
                Calculator</button>
            <!-- <button :class="{ active: currentPage === 'about' }" @click="goTo('about')">About</button> -->

            <button class="nav-cart-button" :class="{ active: currentPage === 'cart' }" @click="goTo('cart')">
                <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
                Cart
            </button>
        </div>
    </nav>
</template>

<style scoped>
.navbar {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100px;

    display: flex;
    justify-content: space-between;
    align-items: center;

    background-color: orange;
    border-bottom: 4px solid #4d4d4d;

    padding: 0 40px;
    box-sizing: border-box;

    z-index: 1000;
    /* z-index is for stacking order(along z axis) */
}

.logo-title {
    display: flex;
    align-items: center;
    gap: 18px;
}

.logo {
    width: 80px;
    height: 80px;
}

h1 {
    font-size: 2.8rem;
    margin: 0;
    color: #444;
}

.links {
    flex: 1;
    justify-content: space-evenly;
}

button {
    background: transparent;
    border: none;
    font-size: 1.4rem;
    cursor: pointer;
    color: #444;
    padding: 10px 16px;
    border-radius: 12px;
    font-family: Georgia, serif;
    white-space: nowrap;

    /* prevents text wrapping */
}

button.active {
    background-color: #5a5a5a;
    color: white;
}

.nav-cart-button {
    position: relative;
    font-weight: normal;
}

/* this is only for the cart button in the navbar */
/* the otehr add to cart buttons on resource cards are different */

.cart-badge {
    position: absolute;
    top: -14px;
    left: 50%;
    transform: translateX(-50%);
    min-width: 24px;
    height: 24px;
    padding: 0 6px;
    border-radius: 999px;
    background-color: white;
    color: #444;
    border: 2px solid #444;
    font-size: 0.85rem;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
}

@media (max-width: 1100px) {
    .navbar {
        padding: 12px 20px;
    }

    .logo {
        width: 80px;
        height: 80px;
    }

    h1 {
        font-size: 2.7rem;
    }

    .links {
        flex-wrap: wrap;
        gap: 12px;
        justify-content: flex-start;
    }

    button {
        font-size: 1.4rem;
    }
}
</style>