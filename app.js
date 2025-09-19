const genBtn = document.getElementById('generate');
const datLi = document.getElementById('datLi');
const url= 'https://jsonplaceholder.typicode.com/posts';
genBtn.addEventListener('click',ftchApi)

async function ftchApi(){
    
    try{
        const ftchdata = await fetch(url);
        const jsonftch = await ftchdata.json();
        jsonftch.forEach(displayData);
        
    }
    catch{
        console.log('error')
    }
}
function displayData(x){
    const markup = 
    `<ul id="${x.id}">
      <li>Title: ${x.title}</li>
      <li>Body: ${x.body}</li>
    </ul>`;
    datLi.insertAdjacentHTML("beforeend", markup);

}