
//based on the month
const signs = [
    "Capricorn", "Aquarius","Pisces", "Aries", "Taurus", "Gemini",
    "Cancer","Leo","Virgo","Libra","Scorpio", "Sagittarius","Capricorn"
    
];


//based on the date
const compliments = [
  "You're a shining star in the universe!",
  "Your energy is truly cosmic ✨",
  "You light up every room you enter.",
  "You radiate positive energy.",
  "You have a heart as bright as the sun.",
  "You're as rare as a lunar eclipse.",
  "The stars envy your brilliance.",
  "You bring calm like a moonlit night.",
  "You're written in the constellations!",
  "You sparkle like stardust.",
  "Your kindness moves galaxies.",
  "You glow with celestial beauty.",
  "Your wisdom is like an ancient star.",
  "You're the reason the sun rises smiling.",
  "You're a supernova of inspiration.",
  "The universe sings in your presence.",
  "Your soul shines brighter than Sirius.",
  "You're a cosmic miracle.",
  "You have the power of a thousand suns.",
  "You're a living constellation.",
  "Your aura glows with galactic grace.",
  "You align hearts like planets in orbit.",
  "You brighten even the darkest skies.",
  "You're made of kindness and cosmic dust.",
  "You’re a meteor of joy blazing through life.",
  "You bring warmth like a solar flare.",
  "You have gravity that pulls people to you.",
  "You leave sparkles wherever you go.",
  "You're the North Star to many souls.",
  "You bring magic to the mundane.",
  "You're proof the universe loves beauty."
];

//size is 20
const victimThoughts = [
  "No one ever appreciates what I do.",
  "People always take me for granted.",
  "Everyone is out to get me.",
  "I always end up being the one who gets hurt.",
  "No matter what I do, it's never good enough.",
  "Others always try to control my life.",
  "People only talk to me when they need something.",
  "I'm always the one who has to sacrifice.",
  "Nobody truly understands what I go through.",
  "I never get the same support I give others.",
  "They just want to blame me for everything.",
  "Everyone else has it easier than me.",
  "People constantly misunderstand me on purpose.",
  "I give and give, but get nothing in return.",
  "Why does everything bad happen to me?",
  "They always make me feel like the villain.",
  "I’m the only one who truly cares, and look how I’m treated.",
  "If I say how I feel, they’ll just ignore me anyway.",
  "It’s always me who has to fix everything.",
  "People use my kindness against me."
];

//recommendation

const lifeRecommendations = [
  "Trust yourself — you’re capable of amazing things.",
  "Be kind, even when it’s hard.",
  "Start your day with gratitude.",
  "Focus on progress, not perfection.",
  "Nurture your relationships — they are your true wealth.",
  "Take care of your health — mind, body, and soul.",
  "Let go of what you can't control.",
  "Celebrate small wins — they lead to big change.",
  "Make time for the things that bring you peace.",
  "Speak your truth with calm and confidence.",
  "Set boundaries without guilt.",
  "Surround yourself with people who uplift you.",
  "Be curious — keep learning and growing.",
  "Embrace failure as a stepping stone.",
  "Slow down — joy often lives in the present moment.",
  "Value experiences over possessions.",
  "Forgive to free your own heart.",
  "Do something kind today without expecting anything back.",
  "Rest is not a reward — it’s a necessity.",
  "Let your passions guide your path.",
  "Say no to things that drain you.",
  "Your journey is unique — don’t compare it to others.",
  "Take time to understand yourself.",
  "Laugh often — it heals more than you think.",
  "Visualize the life you want, then move toward it.",
  "Stay open to new opportunities — even unexpected ones.",
  "Make decisions from love, not fear.",
  "Declutter your space and your mind.",
  "You’re not behind — you're on your own timeline.",
  "Believe that something wonderful is always possible."
];

// future prediction
const predictOthersFuture = [
  "You are going to achieve something remarkable soon.",
  "I see great success coming your way.",
  "Your hard work will soon be rewarded beyond your expectations.",
  "Someone special is about to enter your life.",
  "You’re on the path to discovering your true purpose.",
  "A big opportunity is waiting for you just around the corner.",
  "You’ll soon leave behind what no longer serves you.",
  "In the near future, you’ll experience a powerful transformation.",
  "You will rise above every challenge you’re facing now.",
  "Your ideas are going to inspire many people.",
  "Soon, you’ll be in a place where peace and clarity guide you.",
  "Your journey will lead you to unexpected happiness.",
  "You’re destined to lead and influence others.",
  "An unexpected blessing is on its way to you.",
  "Your talents will be recognized in a big way.",
  "You’re about to find the clarity you’ve been seeking.",
  "Your energy will attract the right people and opportunities.",
  "Soon, you’ll understand why everything happened the way it did.",
  "Your future holds more joy than you can imagine right now.",
  "Everything you're dreaming of is already on its way to you."
];


const form= document.querySelector('#astroForm')
form.addEventListener('submit',(event)=>{ //while submiting the form 
    event.preventDefault();
   const name=document.getElementById('name').value; //taking the value of the name
   const surname=document.getElementById('surname').value; //taking the value of surname

   const day=Number(document.getElementById('day').value); //taking the value of the day
   const month=Number(document.getElementById('month').value); //taking the value of the month
   const year=Number(document.getElementById('year').value); //taking the value of the year

   const result= document.getElementById('result'); //select the result section
   const first_message=`Hello ${name} ${surname} ,` //select the first_message to display on the result section
   const second_messsage=`Your Zodiac sign is ${signs[month-1]} .` //select the second_message to display on the result section
   const third_message=compliments[day-1]

   let index=Math.floor(Math.random()*20)
   const fourth_message=victimThoughts[index]

  index=(name.length * surname.length * day * month)%30
   
  const fifth_message=lifeRecommendations[index];

  index=(day * month * year)%20
  const sixth_message=predictOthersFuture[index];


   result.innerHTML=`${first_message} ${second_messsage} ${third_message} . ${fourth_message}  Your Recommendation for You: ${fifth_message} Your futher prediction is: ${sixth_message}`
})

