const firebaseApp = firebase.initializeApp({ 
 apiKey: "AIzaSyDawJ2XeJlyqG7HCvk11V9TwfsgzDS1oP8",
  authDomain: "login-a085f.firebaseapp.com",
  projectId: "login-a085f",
  storageBucket: "login-a085f.firebasestorage.app",
  messagingSenderId: "358415847744",
  appId: "1:358415847744:web:49450c708256ac49df2aa5",
  measurementId: "G-Y3VS9N6FTM"

 });
   const db = firebaseApp.firestore();
   const auth = firebaseApp.auth();

   const signUp=()=>{
    const email = document.getElementById("email").value; 
    const password = document.getElementById("password").value;
    console.log(email,password)
    firebase.auth().createUserWithEmailAndPassword( email, password)
  .then((result) => {
    // Signed up 
    document.write("you are signed up")
    console.log(result)
    // ...
  })
  .catch((error) => {
   console.log(error.code)
   console.log(error.message)
    // ..
  });
   }

   const signIn=()=>{
 const email = document.getElementById("email").value; 
    const password = document.getElementById("password").value;
   


firebase.auth().signInWithEmailAndPassword(email, password)
  .then((result) => {
    // Signed in 
    document.write("you are signed In")
    console.log(result)
    // ...
  })
  .catch((error) => {
   console.log(error.code)
   console.log(error.message)
  });
   }