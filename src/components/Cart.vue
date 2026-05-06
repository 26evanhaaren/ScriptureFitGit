<script setup>
import { ref, onMounted, computed } from 'vue'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import {
    db,
    saveStoredUserToBrowser,
    loadStoredUserFromBrowser,
    clearStoredUserFromBrowser,
    saveSimpleUserProfile,
    saveCartForUser,
    loadCartForUser
} from '../firebase'
// // (this is what triggers the email)
// import { collection, addDoc } from 'firebase/firestore'
// import { db } from '../firebase'
// // using the existing firebase connection

// this holds all items in the cart
const cartItems = ref([])

//  account inputs
const accountName = ref('')
const accountEmail = ref('')

// this stores who is "signed in" for this browser
// again not true auth., just a remembered profile for the project
const currentUser = ref(null)

// small status messages under the buttons
const accountMessage = ref('')
const emailMessage = ref('')

// lets me disable buttons while stuff is submitting
const isSavingAccount = ref(false)
const isSending = ref(false)

const emit = defineEmits(['cart-updated'])
// this lets app.vue know when something got removed
// then the navbar number can go down right away

// will load items when page opens
const loadCart = () => {
    cartItems.value = JSON.parse(localStorage.getItem('cartItems')) || []
}

// asynchronous: saves cart locally + syncs it to firebase if a user is remembered, will run while the main task goies
const syncCartEverywhere = async () => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems.value))

    if (currentUser.value?.email) {
        try {
            await saveCartForUser(currentUser.value.email, cartItems.value)
        } catch (error) {
            console.error('Error syncing cart:', error)
        }
    }
}

// remove item from cart
const removeFromCart = async (id) => {
    cartItems.value = cartItems.value.filter(item => item.id !== id)
    await syncCartEverywhere()
    emit('cart-updated')
}

//this checks to make sure it is an actual email
const emailLooksValid = computed(() => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(accountEmail.value.trim())
})

// this builds a simple plain text version of the cart
// later this same info can be used in a real email body
// const buildCartEmailText = () => {
//     const lines = cartItems.value.map((item, index) => {
//         return `${index + 1}. ${item.title}
// Type: ${item.type}
// Description: ${item.description}
// Link: ${item.link}`
//     })

//     return `Here are the items from your ScriptureFit cart:

// ${lines.join('\n\n')}

// Thank you for using ScriptureFit.`
// }

// this builds a plain text email from whatever is currently in the cart. while it loops through the cart and adds each title, type, description, and link
function buildCartEmailText() {
    let text = 'Here are your ScriptureFit resources:\n\n'

    cartItems.value.forEach((item, index) => {
        text += `${index + 1}. ${item.title}\n`
        text += `Type: ${item.type}\n`
        text += `Description: ${item.description}\n`
        text += `Link: ${item.link}\n\n`
    })

    text += 'Thank you for using ScriptureFit.'

    return text
}
// this is the simple account/profile save
// it remembers the user on this browser and also loads their saved firebase cart
const saveAccount = async () => {
    accountMessage.value = ''

    if (!accountName.value.trim()) {
        accountMessage.value = 'Please enter your name.'
        return
    }

    if (!emailLooksValid.value) {
        accountMessage.value = 'Please enter a valid email address.'
        return
    }

    isSavingAccount.value = true

    try {
        const savedUser = await saveSimpleUserProfile(accountName.value, accountEmail.value)

        currentUser.value = savedUser
        saveStoredUserToBrowser(savedUser)

        // first, get whatever cart this user already had saved in firebase. it is based on email not username
        const firebaseCart = await loadCartForUser(savedUser.email)

        // this keeps any cart items already on this browser before signing in
        const localCart = cartItems.value

        // this combines the firebase cart and local cart
        // it also avoids adding the same item twice if the ids match
        const mergedCart = [...firebaseCart]

        localCart.forEach(localItem => {
            const alreadyExists = mergedCart.some(firebaseItem => firebaseItem.id === localItem.id)

            if (!alreadyExists) {
                mergedCart.push(localItem)
            }
        })

        // now the visible cart becomes the combined cart
        cartItems.value = mergedCart

        // save the combined cart locally
        localStorage.setItem('cartItems', JSON.stringify(mergedCart))

        // then save the combined cart back to firebase
        await saveCartForUser(savedUser.email, mergedCart)

        // tells app.vue/navbar that the cart number may have changed
        emit('cart-updated')

        accountMessage.value = 'You are signed in, and your saved cart was loaded.'
    } catch (error) {
        console.error('Error saving account:', error)
        accountMessage.value = 'Something went wrong while saving your account.'
    } finally {
        isSavingAccount.value = false
    }
}

