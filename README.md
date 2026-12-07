# Três sistemas feitos em casa para a assistência e a farmácia

**Demonstração ao vivo:** https://camnj0.github.io/demo-sistemas/

Os três rodam no navegador com o front real de cada sistema e **dados fictícios**: dá para clicar, buscar, gerar rótulo, avaliar meta e filtrar painel. Nada é gravado, e recarregar volta ao início.

| Sistema | Situação | Abrir a demo |
|---|---|---|
| Sistema da Farmácia · Unimed Oncologia | Em produção | [Criar rótulo](https://camnj0.github.io/demo-sistemas/onco/#rotulos) · [Mapa de produção](https://camnj0.github.io/demo-sistemas/onco/#mapa) |
| Plano Terapêutico | Em produção | [Perfil do paciente](https://camnj0.github.io/demo-sistemas/plano/#paciente) · [Painel](https://camnj0.github.io/demo-sistemas/plano/#painel) |
| Painel de Indicadores | Em desenvolvimento | [Painéis](https://camnj0.github.io/demo-sistemas/painel/) |

---

## Sistema da Farmácia · Unimed Oncologia

**Do preparo ao rótulo, sem planilha.**

![Criação do rótulo](img/sf_rotulo.webp)

**O problema.** O mapa de produção era manual e a diluição de cada quimioterápico era calculada numa planilha, com redigitação de dose e diluente em medicamentos de alto risco.

**A solução**
- Bipa o atendimento do Soul MV e traz os itens pendentes da prescrição.
- Calcula diluição, volume, tempo e vazão pela regra cadastrada e imprime a etiqueta.
- Cada rótulo gerado entra no mapa de produção, acompanhado em tempo real por farmácia e enfermagem.
- Usa os mesmos usuários do Soul MV e exporta para PDF e Excel.

![Mapa de produção](img/sf_mapa.webp)

**Resultado.** Do levantamento ao deploy em 2 semanas.

**Stack:** Java 21 · Spring · React · WebSocket · Oracle

---

## Plano Terapêutico

**Metas terapêuticas que saem do papel.**

![Perfil do paciente](img/pt_plano.webp)

**O problema.** O PEP registra o plano terapêutico, mas não deixa marcar se cada meta foi alcançada nem medir o resultado por setor.

**A solução**
- Abre direto da sessão do PEP, no atendimento do paciente, sem novo login.
- Coordenadoras de enfermagem e gerência avaliam cada meta; a decisão é confirmada e travada.
- Toda a equipe multidisciplinar visualiza os planos.
- Painel com cobertura, metas alcançadas e % por setor contra a meta institucional, sem identificar paciente.

![Painel do plano terapêutico](img/pt_painel.webp)

**Próximo passo.** Evolução de UTI/UCO, com metas avaliadas no próprio documento.

**Stack:** React + TypeScript · Go · PostgreSQL · Oracle (somente leitura)

---

## Painel de Indicadores

**Seus indicadores, do seu jeito.**

![Painel Indicadores do PS](img/pi_painel2.webp)

**O problema.** O painel do ERP é engessado: cada recorte vira um portlet novo, não há filtros nem detalhe ao clicar.

**A solução**
- Sincroniza automaticamente as páginas que já existem no ERP.
- Cria painéis próprios, com filtros, ordenação e detalhe ao clicar.
- Editor de portlet com SQL, parâmetros e prévia ao vivo.
- Modo TV: a tela do setor entra com usuário próprio.

![Editor de portlet](img/pi_editor.webp)

**Roadmap.** Versão mobile e login com a conta Microsoft corporativa.

**Stack:** Spring Boot · React + TypeScript · Oracle · Docker

Na demo, o modo administrador usa a senha `demo`.

---

## Como a demo funciona

Cada pasta (`onco/`, `plano/`, `painel/`) é o build do front real do sistema. As chamadas `/api` são respondidas no próprio navegador por `demo-rotas.js`, com dados fictícios em memória. Impressão, exportação e atualização em tempo real ficam de fora da demo.
