function check(){
    var word=document.getElementById("word").value
    var reverse='';
    for(var i=word.length -1;i>=0;i--)
    {
         reverse=reverse+word[i]
    }
    if(reverse.toLowerCase()==word.toLowerCase())
    {
        
        document.querySelector(".result").innerHTML="Word Is Palindrome"
        document.querySelector(".result").style.display=block
    }
    else{
        document.querySelector(".result").innerHTML="Word Is Not Palindrome"
document.querySelector(".result").style.block
    }
}