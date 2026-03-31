import { atualizarTarefas, listaTarefas } from "../script";


const BotaoConclui = (valor) => {
  const botaoConclui = document.createElement("button");
  botaoConclui.classList.add("check-button");
  botaoConclui.innerText = "concluir";

  botaoConclui.addEventListener("click", () => concluirTarefa(botaoConclui, valor));

  return botaoConclui;
};

const concluirTarefa = (botaoConclui, valor) => {
  const tarefaCompleta = botaoConclui.parentElement;
  tarefaCompleta.classList.toggle("concluida");

  const tarefa = listaTarefas.find(t => t.id === valor.id);
  tarefa.concluida = tarefaCompleta.classList.contains('concluida');

  atualizarTarefas();

};

export default BotaoConclui