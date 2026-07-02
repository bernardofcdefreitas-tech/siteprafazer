const conteiner = document.getElementById("card-conteiner")


const cardsListagem = [
    { id: 1, titulo: "Boné Lacoste Sport Preto", subtitulo: "Boné esportivo preto da Lacoste com design moderno, tecido leve e o clássico crocodilo bordado.", imagem: "../imagens/produtos/bonesport-preto.png", botão: "Comprar" },
    { id: 2, titulo: "Polo Miamzi Open Verde", subtitulo: "Polo verde do Lacoste inspirada no Miami Open, com visual esportivo, tecido confortável e estilo elegante para o dia a dia.", imagem: "../imagens/produtos/pololacoste-verde.png", botão: "Comprar" },
    { id: 3, titulo: "Chinelo Lacoste Masculino Serve Slide 2.0- Off White", subtitulo: "Chinelo Lacoste Serve Slide 2.0 Off White com design moderno, confortável e ideal para um visual casual e elegante no dia a dia.", imagem: "../imagens/produtos/chinelo-slide.png", botão: "Comprar" },
    { id: 4, titulo: "Jaqueta Edição Miami Open para Rebatedores", subtitulo: "Boné esportivo preto da Lacoste com design moderno, tecido leve e o clássico crocodilo bordado.", imagem: "../imagens/produtos/agasalho-miami-open.png", botão: "Comprar" },

];

cardsListagem.forEach((card) => {

    const cardHTML = `
                <div class="card">
                  <img src="${card.imagem}" alt="${card.titulo}" class="card-img">
                  <div class="card-content">
                     <h2 class="card-titulo">${card.titulo}</h3>
                     <p class="card-subtitulo">${card.subtitulo}</p>
                     <button class="btn btn-success">${card.botão}</button>
                  </div>
               </div>
           `;

    conteiner.innerHTML += cardHTML;
});

function verDetalhes(id) {
    localStorage.setItem("cardSelecionadoId", id); 
    window.location.href = "./detalhes/index.html";
}