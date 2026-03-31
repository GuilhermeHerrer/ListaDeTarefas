import BotaoConclui from "./componentes/concluirTarefa.js";
import BotaoExcluir from "./componentes/excluirTarefa.js";

export let listaTarefas = JSON.parse(localStorage.getItem("listaTarefas")) || [];

export function atualizarTarefas() {
  localStorage.setItem("listaTarefas", JSON.stringify(listaTarefas));
}

const lista = document.querySelector("[data-list]");
const input = document.querySelector("[data-form-input]");

const criarElementoTarefa = (valor) => {
  const tarefa = document.createElement("li");
  tarefa.classList.add("task");

  if(valor.concluido){
    tarefa.classList.add('concluida');
  }

  const texto = document.createElement("p");
  texto.classList.add("content");
  texto.innerText = valor.descricao;
  tarefa.appendChild(texto);

  tarefa.appendChild(BotaoExcluir(valor));
  tarefa.appendChild(BotaoConclui(valor));
  return tarefa;
};

const criarTarefa = (evento) => {
  evento.preventDefault();

  if (!input.value.trim()) {
    alert("Favor digita uma porra ai mulambo!");
    return;
  }

  const valor = {
    id: crypto.randomUUID(),
    descricao: input.value.trim(),
    concluida: false,
  };

  listaTarefas.push(valor);

  const elementoTarefa = criarElementoTarefa(valor);
  lista.appendChild(elementoTarefa);

  atualizarTarefas();

  input.value = "";
};

listaTarefas.forEach((tarefa) => {
  const elementoTarefa = criarElementoTarefa(tarefa);
  lista.appendChild(elementoTarefa);
});

const novaTarefa = document.querySelector("[data-form-button]");
novaTarefa.addEventListener("click", criarTarefa);

// const editar= (botaoEditar, valor) => {
//     const novaDescricao = prompt('Digite a nova descrição do item:');

//     if (novaDescricao || !novaDescricao.trim()) {
//         return;
//     }

//     const tarefaNoArray = listaArray.find(tarefa => tarefa.nome === valor);
//     tarefaNoArray.nome = novaDescricao.trim();

//     valor.descricao= novaDescricao.trim();

//     const texto = botaoEditar.parentElement.querySelector('.content');
//     texto.innerText = novaDescricao.trim();

//     atualizarItensNaTela();
// }