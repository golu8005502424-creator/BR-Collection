
/* =====================================
   BR COLLECTION - LOGIN JAVASCRIPT
===================================== */

// FIREBASE IMPORTS

import {
    auth,
    db,
    googleProvider,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    sendPasswordResetEmail,
    onAuthStateChanged,
    setDoc,
    doc,
    serverTimestamp
} from "./firebase.js";

import {
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";


// HTML ELEMENTS

const loginForm = document.getElementById("loginForm");

const registerForm = document.getElementById("registerForm");

const loginEmail = document.getElementById("loginEmail");

const loginPassword = document.getElementById("loginPassword");

const registerName = document.getElementById("registerName");

const registerEmail = document.getElementById("registerEmail");

const registerPassword = document.getElementById("registerPassword");

const confirmPassword = document.getElementById("confirmPassword");

const loginMessage = document.getElementById("loginMessage");

const registerMessage = document.getElementById("registerMessage");

const loginButton = document.getElementById("loginButton");

const registerButton = document.getElementById("registerButton");

const googleLogin = document.getElementById("googleLogin");

const forgotPassword = document.getElementById("forgotPassword");

const showRegister = document.getElementById("showRegister");

const showLogin = document.getElementById("showLogin");

const togglePassword = document.getElementById("togglePassword");


// SHOW MESSAGE

function showMessage(element, message, success = false) {

    if (!element) return;

    element.textContent = message;

    element.style.color = success ? "#557642" : "#b23b32";

}


// FRIENDLY FIREBASE ERRORS

function getFriendlyError(error) {

    const errorCode = error.code;

    const errors = {

        "auth/invalid-email":
            "Please enter a valid email address.",

        "auth/user-not-found":
            "No account found with this email.",

        "auth/wrong-password":
            "Incorrect password. Please try again.",

        "auth/invalid-credential":
            "Email or password is incorrect.",

        "auth/email-already-in-use":
            "This email is already registered.",

        "auth/weak-password":
            "Please choose a stronger password.",

        "auth/too-many-requests":
            "Too many attempts. Please try again later.",

        "auth/popup-closed-by-user":
            "Google login was cancelled.",

        "auth/network-request-failed":
            "Network error. Please check your internet.",

        "auth/operation-not-allowed":
            "This login method is not enabled in Firebase."

    };

    return errors[errorCode] ||
        "Something went wrong. Please try again.";

}


// SWITCH TO REGISTER FORM

if (showRegister) {

    showRegister.addEventListener("click", function(event) {

        event.preventDefault();

        loginForm.classList.add("hidden-form");

        registerForm.classList.remove("hidden-form");

        showMessage(loginMessage, "");

        showMessage(registerMessage, "");

    });

}


// SWITCH TO LOGIN FORM

if (showLogin) {

    showLogin.addEventListener("click", function(event) {

        event.preventDefault();

        registerForm.classList.add("hidden-form");

        loginForm.classList.remove("hidden-form");

        showMessage(loginMessage, "");

        showMessage(registerMessage, "");

    });

}


// SHOW / HIDE PASSWORD

if (togglePassword) {

    togglePassword.addEventListener("click", function() {

        if (loginPassword.type === "password") {

            loginPassword.type = "text";

            togglePassword.textContent = "HIDE";

            togglePassword.setAttribute(
                "aria-label",
                "Hide password"
            );

        } else {

            loginPassword.type = "password";

            togglePassword.textContent = "SHOW";

            togglePassword.setAttribute(
                "aria-label",
                "Show password"
            );

        }

    });

}


// EMAIL LOGIN

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const email = loginEmail.value.trim();

        const password = loginPassword.value;

        if (!email || !password) {

            showMessage(
                loginMessage,
                "Please enter email and password."
            );

            return;

        }

        loginButton.disabled = true;

        loginButton.textContent = "PLEASE WAIT...";

        showMessage(loginMessage, "");

        try {

            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            showMessage(
                loginMessage,
                "Login successful!",
                true
            );

            window.location.href = "index.html";

        } catch (error) {

            showMessage(
                loginMessage,
                getFriendlyError(error)
            );

        } finally {

            loginButton.disabled = false;

            loginButton.textContent = "LOGIN";

        }

    });

}


