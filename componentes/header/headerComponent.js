function header(){
    let header= document.createElement('header');
header.innerText="Tienda-";
header.className="header";

    let div=document.createElement('div');
    div.className="div";
    header.appendChild(div);

 //src
    let img=document.createElement('img')
    img.className="img";
    img.src="https://i.pinimg.com/736x/b5/bc/05/b5bc0575a82dc9f4d8413b3b181e01d9.jpg";
    div.appendChild(img);
    return header;

}


export {header}