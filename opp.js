let or = 31
const monthname = ["Հունվար", "Փետրվար", "Մարտ", "Ապրիլ", "Մայիս", "Հունիս", "Հուլիս", "Օգոստոս","Սեպտեմբեր", "Հոկտեմբեր", "Նոյեմբեր", "Դեկտեմբեր"]
//[31, 28/29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
const dayname = ["Երկ", "Երե", "Չոր", "Հին", "Ուր", "Շաբ", "Կիր"]
for(let m=2025; m<2035; m++){
    document.write(m)
    document.write("<div class='year'>")
for(let i=0; i<12; i++){ 
    if(i == 1){
    or = 28
    }else if(i == 3 || i == 5 || i == 8 || i == 10){
    or = 30
    }else{
    or = 31
    }
    document.write("<div class='month'>")
    document.write("<h1>")
    document.write(monthname[i])
    document.write("</h1>")
for(let g = 0; g<7; g++){
    document.write("<div class='day'>")
   document.write(dayname[g]) 
   document.write("</div>")
}
    for(let j = 1; j<=or; j++){
        document.write("<div class='day'>")
        document.write(j)
    document.write("</div>")
}
      document.write("</div>")
}
document.write("</div>")
}