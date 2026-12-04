
 // guardando as informações dos livros que vão aparecer na nossa loja
const livros = [
    {
        nome: "A Vida Invisível de Addie LaRue",
        autor: "V. E. Schwab",
        preco: 49.90,
        imagem: "imagens/addie.jpg"
    },
    {
        nome: "Crepúsculo",
        autor: "Stephenie Meyer",
        preco: 39.90,
        imagem: "imagens/crepusculo.jpg"
    },
    {
        nome: "O Cavaleiro e a Mariposa",
        autor: "Rachel Gillig",
        preco: 59.90,
        imagem: "imagens/mariposa.jpg"
    },
    {
        nome: "Drácula",
        autor: "Bram Stoker",
        preco: 49.90,
        imagem: "imagens/dracula.jpg"
    },
    {
        nome: "Frankenstein",
        autor: "Mary Shelley",
        preco: 42.90,
        imagem: "imagens/frankenstein.jpg"
    }
];


// aqui começa a função que monta cada card dos livros
function criarCard(livro) {

    // criando o espaço onde todas as informações do livro vão ficar
    const card = document.createElement("article");
    card.className = "card";

    // colocando a capa do livro
    const imagem = document.createElement("img");
    imagem.src = livro.imagem;
    imagem.alt = livro.nome;

    // adicionando o nome do livro
    const nome = document.createElement("h3");
    nome.textContent = livro.nome;

    // mostrando quem escreveu o livro
    const autor = document.createElement("p");
    autor.className = "autor";
    autor.textContent = livro.autor;

    // formatando o preço para aparecer em reais
    const preco = document.createElement("p");
    preco.className = "preco";

    preco.textContent = livro.preco.toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );

    // criando o botão para ver mais informações
    const botao = document.createElement("button");
    botao.type = "button";
    botao.textContent = "Ver detalhes";

    // quando clicar no botão, aparece uma mensagem com os dados do livro
    botao.addEventListener("click", function() {
        alert(
            "Livro: " + livro.nome +
            "\nAutor: " + livro.autor +
            "\nPreço: " + preco.textContent
        );
    });

    // juntando tudo dentro do card
    card.append(imagem, nome, autor, preco, botao);

    // devolvendo o card pronto para ser colocado na página
    return card;
}


// função responsável por colocar os livros na tela
function mostrarProdutos() {

    // procurando no HTML o lugar onde os cards vão aparecer
    const lista = document.getElementById("lista-produtos");

    // limpando a lista antes de adicionar os livros
    lista.innerHTML = "";

    // passando por cada livro do nosso array
    livros.forEach(function(livro) {

        // criando um card para o livro da vez
        const card = criarCard(livro);

        // colocando o card dentro da lista no HTML
        lista.appendChild(card);

    });

}


// chamando a função para os livros aparecerem na página
mostrarProdutos();
