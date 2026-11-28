let rock = document.querySelector('#isRock');
let paper = document.querySelector('#isPaper');
let scissor = document.querySelector('#isScissors');

const p = document.querySelector('.alert p');
const al = document.querySelector('.alert');
const uc = document.querySelector('#player-score');
const pn = document.querySelector('#computer-score');
const Loading = document.querySelector('.loading');


let userCount = 0;
let pcCount = 0;
let isLoading = false
let items = ["Rock","Paper","scissor"]


function handleLoad(isLoading, pcNum) {
    if (isLoading) {
        Loading.innerText = "PC is Picking....wait"
        p.innerText = "....";
        al.style.backgroundColor = "#7db3ff"
    } else {
        
        Loading.innerText = `PC choosed : ${items[pcNum]}`
    }
}

function pcMove(time) {
    return new Promise((resolve) => {
        setTimeout(() => {

            resolve(Math.floor(Math.random() * 3) + 1)


        }, time)
    })
}



async function Run(userNum) {
    if (isLoading) return;
    isLoading = true
    handleLoad(isLoading)


    let pcNum = await pcMove(2000);
    
    isLoading = false
    handleLoad(isLoading, pcNum-1)
    console.log(pcNum)


    // pcNum === 3;

    if (userNum === pcNum) {


        p.innerText = "Draw";
        al.style.backgroundColor = "#ffcc00"
    }
    else if (userNum === 1 && pcNum === 3 ||
        userNum === 2 && pcNum === 1 ||
        userNum === 3 && pcNum === 2
    ) {

        p.innerText = "User Wins";
        al.style.backgroundColor = "#00cd07"

        userCount = userCount + 1;


        uc.textContent = ('Player : ' + userCount)
    }
    else {


        p.innerText = "Pc Wins";
        al.style.backgroundColor = "#ff1e00"

        pcCount = pcCount + 1;

        pn.textContent = ('Computer : ' + pcCount)

    }




}







rock.addEventListener('click', () => Run(1));
paper.addEventListener('click', () => Run(2));
scissor.addEventListener('click', () => Run(3));


