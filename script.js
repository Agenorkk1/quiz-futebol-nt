window.onload = function () {

  const perguntas = [
    { escudo: "imagens/palmeiras.png", correta: "Palmeiras", opcoes: ["Corinthians","Flamengo","Palmeiras","São Paulo"] },
    { escudo: "imagens/flamengo.png", correta: "Flamengo", opcoes: ["Vasco","Botafogo","Flamengo","Fluminense"] },
    { escudo: "imagens/corinthians.png", correta: "Corinthians", opcoes: ["Santos","Palmeiras","Corinthians","São Paulo"] },
    { escudo: "imagens/saopaulo.png", correta: "São Paulo", opcoes: ["São Paulo","Palmeiras","Santos","Corinthians"] },
    { escudo: "imagens/santos.png", correta: "Santos", opcoes: ["Flamengo","Vasco","Santos","Botafogo"] },

    { escudo: "imagens/gremio.png", correta: "Grêmio", opcoes: ["Internacional","Grêmio","Cruzeiro","Atlético-MG"] },
    { escudo: "imagens/internacional.png", correta: "Internacional", opcoes: ["Juventude","Internacional","Grêmio","Caxias"] },
    { escudo: "imagens/cruzeiro.png", correta: "Cruzeiro", opcoes: ["Atlético-MG","Cruzeiro","América-MG","Goiás"] },
    { escudo: "imagens/atletico-mg.png", correta: "Atlético-MG", opcoes: ["Cruzeiro","Atlético-MG","Botafogo","Bahia"] },
    { escudo: "imagens/botafogo.png", correta: "Botafogo", opcoes: ["Vasco","Flamengo","Botafogo","Fluminense"] },

    { escudo: "imagens/vasco.png", correta: "Vasco", opcoes: ["Vasco","Flamengo","Botafogo","Coritiba"] },
    { escudo: "imagens/fluminense.png", correta: "Fluminense", opcoes: ["Flamengo","Vasco","Botafogo","Fluminense"] },
    { escudo: "imagens/athletico-pr.png", correta: "Athletico-PR", opcoes: ["Coritiba","Athletico-PR","Goiás","Cuiabá"] },
    { escudo: "imagens/coritiba.png", correta: "Coritiba", opcoes: ["Athletico-PR","Paraná","Goiás","Coritiba"] },
    { escudo: "imagens/bahia.png", correta: "Bahia", opcoes: ["Vitória","Sport","Bahia","Ceará"] },

    { escudo: "imagens/sport.png", correta: "Sport", opcoes: ["Bahia","Vitória","Náutico","Sport"] },
    { escudo: "imagens/ceara.png", correta: "Ceará", opcoes: ["Fortaleza","Bahia","Sport","Ceará"] },
    { escudo: "imagens/fortaleza.png", correta: "Fortaleza", opcoes: ["Ceará","Bahia","Fortaleza","Sport"] },
    { escudo: "imagens/goias.png", correta: "Goiás", opcoes: ["Atlético-GO","Cuiabá","Coritiba","Goiás"] },
    { escudo: "imagens/atletico-go.png", correta: "Atlético-GO", opcoes: ["Goiás","Cuiabá","Vila Nova","Atlético-GO"] },

    { escudo: "imagens/cuiaba.png", correta: "Cuiabá", opcoes: ["Goiás","Atlético-GO","Juventude","Cuiabá"] },
    { escudo: "imagens/juventude.png", correta: "Juventude", opcoes: ["Caxias","Internacional","Grêmio","Juventude"] },
    { escudo: "imagens/chapecoense.png", correta: "Chapecoense", opcoes: ["Avaí","Criciúma","Chapecoense","Figueirense"] },
    { escudo: "imagens/avai.png", correta: "Avaí", opcoes: ["Figueirense","Chapecoense","Joinville","Avaí"] },
    { escudo: "imagens/figueirense.png", correta: "Figueirense", opcoes: ["Avaí","Chapecoense","Criciúma","Figueirense"] },

    { escudo: "imagens/america-mg.png", correta: "América-MG", opcoes: ["Cruzeiro","Atlético-MG","Goiás","América-MG"] },
    { escudo: "imagens/vitoria.png", correta: "Vitória", opcoes: ["Bahia","Sport","Ceará","Vitória"] },
    { escudo: "imagens/parana.png", correta: "Paraná Clube", opcoes: ["Coritiba","Athletico-PR","Londrina","Paraná Clube"] },
    { escudo: "imagens/nautico.png", correta: "Náutico", opcoes: ["Sport","Santa Cruz","Bahia","Náutico"] },
    { escudo: "imagens/santacruz.png", correta: "Santa Cruz", opcoes: ["Sport","Náutico","Vitória","Santa Cruz"] }
  ];

  let indice = 0;
  let pontos = 0;

  const img = document.getElementById("escudo");
  const opcoesDiv = document.getElementById("opcoes");
  const resultado = document.getElementById("resultado");

  const somAcerto = document.getElementById("somAcerto");
  const somErro = document.getElementById("somErro");

  function carregarPergunta() {
    const pergunta = perguntas[indice];

    img.src = pergunta.escudo;
    opcoesDiv.innerHTML = "";
    resultado.textContent = "";

    pergunta.opcoes.forEach(opcao => {
      const btn = document.createElement("button");
      btn.textContent = opcao;
      btn.onclick = function () {
        if (opcao === pergunta.correta) {
          pontos++;
          somAcerto.currentTime = 0;
          somAcerto.play();
          resultado.textContent = "✅ Acertou!";
        } else {
          somErro.currentTime = 0;
          somErro.play();
          resultado.textContent = "❌ Errou!";
        }
      };
      opcoesDiv.appendChild(btn);
    });
  }

  window.proximaPergunta = function () {
    indice++;

    if (indice >= perguntas.length) {
      let mensagemFinal = "";

      if (pontos >= 25) {
        mensagemFinal = "🥇 Mandou bem craque do game!";
      } else if (pontos >= 15) {
        mensagemFinal = "🙅🏽 Tá na média, mas pode melhorar";
      } else {
        mensagemFinal = "😅 Tua bola tá murcha, jogador!";
      }

      document.body.innerHTML = `
        <h1>🏁 Fim do Quiz</h1>
        <p>Você acertou <strong>${pontos}</strong> de <strong>${perguntas.length}</strong></p>
        <h2>${mensagemFinal}</h2>
        <button onclick="location.reload()">Jogar novamente</button>
      `;
      return;
    }

    carregarPergunta();
  };

  carregarPergunta();
};