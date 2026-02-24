
function evenidx (){
    let a = [3, 7, 2, 5, 10, 12, 12];
    for(i=0 ; i<a.length; i++)
    if(a[i] % 2 === 0){
        console.log(a[i]);
    }else{
        console.log("not even no");
    }
}
evenidx();