// this signs them out only from this browser
// i am not deleting their firebase doc or cart, just  locally
const signOutProfile = () => {
    currentUser.value = null
    clearStoredUserFromBrowser()

    // clears the local cart from this browser so another person does not see it
    cartItems.value = []
    localStorage.removeItem('cartItems')

    accountName.value = ''
    accountEmail.value = ''

    emit('cart-updated')

    accountMessage.value = 'You were signed out on this browser.'
}


// this runs when the user clicks "Send Me Email of Items"
// it does not send the email directly from Vue
// instead, it creates a document in the Firestore "mail" collection
// then Firebase Trigger Email can read that document and send the email
async function sendCartEmailRequest() {
    emailMessage.value = ''

    // make sure they typed something in the email box first
    if (!accountEmail.value || accountEmail.value.trim() === '') {
        emailMessage.value = 'Please enter your email above first.'
        return
    }

    // make sure the email has a normal email format
    if (!emailLooksValid.value) {
        emailMessage.value = 'Please enter a valid email address.'
        return
    }

    // do not let someone send an email with no resources in the cart
    if (cartItems.value.length === 0) {
        emailMessage.value = 'Your cart is empty. Add a resource before sending.'
        return
    }

    // this disables the button while the firebase request is happening
    isSending.value = true

    try {
        const emailText = buildCartEmailText()

        // this creates the mail document that the Firebase email extension uses
        await addDoc(collection(db, 'mail'), {
            to: [accountEmail.value.trim().toLowerCase()],
            message: {
                subject: 'Your ScriptureFit Resources',
                text: emailText
            },
            createdAt: serverTimestamp()
        })

        emailMessage.value = 'Your resources have been sent to your email!'
    } catch (error) {
        console.error('Error sending email:', error)
        emailMessage.value = 'Something went wrong sending your email.'
    } finally {
        // this turns the button back on whether the request worked or failed
        isSending.value = false
    }
}


// run when page loads
onMounted(async () => {
    loadCart()

    // if there is already a remembered user on this browser,
    // fill the boxes back in so it feels more like they are signed in
    const storedUser = loadStoredUserFromBrowser()

    if (storedUser) {
        currentUser.value = storedUser
        accountName.value = storedUser.name || ''
        accountEmail.value = storedUser.email || ''

        // pull the cart from firebase when they come back
        try {
            const savedCart = await loadCartForUser(storedUser.email)
            cartItems.value = savedCart
            localStorage.setItem('cartItems', JSON.stringify(savedCart))
            emit('cart-updated')
        } catch (error) {
            console.error('Error loading saved cart:', error)
        }
    }
})
</script>

<template>
    <section class="page">
        <div class="content-wrap">

            <div class="title-box">
                <h2>Your Cart</h2>
            </div>

            <!-- explainig message -->
            <div class="cart-message">
                Everything on this site is free. Create a simple account below with your name and email so your cart
                can still be here when you come back.
            </div>

            <!-- sign in / account box -->
            <div class="account-box">
                <h3>Create Account / Sign In</h3>
                <p class="account-help">
                    This is a simple profile system for the project. It remembers your name, email, and cart on this
                    browser.
                </p>

                <div class="account-form">
                    <input v-model="accountName" type="text" placeholder="Enter your name" class="account-input" />

                    <input v-model="accountEmail" type="email" placeholder="Enter your email address"
                        class="account-input" />
                </div>

                <div class="account-buttons">
                    <button class="save-account-button" @click="saveAccount" :disabled="isSavingAccount">
                        {{ isSavingAccount ? 'Saving...' : 'Save Account Info/Sign In' }}
                    </button>

                    <button v-if="currentUser" class="signout-button" @click="signOutProfile">
                        Sign Out
                    </button>
                </div>

                <p v-if="currentUser" class="signed-in-text">
                    Signed in as <strong>{{ currentUser.name }}</strong> ({{ currentUser.email }})
                </p>

                <p v-if="accountMessage" class="account-status">
                    {{ accountMessage }}
                </p>
            </div>

            <!-- empty cart -->
            <div v-if="cartItems.length === 0" class="empty-cart">
                Your cart is empty.
            </div>

            <!-- cart items -->
            <div v-else class="cart-list">

                <!-- loop through items -->
                <div v-for="item in cartItems" :key="item.id" class="cart-card">

                    <!-- image -->
                    <div class="cart-image-box">
                        <img :src="item.image" :alt="item.title" />
                    </div>

                    <!-- info -->
                    <div class="cart-info">
                        <p><strong>{{ item.type }}</strong></p>
                        <h3>{{ item.title }}</h3>
                        <p>{{ item.description }}</p>

                        <!-- link -->
                        <a class="book-link" :href="item.link" target="_blank" rel="noopener noreferrer">
                            Go to Resource
                        </a>
                    </div>

                    <!-- remove button -->
                    <div class="cart-actions">
                        <button class="remove-button" @click="removeFromCart(item.id)">
                            Remove
                        </button>
                    </div>

                </div>
            </div>

            <!-- email request section -->
            <div class="email-request-box">
                <h3>Send Me Email of Items</h3>
                <p class="email-help">
                    This saves an email request using the name and email from the account box above.
                </p>

                <div class="email-form">
                    <button class="email-button" @click="sendCartEmailRequest" :disabled="isSending">
                        {{ isSending ? 'Sending...' : 'Send Me Email of Items' }}
                    </button>
                </div>

                <p v-if="emailMessage" class="email-status">
                    {{ emailMessage }}
                </p>
            </div>

            <!-- disclaimer -->
            <div class="disclaimer-box">
                Disclaimer: This is a simple profile system for this project and is not a password protected account.
                Emails will be stored in Firebase and not shared with other vendors.
            </div>

        </div>
    </section>
