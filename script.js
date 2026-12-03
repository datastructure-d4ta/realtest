setInterval(()=>{
  const animate = document.getElementsByClassName("animate");
  let h1=animate[0];
  let p=animate[1];
  let dots = 0;
  if (!dots > 3){
    h1.textContent+=". ";
    p.textContent+=". ";
    dots++
  }else{
    h1.textContent="loading";
    p.textContent="It will be done soon";
    dots=0;
  }
}1000);
