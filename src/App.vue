<script setup>
//<script setup> is the part where we write JavaScript for this Vue file.
import { ref, onMounted, onBeforeUnmount } from 'vue'
//ref allows data to be dynamic. i can interact between pages and it tracks and updates

import NavBar from './components/NavBar.vue'
import Home from './components/Home.vue'
import Beginning from './components/Beginning.vue'
import Growing from './components/Growing.vue'
import Teaching from './components/Teaching.vue'
import Calculator from './components/Calculator.vue'
import Cart from './components/Cart.vue'
import Footer from './components/Footer.vue'
import { restoreSignedInCartFromFirebase } from './firebase'
//obviously these are each of the page names. the app.vue is the main controller that pulls other pages in 

const currentPage = ref('home')
const cartCount = ref(0)
// this will obviously be used for count in navbar

//i want the first page that opens to be the home page, this is why it is set to home. 
//and tehn vue watches for it to change
function changePage(page) {
  currentPage.value = page
}
//this changes the current pagge

function updateCartCount() {
  // this has to match the same localStorage key used on the other pages
  const cart = JSON.parse(localStorage.getItem('cartItems')) || []
  cartCount.value = cart.length
}
// method for cart number. this checks local storage and updates the number over the cart tab



function handleStorageChange() {
  updateCartCount()
}
// this just keeps the cart count in sync if localStorage changes

onMounted(async () => {
  // if a user was already remembered on this browser, this pulls their saved cart from firebase
  // then the navbar count should match their real cart instead of an old local one
  try {
    await restoreSignedInCartFromFirebase()
  } catch (error) {
    console.error('Error restoring saved cart:', error)
  }

  updateCartCount()

  // this event helps if localStorage changes in another tab too
  window.addEventListener('storage', handleStorageChange)
})

onBeforeUnmount(() => {
  window.removeEventListener('storage', handleStorageChange)
})
</script>

<template>
  <!-- the template is the HTML like part that determines what shows up on the screen. 
 my vue willl read this and connect this to variables and functions from script section -->
  <div class="app-shell">
    <!-- this is important becuase it is my outer wrapinig of the website. it gives it all page structure and styling  -->
    <NavBar :currentPage="currentPage" :cartCount="cartCount" @change-page="changePage" />
    <!-- this makes it so that the correct page is open.  -->
    <!-- @change-page="changePage" listens for an event called change-page coming up from NavBar -->
    <!-- it runs the chagePage function.  and basically the navbar can tell the app.vie which page was clicked-->

    <main class="main-content">
      <!-- main is for the thing that will be open -->
      <Home v-if="currentPage === 'home'" @change-page="changePage" />
      <Beginning v-if="currentPage === 'beginning'" @change-page="changePage" />
      <Growing v-else-if="currentPage === 'growing'" @cart-updated="updateCartCount" @change-page="changePage" />
      <Teaching v-else-if="currentPage === 'teaching'" @cart-updated="updateCartCount" />
      <Calculator v-else-if="currentPage === 'calculator'" />
      <Cart v-else-if="currentPage === 'cart'" @cart-updated="updateCartCount" />
    </main>
    <!-- this section basically send the user to the right location. when they press a button on the navbar, it sends them to the one that they pressed. and if they press the same one, they stay there -->
    <Footer @change-page="changePage" />
  </div>
</template>
