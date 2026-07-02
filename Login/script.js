const alterarSenha = (eventrec) => {

   
    event.preventDefault(eventrec);

    // pega os campos
    const nome = document.getElementById("nomeusuario");
    const senha = document.getElementById("senhausuario");

  
    let usuarios = JSON.parse(localStorage.getItem("usuariosLacoste"));

    
    if (!usuarios) {
        alert("Nenhum usuário cadastrado ainda!");
        return;
    }

    
    const usuarioEncontrado = usuarios.find(
        (item) => item.nome === nome.value
    );


    if (!usuarioEncontrado) {
        alert("Usuário não encontrado!");
        return;
    }

    
    usuarioEncontrado.senha = senha.value;

    
    localStorage.setItem("usuariosLacoste", JSON.stringify(usuarios));

    alert("Senha atualizada com sucesso!");
}