const conteiner = document.getElementById("detalhe-container")

const cardsListagem = [
    { id: 1, titulo: "Boné Lacoste Sport Preto", subtitulo: "Boné esportivo preto da Lacoste com design moderno, tecido leve e o clássico crocodilo bordado.", imagem: "../imagens/produtos/bonesport-preto.png", botao: "Comprar" },
    { id: 2, titulo: "Polo Miami Open Verde", subtitulo: "Polo verde do Lacoste inspirada no Miami Open, com visual esportivo, tecido confortável e estilo elegante para o dia a dia.", imagem: "../imagens/produtos/pololacoste-verde.png", botao: "Comprar" },
    { id: 3, titulo: "Chinelo Lacoste Masculino Serve Slide 2.0- Off White", subtitulo: "Chinelo Lacoste Serve Slide 2.0 Off White com design moderno, confortável e ideal para um visual casual e elegante no dia a dia.", imagem: "../imagens/produtos/chinelo-slide.png", botao: "Comprar" },
    { id: 4, titulo: "Jaqueta Edição Miami Open para Rebatedores", subtitulo: "Boné esportivo preto da Lacoste com design moderno, tecido leve e o clássico crocodilo bordado.", imagem: "../imagens/produtos/agasalho-miami-open.png", botao: "Comprar" },

];


const idSelecionado = number(localStorage.getItem("cardSelecionadoId"))

if (idSelecionado) {

    const item = cardsListagem.find(t => t.id === idSelecionado);

    if (item) {
        // 3. Renderiza os referente ao ID do item selecionado na tela de listagem.
        conteiner.innerHTML = `
                   <section class="info-produto">

                <header class="header-2">

                    <h2>Boné Lacoste Sport </h2>

                    <p>Boné Esportivo Leve em Tecido Tafetá com Padrão Diamante</p> <br>

                </header>

                <div class="div-bone"></div>

                <div class="container mt-5">

                    <table class="table minha-tabela">

                        <tbody>

                            <tr>
                                <th>Marca</th>
                                <td>Lacoste</td>
                            </tr>

                            <tr>
                                <th>Modelo</th>
                                <td>Sport</td>
                            </tr>

                            <tr>
                                <th>Cor</th>
                                <td>Preto</td>
                            </tr>

                            <tr>
                                <th>Material</th>
                                <td>Algodão</td>
                            </tr>

                            <tr>
                                <th>Ajuste</th>
                                <td>Regulável</td>
                            </tr>

                            <tr>
                                <th>Estilo</th>
                                <td>Esportivo</td>
                            </tr>

                            <tr>
                                <th>Indicação</th>
                                <td>Uso Casual</td>
                            </tr>

                            <tr>
                                <th>Logo</th>
                                <td>Bordado Lateral</td>
                            </tr>

                        </tbody>

                    </table>

                </div>


                <h3 class="preco">R$ R$ 349,00</h3>

                <p class="preco-antigo"> R$ 449,00</p>

                <div class="col-12">

                    <button class="btn btn-primary" type="submit">
                        Enviar formulário
                    </button>



            </section>
            
                `;
    } else {
        conteiner.innerHTML = "<p>Item não encontrado.</p>";
    }
} else {
    conteiner.innerHTML = "<p>Nenhum card foi selecionado.</p>";
}