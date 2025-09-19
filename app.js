const genBtn = document.getElementById('generate');
const datLi = document.getElementById('datLi');
const url= 'https://jsonplaceholder.typicode.com/posts';
genBtn.addEventListener('click',ftchApi)

async function ftchApi(){
    try{
        const ftchdata = await fetch(url);
        const jsonftch = await ftchdata.json();
        console.log("asdasd")
    }
    catch{
        console.log('error')
    }
}
function displayData(){
    
    datLi.appendChild();
}