</template>

<style scoped>
/* this message box gives the user a quick reminder about what the cart is for. it is seperate from the actual cart items so the page does not feel confusing */
.cart-message {
    background: #f7f7f7;
    border: 2px solid #7b6d5d;
    border-radius: 16px;
    padding: 18px 20px;
    color: #555;
    line-height: 1.6;
    margin-bottom: 24px;
    text-align: center;
}

/* this whole box is for saving the users name and email . with same styl*/
.account-box {
    background: #f7f7f7;
    border: 2px solid #7b6d5d;
    border-radius: 16px;
    padding: 24px 22px;
    margin-bottom: 24px;
    text-align: center;
}



/* this is the smaller heading inside the account box */

.account-box h3 {
    margin: 0 0 10px;
    color: #444;
    font-size: 1.4rem;
    font-style: italic;
}

/*  helper text under the account heading */
.account-help {
    margin: 0 0 18px;
    color: #555;
    line-height: 1.6;
}

/* 
 lines up the name and email inputs */
/* flex-wrap lets them move to another line if the screen is smaller */
.account-form {
    display: flex;
    gap: 12px;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    margin-bottom: 14px;


}

/*  account text boxes . width min keeps it from getting too wide but still lets it shrink on phones */
.account-input {
    width: min(100%, 320px);
    padding: 12px 14px;
    border: 2px solid #7b6d5d;
    border-radius: 12px;
    font-size: 1rem;
    background: white;
    color: #333;
}

/* this keeps the save and sign out buttons beside each other when there is room */
/* then they can wrap under each other on a smaller screen */
.account-buttons {
    display: flex;
    gap: 12px;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
}

/*  the orange save button */
.save-account-button {
    background-color: #f39a06;
    color: #fff;
    border: 2px solid #c67d00;
    border-radius: 12px;
    padding: 12px 18px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s ease;
}



/* makes the button feel clickable */
.save-account-button:hover {
    transform: translateY(-2px);


}



/* this style shows when the button cannot be clicked because it cannot hover*/

.save-account-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
}

/* the sihn out button */
.signout-button {
    background-color: #d9534f;
    color: white;
    border: 2px solid #922d2b;
    border-radius: 12px;
    padding: 12px 18px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s ease;


}

/* same small hover movement as the other buttons */
/* this keeps the buttons feeling consistant */
.signout-button:hover {
    transform: translateY(-2px);
}

/* this text shows the user what account info is currently being used */
/* it helps them know that their name/email was actually saved */
.signed-in-text {
    margin-top: 14px;
    margin-bottom: 0;
    color: #444;
    line-height: 1.6;
}

/* this is for quick status updates after saving account info */
/* font-weight helps the message stand out a little bit */
.account-status {
    margin-top: 14px;
    color: #444;
    font-weight: 600;
}

/* this appears when the cart has no items */
/* it still has a full box so the page does not look empty or broken */
.empty-cart {
    text-align: center;
    background: #f7f7f7;
    border: 2px solid #7b6d5d;
    border-radius: 16px;
    padding: 34px 18px;
    color: #444;
    font-size: 1.1rem;
    margin-bottom: 24px;
}

