// Exercício 01 - Padrões de Desenvolvimento de Software
// Softex | Futuro Digital

// ==========================
// "Banco de dados" (array)
// ==========================
let pets = [
  { id: 1, nome: "Rex", tipo: "Cachorro", idade: 3 },
  { id: 2, nome: "Mimi", tipo: "Gato", idade: 2 },
  { id: 3, nome: "Luna", tipo: "Cachorra", idade: 1 },
];

// ==========================
// Funções Controladoras (CRUD)
// ==========================

// CREATE - Adicionar novo pet
function addNewPet(novoPet) {
  pets.push(novoPet);
  console.log(`✅ Pet "${novoPet.nome}" adicionado com sucesso!`);
}

// READ - Listar todos os pets
function readPets() {
  console.log("📋 Lista de Pets:");
  console.table(pets);
}

// UPDATE - Atualizar informações de um pet
function updatePet(id, novosDados) {
  const index = pets.findIndex((pet) => pet.id === id);
  if (index !== -1) {
    pets[index] = { ...pets[index], ...novosDados };
    console.log(`✏️ Pet com ID ${id} atualizado!`);
  } else {
    console.log(`⚠️ Pet com ID ${id} não encontrado.`);
  }
}

// DELETE - Remover um pet
function deletePet(id) {
  const index = pets.findIndex((pet) => pet.id === id);
  if (index !== -1) {
    const removido = pets.splice(index, 1);
    console.log(`🗑️ Pet "${removido[0].nome}" removido com sucesso!`);
  } else {
    console.log(`⚠️ Pet com ID ${id} não encontrado.`);
  }
}

// ==========================
// Testes das Funções CRUD
// ==========================

console.log("🐾 Iniciando o sistema de pets...\n");

// Lê os pets existentes
readPets();

// Adiciona um novo pet
addNewPet({ id: 4, nome: "Bolt", tipo: "Cachorro", idade: 1 });

// Mostra novamente após adicionar
readPets();

// Atualiza o nome do pet com id 2
updatePet(2, { nome: "Mimi Atualizada", idade: 3 });

// Exibe pets após atualização
readPets();

// Remove o pet com id 1
deletePet(1);

// Exibe pets após remoção
readPets();

console.log("\n✅ CRUD finalizado com sucesso!");
// Exercício 01 - Padrões de Desenvolvimento de Software
// Softex | Futuro Digital

// ==========================
// "Banco de dados" (array)
// ==========================
let pets = [
  { id: 1, nome: "Rex", tipo: "Cachorro", idade: 3 },
  { id: 2, nome: "Mimi", tipo: "Gato", idade: 2 },
  { id: 3, nome: "Luna", tipo: "Cachorra", idade: 1 },
];

// ==========================
// Funções Controladoras (CRUD)
// ==========================

// CREATE - Adicionar novo pet
function addNewPet(novoPet) {
  pets.push(novoPet);
  console.log(`✅ Pet "${novoPet.nome}" adicionado com sucesso!`);
}

// READ - Listar todos os pets
function readPets() {
  console.log("📋 Lista de Pets:");
  console.table(pets);
}

// UPDATE - Atualizar informações de um pet
function updatePet(id, novosDados) {
  const index = pets.findIndex((pet) => pet.id === id);
  if (index !== -1) {
    pets[index] = { ...pets[index], ...novosDados };
    console.log(`✏️ Pet com ID ${id} atualizado!`);
  } else {
    console.log(`⚠️ Pet com ID ${id} não encontrado.`);
  }
}

// DELETE - Remover um pet
function deletePet(id) {
  const index = pets.findIndex((pet) => pet.id === id);
  if (index !== -1) {
    const removido = pets.splice(index, 1);
    console.log(`🗑️ Pet "${removido[0].nome}" removido com sucesso!`);
  } else {
    console.log(`⚠️ Pet com ID ${id} não encontrado.`);
  }
}

// ==========================
// Testes das Funções CRUD
// ==========================

console.log("🐾 Iniciando o sistema de pets...\n");

// Lê os pets existentes
readPets();

// Adiciona um novo pet
addNewPet({ id: 4, nome: "Bolt", tipo: "Cachorro", idade: 1 });

// Mostra novamente após adicionar
readPets();

// Atualiza o nome do pet com id 2
updatePet(2, { nome: "Mimi Atualizada", idade: 3 });

// Exibe pets após atualização
readPets();

// Remove o pet com id 1
deletePet(1);

// Exibe pets após remoção
readPets();

console.log("\n✅ CRUD finalizado com sucesso!");
