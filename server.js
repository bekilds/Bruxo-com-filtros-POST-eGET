// Importar pacotes/bibliotecas
import express from "express";
import dotenv from "dotenv";

import dados from "./src/data/dados.js";
const { bruxos, casa, varinhas, animais, pocoes } = dados;


// Criar aplicação com Express e configurar para aceitar JSON
const app = express();
app.use(express.json());

// Carregar variáveis de ambiente e definir constante para porta do servidor
dotenv.config();
const serverPort = process.env.PORT || 3001;

// Rota principal GET para "/"
app.get("/", (req, res) => {
    res.send("🚀 Servidor funcionando...");
});

// Aqui vão todas suas Rotas

//  rota de bruxos com filtro (Query Parameters)
app.get('/bruxos', (req, res) => {
    const { casa, ano, especialidade, nome } = req.query;
    let resultado = bruxos;
  
    if (casa) {
      resultado = resultado.filter(b => b.casa.toLowerCase() === casa.toLowerCase());
    }
  
    if (ano) {
      resultado = resultado.filter(b => b.ano == ano);
    }
  
    if (especialidade) {
      resultado = resultado.filter(b => b.especialidade.toLowerCase().includes(especialidade.toLowerCase()));
    }
  
    if (nome) {
      resultado = resultado.filter(b => b.nome.toLowerCase().includes(nome.toLowerCase()));
    }
  
    res.status(200).json({
      total: resultado.length,
      data: resultado
    });
});
// rota de varinhas com filtro
app.get('/varinhas', (req, res) => {
    const { material,nucleo, id, comprimento } = req.query;
    let resultado = varinhas;
  
    if (material) {
      resultado = resultado.filter(b => b.material.toLowerCase() === material.toLowerCase());
    }
  
    if (nucleo) {
      resultado = resultado.filter(b => b.nucleo == nucleo);
    }
  
    if (id) {
      resultado = resultado.filter(b => b.id.toLowerCase().includes(id.toLowerCase()));
    }
  
    if (comprimento) {
      resultado = resultado.filter(b => b.comprimento.toLowerCase().includes(comprimento.toLowerCase()));
    }
  
    res.status(200).json({
      total: resultado.length,
      data: resultado
    });
});
// rota de pocoes com filtro
app.get('/pocoes', (req, res) => {
    const { efeito, id, nome } = req.query;
    let resultado = pocoes;
  
  
    if (efeito) {
      resultado = resultado.filter(b => b.efeito.toLowerCase().includes(efeito.toLowerCase()));
    }
  
    if (id) {
      resultado = resultado.filter(b => b.id.toLowerCase().includes(id.toLowerCase()));
    }
  
    if (nome) {
      resultado = resultado.filter(b => b.nome.toLowerCase().includes(nome.toLowerCase()));
    }
  
    res.status(200).json({
      total: resultado.length,
      data: resultado
    });
});
// rota de animais com filtro
app.get('/animais', (req, res) => {
    const {tipo, id, nome } = req.query;
    let resultado = animais;
  
  
    if (tipo) {
      resultado = resultado.filter(b => b.tipo.toLowerCase().includes(tipo.toLowerCase()));
    }
  
    if (id) {
      resultado = resultado.filter(b => b.id.toLowerCase().includes(id.toLowerCase()));
    }
  
    if (nome) {
      resultado = resultado.filter(b => b.nome.toLowerCase().includes(nome.toLowerCase()));
    }
  
    res.status(200).json({
      total: resultado.length,
      data: resultado
    });
});

// Rota para Criar Bruxo (Body Parameters)
app.post('/bruxos', (req, res) => {
    // Acessando dados do body
    const { nome, casa, ano, varinha, mascote, patrono, especialidade, vivo } = req.body;
    
    console.log('Dados recebidos:', req.body);
    
    // Validação básica
    if (!nome || !casa) {
        return res.status(400).json({
            success: false,
            message: "Nome e casa são obrigatórios para um bruxo!"
        });
    }
    
    // Criar novo bruxo
    const novoBruxo = {
        id: bruxos.length + 1,
        nome,
        casa: casa,
        ano: parseInt(ano),
        varinha: varinha,
        mascote: mascote,
        patrono: patrono,
        especialidade: especialidade || "Em desenvolvimento",
        vivo: vivo
    };
    
    // Adicionar à lista de bruxos
    bruxos.push(novoBruxo);
    
    res.status(201).json({
        success: true,
        message: "Novo bruxo adicionado a Hogwarts!",
        data: novoBruxo
    });
});

//Body

app.post("/varinhas", (req, res) => {
  const {id, material, nucleo, comprimento} = req.body;

  if(!material|| !nucleo || !comprimento || !id ) {
      return res.status(400).json({
          success: false,
          message: "Tem que ter material, nucleo e comprimento"
      })
  }

  const novoVarinha = {
      id: varinhas.length + 1,
      material,
      nucleo: nucleo,
      comprimento: comprimento || "ainda não definido"
  }

  //Adicione ele no Array
  varinhas.push(novoVarinha);

  res.status(201).json({
      success: true,
      message: "Nova varinha adicionado a Hogwarts!",
      data: novoVarinha
  });
})



// Iniciar servidor escutando na porta definida
app.listen(serverPort, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${serverPort} 🚀`);
});