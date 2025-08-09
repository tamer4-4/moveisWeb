let Header = document.createElement("Header");
let content = document.createElement("div");
let footter = document.createElement("footer");
let inputNameMovie = document.createElement("input");
let btnNameMovie = document.createElement("button");
let inputDiv = document.createElement("div");

// argument for element

document.body.prepend(footter);
document.body.prepend(content);
document.body.prepend(inputDiv);
inputDiv.appendChild(inputNameMovie);
inputDiv.appendChild(btnNameMovie);
document.body.prepend(Header);
//input
inputNameMovie.setAttribute("type", "text")
inputNameMovie.setAttribute("placeholder", "Search By Title Movie")
inputNameMovie.id = "inp"
btnNameMovie.id = "btn"
inputDiv.style.cssText = `
               margin:15px 0 0 0;
               display: flex;
               justify-content: center;
               align-items: center;
               
`;
btnNameMovie.textContent = "Search"
btnNameMovie.addEventListener("click",(name)=>{
   if(inputNameMovie.value === "")return  alert("Enter Name movie");
  name  =  inputNameMovie.value;
  inputNameMovie.value = ""
  content.innerHTML = ""

   GetMovies(name)
   
})
//Header

Header.className = "website-head";
let logo = document.createElement("h2");
logo.textContent = "TAMER";
Header.prepend(logo);
let list = document.createElement("ul");
Header.appendChild(list);
let ele1 = document.createElement("li");
ele1.textContent = "Home";
list.appendChild(ele1);
let ele2 = document.createElement("li");
ele2.textContent = "About";
list.appendChild(ele2);
let ele3 = document.createElement("li");
ele3.textContent = "service";
list.appendChild(ele3);
let ele4 = document.createElement("li");
ele4.textContent = "Contant";
list.appendChild(ele4);

Header.style.cssText = `
display:flex;
padding : 20px;
background-color:rgba(207, 211, 206, 0.8);
justify-content:space-between;
align-items:center;
 height: 30px;
`;
logo.style.cssText = `
color:green;
    font-size: 30px;
   font-weight: bold;
   

`;
list.style.cssText = `
display:flex;
gap:10px;
font-size: 20px;
list-style:none;
color:rgba(33, 36, 32, 1);
`;
 ///content

   content.style.cssText = `
            display : flex;
            padding:20px;
            flex-wrap: wrap;
            justify-content:center;
            gap:20px;
            min-height:calc(100vh - 142px);
            box-sizing: border-box
            `;

async function GetMovies(searchByName) {
  let respons = await fetch(
    `https://www.omdbapi.com/?apikey=3fec758&s=${searchByName}`
  );
  let json = await respons.json();

  for (let movie of json.Search) {
 
    let product = document.createElement("div");
    let span = document.createElement("span");
    let img = document.createElement("div");
    let imgURl = document.createElement("img");
    let con = document.createElement("div");
    let textMove = document.createElement("h3");
    let textMove2 = document.createElement("h3");
    span.textContent = movie.Title;
    con.style.cssText = `
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        flex-wrap: wrap;
     
     `;
    span.style.cssText = `
            font-size:20px;
            color:black;
            display:block;
            margin-bottom:10px;
            margin-top:10px;



            `;
    product.className = "product";
    textMove2.textContent = `
     Year : ${movie.Year}

    `;
    textMove.textContent = `
     Type : ${movie.Type}
    
    `;
    content.appendChild(product);
    product.style.cssText = `
            padding:20px;
            background-color:rgba(184, 180, 180, 1);
            width:calc(25% - 40px);
            box-sizing:border-box;
            text-align : center;
            color:rgba(105, 102, 102, 1);
            border-radius:6px;



            `;
    imgURl.src = movie.Poster;
    imgURl.alt = movie.Title;
    imgURl.style.cssText = `
            margin:10px;
            border-radius : 8px ;
            width:65%;


            `;
    product.prepend(con);
    con.prepend(textMove);
    con.prepend(textMove2);
    product.prepend(img);

    img.prepend(imgURl);
    product.prepend(span);
  }
  
  
}

GetMovies("Harry Potter");
