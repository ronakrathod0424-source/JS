const user ={
    username: 'jon',
    price : 900,

    welcomemessage: function(){
        console.log(`${this.username}, welcome to website`);
        console.log(this)
    }

}
user.welcomemessage()//output:- jon, welcome to website 
user.username = "nik"
user.welcomemessage()

function chai(){
    console.log(this);
}
chai()//output:- window object because chai function is called in global scope so this keyword refers to window object  