let tittle = document.querySelector('.tittle')
let turn = 'x';
let square = []


function endgame (num1,num2,num3){
    tittle.innerHTML=`${square[num1]} is winner`
        document.getElementById('item'+num1).style.background ='#fac02d'
        document.getElementById('item'+num2).style.background ='#fac02d'
        document.getElementById('item'+num3).style.background ='#fac02d'

setInterval(function(){tittle.innerHTML += '.'},500)
setTimeout(function(){location.reload()},2000);
}


function winner ()
{
    for (let i = 1 ; i<10; i++ ){
        square[i] = document.getElementById('item' +i).innerHTML 
    }
    // row
    if (square[1] == square[2] && square[2] == square[3] && square [1]!= ''){
        endgame(1,2,3)
    }else if (square[4] == square[5] && square[5] == square[6] && square [4]!= ''){
        endgame(4,5,6)
    }else if (square[7] == square[8] && square[8] == square[9] && square [7]!= ''){
        endgame(7,8,9)
    }
    // cross
    else if (square[1] == square[5] && square[5] == square[9] && square [1]!= ''){
        endgame(1,5,9)
    }else if (square[3] == square[5] && square[5] == square[7] && square [3]!= ''){
        endgame(3,5,7)
    }
    // colomn
    else if (square[1] == square[4] && square[4] == square[7] && square [1]!= ''){
        endgame(1,4,7)
    }else if (square[2] == square[5] && square[5] == square[8] && square [2]!= ''){
        endgame(2,5,8)
    }else if (square[3] == square[6] && square[6] == square[9] && square [3]!= ''){
        endgame(3,6,9)
    }
    // else {
    //     setTimeout(function(){location.reload()},2000);
    // }
    // console.log (square)
}

function game (id){
    let element = document.getElementById(id)
    if(turn === 'x' && element.innerHTML == ''){
        element.innerHTML = 'x'
        turn ='o'
        tittle.innerHTML = 'O'
    }
    else if(turn === 'o' && element.innerHTML == ''){
        element.innerHTML = 'o'
        turn= 'x'
        tittle.innerHTML = 'X'
    }
    winner()

    // console.log(id)
}

function plus (num10, num20, num30){
    console.log(num10 + num20 + num30)
}
plus(10, 20, 70)
