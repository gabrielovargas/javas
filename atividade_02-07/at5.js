const aluno = {
    nome: "Ana",
    nota1: 8,
    nota2: 7,
    nota3: 9
  };
  for(let key in aluno){
    console.log(`${key}: ${aluno[key]}`)
  }