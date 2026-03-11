let isArabic = true;

function toggleLanguage(){

document.querySelectorAll('[data-ar]').forEach(el =>{

el.innerText = isArabic ? el.getAttribute('data-en') : el.getAttribute('data-ar');

});

isArabic = !isArabic;

}


function speakText(){

const text = Array.from(document.querySelectorAll('[data-ar]'))

.map(el => el.innerText)

.join('. ');

const utter = new SpeechSynthesisUtterance(text);

utter.lang = isArabic ? 'ar-SA' : 'en-US';

speechSynthesis.speak(utter);

}


function setRating(rating){

const stars = document.querySelectorAll('.stars span');

stars.forEach((star,index)=>{

if(index < rating) star.classList.add('active');

else star.classList.remove('active');

});

if(rating === 5){

alert(isArabic ? 'شكراً على تقييمك الممتاز!' : 'Thank you for your excellent rating!');

}

}