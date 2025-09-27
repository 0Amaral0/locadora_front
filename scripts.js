// Funções e eventos para a janela de adição de Filmes
const dialog = document.getElementById("dialog-item");
const wrapper = document.querySelector(".wrapper");

const showItemDialog = (show) => show ? dialog.showModal() : dialog.close()

dialog.addEventListener('click', (e) => !wrapper.contains(e.target) && dialog.close())


// Função para obter a lista de Filmes, via método GET
const getList = async() => {
    let url = 'http://127.0.0.1:5000/filmes';
    fetch(url, {
        method: 'get',
    })
    .then((response) => response.json())
    .then((data) => {
        data.filmes.forEach(item => insertList(item.titulo, item.ano_lancamento, item.genero))
    })
    .catch((error) => {
        console.error('Error: ', error);
    });
}
getList()


// Função de busca por título (via API)
const filterByTitle = async () => {
    let inputSearch = document.getElementById("searchTitle").value.trim();
    let url = 'http://127.0.0.1:5000/filmes';

    fetch(url, { method: 'get' })
        .then((response) => response.json())
        .then((data) => {
            // Limpa a tabela antes de mostrar os resultados
            clearTable();

            // Se o input estiver vazio, mostra todos os filmes
            if (inputSearch === "") {
                alert("Digite o título para filtrar o filme.")
                data.filmes.forEach(item => insertList(item.titulo, item.ano_lancamento, item.genero));
            } else {
                // Filtra os filmes pelo título digitado
                let filtered = data.filmes.filter(film =>
                    film.titulo.toLowerCase().includes(inputSearch.toLowerCase())
                );

                // Exibe os resultados filtrados
                filtered.forEach(item => insertList(item.titulo, item.ano_lancamento, item.genero));

                if (filtered.length === 0) {
                    alert("Nenhum filme encontrado com esse título.");
                    data.filmes.forEach(item => insertList(item.titulo, item.ano_lancamento, item.genero));
                }
            }
        })
        .catch((error) => {
            console.error('Error: ', error);
        });
}

const clearTable = () => {
    let table = document.getElementById("myTable");
    let rowCount = table.rows.length;
    for (let i = rowCount - 1; i > 0; i--) { // Mantém cabeçalho
        table.deleteRow(i);
    }
}

const insertList = (title_film, launch_date, genre) => {
    var item = [title_film, launch_date, genre]
    var table = document.getElementById('myTable');
    var row = table.insertRow();

    for (var i = 0; i < item.length; i++){
        var cel = row.insertCell(i);
        cel.textContent = item[i];
    }

    insertButton(row.insertCell(-1))
    document.getElementById("newTitle").value = "";
    document.getElementById("newLaunchDate").value = "";
    document.getElementById("newGenreSelect").value = "";

    removeElement()
}


// Funções para inserir um novo filme à lista, com Título, Ano de Lançamento e Gênero Principal, via método POST
const newItem = () => {
    let inputFilm = document.getElementById("newTitle").value;
    let inputLaunch = document.getElementById("newLaunchDate").value;
    let inputGenre = document.getElementById("newGenreSelect").value;

    if (inputFilm === ''){
        alert("Escreva o Título de um item!");
    } else if (inputGenre === '') {
        alert("O item precisa de um Gênero Principal!");
    } else if (isNaN(inputLaunch)) {
        alert("Ano de Lançamento precisa ser um número!");
    } else {
        insertList(inputFilm, inputLaunch, inputGenre)
        postItem(inputFilm, inputLaunch, inputGenre)
        alert("Item adicionado!")
    }
}

const postItem = async(inputFilm, inputLaunch, inputGenre) => {
    const formData = new FormData();
    formData.append('titulo', inputFilm);
    formData.append('ano_lancamento', inputLaunch);
    formData.append('genero', inputGenre);

    let url = 'http://127.0.0.1:5000/filme';
    fetch(url, {
        method: 'post',
        body: formData
    })
        .then((response) => response.json())
        .catch((error) => {
            console.error('Error: ', error);
        });
}


// Função para inserir um botão na lista para remover um Filme
const insertButton = (parent) => {
    let span = document.createElement("span");
    let icon = document.createElement("img")

    icon.src = 'https://cdn-icons-png.flaticon.com/512/126/126468.png';
    icon.style.width = '22px';
    icon.style.height = '22px';
    icon.style.textAlign = 'center'
    
    span.className = "close";
    span.appendChild(icon);
    parent.className = "close"
    parent.appendChild(span);
}
// Funções para remover um Filme da lista
const removeElement = () => {
    let close = document.getElementsByClassName("close");
    let i;
    for (i = 0; i < close.length; i++) {
        close[i].onclick = function () {
            let  div = this.parentElement.parentElement;
            const nomeItem = div.getElementsByTagName('td')[0].innerHTML
            if(confirm("Deseja remover o item?")) {
                div.remove()
                deleteItem(nomeItem)
                alert("Removido!")
            }
        }
    }
}
const deleteItem = (item) => {
    console.log(item)
    let url = 'http://127.0.0.1:5000/filme?titulo=' + item;
    fetch(url, {
        method: 'delete'
    })
        .then((response) => response.json())
        .catch((error) => {
            console.error('Error: ', error);
        });
}



