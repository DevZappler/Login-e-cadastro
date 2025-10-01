function exportarjson(objeto, nomearquivo){
const jsonString = JSON.stringify(objeto, null, 2)
//criando blob
const blob = new Blob([jsonString], {type: 'application/json'});
//criando url temporaria
const url = URL.createObjectURL(blob);
//criando elemento "a"
const a = document.createElement('a');
//configurando link
a.href = url;
a.download = nomearquivo;
//add link ao corpo do documento
document.body.appendChild(a);
//simula um click
a.click();
//Libera a memoria
document.body.removeChild(a);
URL.revokeObjectURL(url);
}

//Função que coleta os dados de email e senha digitados pelo ususário assim que o mesmo clica em login
    function coletadadoslogin(){
        const login = document.getElementById("login").value
        const senha = document.getElementById("senha").value
//criando ojeto com os dados do usuario
        const entrada = [
            loginusuario = login,
            senhausuario = senha
        ]
//convertendo e exportando json
        exportarjson(entrada, 'dadosjsonlogin');
    }
//Função que cadastra o usuário
function coletadadoscadastro(){
//Definindo varáveis e coletando os dados
const nome = document.getElementById("idnome").value
const nick = document.getElementById("idnick").value
const email = document.getElementById("idemail").value
const genero = document.getElementById("idgenero").value
const data = document.getElementById("iddata").value
const senha = document.getElementById("idsenha").value
const repsenha = document.getElementById("idrepsenha").value

//Definindo variáveis necessarias para tratamento de possiveis falhas de preenchimento
const datanascimento = new Date(data + "T00:00:00");
const datacorte = new Date();
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
datacorte.setFullYear(datacorte.getFullYear() - 18);

//ifs que garantem que o usuário não cometa erros na hora do cadastro
if (nome == ""){
    alert("Insira um nome")
}
else if (nick == ""){
    alert("Insira um nick ")
    
}
else if (email == ""){
    alert("Insira um email")
}
else if(! regexEmail.test(email)){
    alert("Insira um email válido")
}

else if (genero == ""){
    alert("Selecione um gênero")
}
else if (data == ""){
    alert("Insira uma data de nascimento ")
}
else if (datanascimento > datacorte){
    alert("Você precisa ter no minimo 18 anos para fazer o cadastro")
} 
else if (datanascimento > new Date){
    alert("Insira uma data de nascimento válida")   
}
else if(senha == ""){
alert("insira uma senha")
}
else if(senha.length < 8){
alert("A senha deve ter pelo menos 8 caractéres")
}
else if(! /[a-z]/.test(senha)){
alert("A senha precisa ter pelo menos uma letra minúscula")
}
else if(! /[A-Z]/.test(senha)){
alert("A senha precisa ter pelo menos uma letra maiúscula")
}
else if(! /[0-9]/.test(senha)){
alert("A senha precisa ter pelo menos um número")
}
else if(! /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(senha)){
alert("A senha precisa ter pelo menos um caractére especial")
}
else if(senha != repsenha){
alert("As senhas não são iguais")
}
else{

//Array com os dados de cadastro do usuário
const novousuario = [

nomeusuario = nome,
nickusuario = nick,
emailusuario = email,
generousuario = genero,
nascimentousuario = data,
senhausuario = senha

]
//Convertendo e exportando para json
exportarjson(novousuario, 'dadosjsonnovousuario');
alert("Seu login será o nick que você digitou ")
}
}


