var quotes= [
    '“Be yourself; everyone else is already taken.”― Oscar Wilde',
"“I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.”― Marilyn Monroe",
"“Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.”― Bernard M. Baruch",
"“You've gotta dance like there's nobody watching,Love like you'll never be hurt,Sing like there's nobody listening,And live like it's heaven on earth.”― William W. Purkey",
"“You only live once, but if you do it right, once is enough.”― Mae West",
"“Be the change that you wish to see in the world.”― Mahatma Gandhi",
"“In three words I can sum up everything I've learned about life: it goes on.”― Robert Frost",
"“To live is the rarest thing in the world. Most people exist, that is all.”― Oscar Wilde",
"“A friend is someone who knows all about you and still loves you.”― Elbert Hubbard",
"“To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.”― Ralph Waldo Emerson"
]
var lastindex=0;

var button=document.querySelector("button");
button.addEventListener('click',function(){
    do{
 var i = Math.floor(Math.random() * 10);
    }while(i==lastindex);
   var divide_quote=quotes[i].split('―');
document.querySelector('.quote-output').innerHTML=divide_quote[0] + `<br><br> --` +divide_quote[1];
lastindex=i;

})
