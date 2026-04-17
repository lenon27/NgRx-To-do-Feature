# NgRx To-do Feature

Projeto desenvolvido com Angular e NgRx para demonstrar o gerenciamento de estado utilizando boas práticas modernas, incluindo Actions, Reducers, Selectors e Effects.

---

## Objetivo

Implementar uma feature de lista de tarefas (To-do) utilizando NgRx, seguindo padrões recomendados para aplicações escaláveis e de fácil manutenção.

---

## Conceitos aplicados

* Gerenciamento de estado com NgRx
* Arquitetura baseada em Flux
* Separação de responsabilidades
* Programação reativa com RxJS
* Componentes standalone (Angular moderno)

---

## Funcionalidades

* ✅ Carregar lista de tarefas (mock)
* ✅ Marcar/desmarcar tarefas como concluídas
* ✅ Filtrar tarefas pendentes
* ✅ Estado global centralizado
* ✅ Tratamento de loading e erro

---

## Estrutura da aplicação

```
src/app/todo/
│
├── todo.actions.ts     # Ações da aplicação
├── todo.reducer.ts     # Estado e reducer
├── todo.selectors.ts   # Seletores de estado
├── todo.effects.ts     # Efeitos assíncronos
├── todo.model.ts       # Interface da tarefa
├── todo.service.ts     # Mock de API
```

---

## Fluxo do NgRx

1. O componente dispara uma action (`loadTodos`)
2. O Effect intercepta a action
3. O Effect chama o serviço (simulação de API)
4. Retorna sucesso ou erro
5. O Reducer atualiza o estado
6. O componente consome os dados via Selectors

---

## Tecnologias utilizadas

* Angular (Standalone API)
* NgRx (Store + Effects)
* RxJS
* TypeScript

---

## Como executar o projeto

```bash
# Clonar o repositório
git clone https://github.com/SEU-USUARIO/ngrx-todo.git

# Entrar na pasta
cd ngrx-todo

# Instalar dependências
npm install

# Rodar o projeto
ng serve
```

Acesse:
👉 http://localhost:4200

---

## Exemplo de uso

* Clique em **Carregar Todos** para buscar as tarefas
* Clique em ✔️ para marcar como concluída
* Use **Mostrar Pendentes** para filtrar tarefas não concluídas

---

## Decisões técnicas

* Uso de `createReducer` para garantir imutabilidade
* Uso de `createSelector` para evitar lógica no componente
* Uso de `Effects` para isolar efeitos colaterais
* Uso de `AsyncPipe` para evitar subscriptions manuais
* Uso de `inject()` para compatibilidade com Angular moderno

---

## Possíveis melhorias

* Adicionar persistência (API real)
* Implementar criação e remoção de tarefas
* Adicionar loading spinner
* Testes unitários com Jasmine/Karma
* Utilizar Entity Adapter do NgRx

---

## Autor

Desenvolvido por **Lenon Moralli Lacerda**

---

## 📌 Observação

Este projeto foi desenvolvido como parte de um teste técnico, com foco em demonstrar domínio de gerenciamento de estado com NgRx e boas práticas no Angular.