// CUSTOMER REGISTRATION

if (registerForm) {

    registerForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const name = registerName.value.trim();

        const email = registerEmail.value.trim();

        const password = registerPassword.value;

        const confirm = confirmPassword.value;


        // NAME VALIDATION

        if (name.length < 2) {

            showMessage(
                registerMessage,
                "Please enter your full name."
            );

            return;

        }


        // PASSWORD MATCH VALIDATION

        if (password !== confirm) {

            showMessage(
                registerMessage,
                "Passwords do not match."
            );

            return;

        }


        // PASSWORD LENGTH

        if (password.length < 6) {

            showMessage(
                registerMessage,
                "Password must be at least 6 characters."
            );

            return;

        }


        registerButton.disabled = true;

        registerButton.textContent = "CREATING ACCOUNT...";

        showMessage(registerMessage, "");

        try {

            // CREATE FIREBASE ACCOUNT

            const userCredential =
                await createUserWithEmailAndPassword(
                    auth,
                    email,
                    password
                );

            const user = userCredential.user;


            // SAVE CUSTOMER NAME

            await updateProfile(user, {
                displayName: name
            });


            // SAVE CUSTOMER DATA IN FIRESTORE

            await setDoc(
                doc(db, "customers", user.uid),
                {
                    uid: user.uid,
                    name: name,
                    email: email,
                    createdAt: serverTimestamp()
                }
            );


            showMessage(
                registerMessage,
                "Account created successfully!",
                true
            );

            window.location.href = "index.html";

        } catch (error) {

            showMessage(
                registerMessage,
                getFriendlyError(error)
            );

        } finally {

            registerButton.disabled = false;

            registerButton.textContent = "CREATE ACCOUNT";

        }

    });

}


// GOOGLE LOGIN

if (googleLogin) {

    googleLogin.addEventListener("click", async function() {

        googleLogin.disabled = true;

        googleLogin.textContent = "PLEASE WAIT...";

        showMessage(loginMessage, "");

        try {

            const result = await signInWithPopup(
                auth,
                googleProvider
            );

            const user = result.user;


            // SAVE / UPDATE CUSTOMER INFORMATION

            await setDoc(
                doc(db, "customers", user.uid),
                {
                    uid: user.uid,
                    name: user.displayName || "",
                    email: user.email || "",
                    photoURL: user.photoURL || "",
                    lastLogin: serverTimestamp()
                },
                {
                    merge: true
                }
            );


            showMessage(
                loginMessage,
                "Google login successful!",
                true
            );

            window.location.href = "index.html";

        } catch (error) {

            showMessage(
                loginMessage,
                getFriendlyError(error)
            );

        } finally {

            googleLogin.disabled = false;

            googleLogin.textContent = "Continue with Google";

        }

    });

}


// FORGOT PASSWORD

if (forgotPassword) {

    forgotPassword.addEventListener("click", async function(event) {

        event.preventDefault();

        const email = loginEmail.value.trim();

        if (!email) {

            showMessage(
                loginMessage,
                "Please enter your email address first."
            );

            loginEmail.focus();

            return;

        }

        try {

            await sendPasswordResetEmail(
                auth,
                email
            );

            showMessage(
                loginMessage,
                "Password reset email sent. Please check your inbox.",
                true
            );

        } catch (error) {

            showMessage(
                loginMessage,
                getFriendlyError(error)
            );

        }

    });

}


// CHECK LOGIN STATUS

onAuthStateChanged(auth, function(user) {

    if (user) {

        console.log(
            "Customer is logged in:",
            user.email
        );

    } else {

        console.log(
            "Customer is not logged in."
        );

    }

});


