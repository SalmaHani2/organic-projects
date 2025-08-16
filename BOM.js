const signinlink= document.querySelector('signin-link');
const signuplink= document.querySelector('signup-link');
const wrapper= document.querySelector('wrapper');
signuplink.addEventListener('click',()=>{
  wrapper.classList.toggle('active');
});

signinlink.addEventListener('click',()=>{
  wrapper.classList.toggle('active');
});