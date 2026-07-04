let cardsEl=document.getElementById("cards");
let sumEl=document.getElementById("sum")
let messageEl=document.getElementById("message")
let hasBlackJack = false
let isAlive = false
let message = ""
let sum=0
let cards=[];
function getRandomCard(){
    let random= Math.floor(Math.random()*13)+1
    if(random>10){
        return 10
    }
    else if(random==1){
        return 11
    }
    else{
        return random
    }
}
function startGame(){
isAlive=true
let firstCard=getRandomCard();
let secondCard=getRandomCard();
cards=[firstCard,secondCard];
sum=firstCard+secondCard;
    renderGame()
}
function renderGame(){
cardsEl.textContent="Cards: "
sumEl.textContent="Sum: "
for(let i=0; i<cards.length;i++){
    cardsEl.textContent+=cards[i]+" "
}
sumEl.textContent+=sum;
if(sum<=20){
    message="Do you want to draw a new card?"
}
else if(sum===21){
    message="You've got BlackJack!"
    hasBlackJack=true
}
else{
    message="You're out of the game!"
    isAlive=false
}
messageEl.textContent=message
}
function newCard(){
    if(isAlive==true && hasBlackJack==false){
    let card=getRandomCard();
    cards.push(card)
    sum+=card
    renderGame()}
}