/* this holds all of the cart cards */
/* flex column stacks each selected resource on top of the next one */
.cart-list {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-bottom: 24px;
}

/* each cart item gets its own card */

/* grid gives me a spot for the image, the info, and the remove button */
.cart-card {
    background: #f7f7f7;
    border: 2px solid #7b6d5d;
    border-radius: 16px;
    padding: 20px;
    display: grid;
    grid-template-columns: 160px 1fr auto;
    gap: 20px;
    align-items: center;
}

/* this box controls the size of each book/resource image */
/* overflow hidden keeps weird image edges inside the rounded corners */
.cart-image-box {
    width: 160px;
    height: 190px;
    background: #ececec;
    border: 1px solid #bdbdbd;
    border-radius: 10px;
    overflow: hidden;
}

/* this makes the image fill the image box */
/* object-fit cover keeps it from getting stretched out */
.cart-image-box img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* this is the title for each cart item */
/* margin is small so the description stays close to it */
.cart-info h3 {
    margin: 0 0 10px;
    color: #333;
    font-size: 1.25rem;
}

/* this is the description text inside the cart card */
/* line-height makes it easier to read when the description is longer */
.cart-info p {
    margin: 0 0 12px;
    color: #555;
    line-height: 1.6;
}

/* this is the link to the book or resource */
/* underline showsit can be clicked */
.book-link {
    color: #0077aa;
    font-weight: 600;
    text-decoration: underline;
}

/* this wraps the remove button */
/* it keeps the button centered in its own grid column */
.cart-actions {
    display: flex;
    justify-content: center;
    align-items: center;
}

/* this button removes the item from the cart */
/* red is used here because it is a delete/remove action */


.remove-button {
    background-color: #d9534f;
    color: white;
    border: 2px solid #922d2b;
    border-radius: 12px;
    padding: 10px 18px;
    font-size: 0.98rem;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s ease;
}

/* small lift when hovering over remove */


.remove-button:hover {
    transform: translateY(-2px);
}

/* this box is for sending the cart items to the users email */
/* it is seperate from the account box because it is a different action */
.email-request-box {
    background: #f7f7f7;
    border: 2px solid #7b6d5d;
    border-radius: 16px;
    padding: 24px 22px;
    margin-bottom: 24px;
    text-align: center;
}

/* heading inside the email request box */
/* same style as the account heading so the page feels matched */
.email-request-box h3 {
    margin: 0 0 10px;
    color: #444;
    font-size: 1.4rem;
    font-style: italic;


}

/*       explains what happens when the user sends the email */
.email-help {
    margin: 0 0 18px;
    color: #555;
    line-height: 1.6;
}

/* this lines up the email input and send button. flex-wrap helps it work better on smaller screens */
.email-form {
    display: flex;
    gap: 12px;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;

}



/* this is the orange email button */
/* it matches the save button so the main actions feel related */
.email-button {
    background-color: #f39a06;
    color: #fff;
    border: 2px solid #c67d00;
    border-radius: 12px;
    padding: 12px 18px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s ease;
}

/* small hover lift for the email button */
.email-button:hover {
    transform: translateY(-2px);
}

/* this makes the email button look inactive when it is disabled */
.email-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
}

/* this is where email success or error messages can show */
.email-status {
    margin-top: 14px;
    color: #444;
    font-weight: 600;
}

/* this is the disclaimer at the bottom of the cart page */
/* it tells users how their email is being used, so I kept it visible but not too in yourface */
.disclaimer-box {
    background: #efefef;
    border: 2px solid #7b6d5d;
    border-radius: 16px;
    padding: 18px 20px;
    color: #555;
    text-align: center;
    line-height: 1.6;

}

/* when the screen gets smaller, the cart card turns into one column */
/* this keeps the image, text, and remove button from getting squished */
@media (max-width: 850px) {
    .cart-card {
        grid-template-columns: 1fr;
        text-align: center;
    }

    /* centers the image after the card changes to one column */
    .cart-image-box {
        margin: 0 auto;
    }



    /* keeps the remove button centered under the cart info */
    .cart-actions {
        justify-content: center;
    }
}

/* phone size changes */
/* these make the form buttons full width so they are easier to tap */
@media (max-width: 650px) {
    .page {
        padding: 30px 14px 50px;
    }

    .account-input,
    .save-account-button,
    .signout-button,
    .email-button {
        width: 100%;
    }
}
</style>