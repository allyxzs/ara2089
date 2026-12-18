# ARA 2089 · Cenários de Robô Companheiro Pessoal

[English](README.md) · **Português** · [Español](README.es.md)

![Demonstração do canto do companheiro ARA 2089](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo ARA 2089" width="96" align="left">

**Uma poltrona acolhedora no canto para robôs companheiros — pese o
benefício da companhia contra os riscos de apego e de limites antes de o
robô se mudar.**

O ARA 2089 avalia cenários de robô companheiro que você descreve (casa,
ambiente de cuidado, escola, trabalho): horas por dia com o robô,
benefício e apego observados, contato humano mantido, clareza do
consentimento, compartilhamento de dados, vulnerabilidade, se o robô
alega ter sentimentos e se existem botão de desligar e plano de saída.
Retorna nota de benefício, risco de apego, risco de limites, nota geral,
veredito (pronto / seguir com proteções / redesenhar antes), alertas e
proteções concretas por cenário. Tudo roda na sua máquina: sem conta, sem
telemetria, sem rede externa, zero dependências (só biblioteca padrão do
Node 22+).

<br clear="left">

![Página do canto do companheiro com cartões de cenários](assets/print.png)

## O que faz

- **Nota de benefício (0–100)** — benefício de companhia relatado (80 pts)
  mais presença regular até 6 h/dia (20 pts).
- **Risco de apego (0–100)** — intensidade do apego (60), muitas horas por
  dia (25) e contato humano escasso abaixo de 4 h/dia (15).
- **Risco de limites (0–100)** — sentimentos simulados (25), dados saindo
  de casa (30), consentimento confuso (25), vulnerabilidade (10), sem
  botão de desligar fácil (5) e sem plano de saída (5).
- **Alertas e proteções** — vigiar dependência, contato humano escasso,
  robô alega sentimentos, muitos dados compartilhados, consentimento
  confuso, sem botão de desligar, sem plano de saída, usuário vulnerável —
  cada um mapeado para uma proteção concreta, como agendar tempo humano
  primeiro, enquadramento honesto ("ele não sente"), modo de dados locais
  ou envolver um cuidador.
- **Página trilíngue do canto** — interface completa em inglês (padrão),
  português e espanhol, com seletor EN/PT/ES visível e preferência salva
  em `localStorage`. Poltrona âmbar, luminária de chão e tapete; clique
  num cartão para ver barras, alertas e proteções.

## Demo (dados fictícios, 2026-12-18)

```text
$ ./bin/ara2089 demo
ARA 2089 · Personal Robot Companion Scenarios — demo 2026-12-18
- A1 Morning Corner Chair       overall  76.2 ready       benefit 70.7 attachment-risk 28.2 boundary-risk 8.5
- A2 Care-Home Greeter          overall  68.6 safeguards  benefit 69.3 attachment-risk 38.3 boundary-risk 24.5
- B1 Always-On Confidant        overall  49.2 redesign    benefit 92.0 attachment-risk 90.0 boundary-risk 81.0
6 scenarios · mean overall 64.2 · ready 1 · safeguards 4 · redesign 1 · highest risk: Always-On Confidant
```

![Gráfico geral versus risco de limites](assets/grafico.svg)

## Como rodar

Requer Node 22+ (type stripping nativo de TypeScript). Sem instalação.

```sh
./bin/ara2089 demo                             # demo offline
./bin/ara2089 demo --json                      # demo em JSON
./bin/ara2089 evaluate exemplo/cenarios.json   # seus cenários
./bin/ara2089 grafico assets/grafico.svg       # regenerar o gráfico
./bin/ara2089 serve                            # http://127.0.0.1:20890/
./bin/ara2089 --version
make check                                     # testes + diff do gráfico + demo + exemplo
```

O JSON de entrada é um array de cenários ou `{"scenarios":[...]}`; veja
`exemplo/cenarios.json` para campos e faixas exatos.

## API (só local, 127.0.0.1:20890)

- `GET /api/health` → `{"ok":true,"agente":"ara2089","porta":20890}`
- `GET /api/demo` → a análise da demo em JSON
- `POST /api/evaluate` com `{"scenarios":[...]}` → análise completa em JSON

## Testes

```sh
node --test tests/*.test.ts   # notas, alertas, validação, servidor, i18n
```

Os testes de i18n verificam que os dicionários EN/PT/ES têm exatamente as
mesmas chaves, que o HTML servido embute os três com seletor, inglês
padrão e preferência em `localStorage`, e que os três READMEs existem e
se linkam.

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1:20890`,
sem CDN, sem telemetria e sem chamada de rede externa; seus dados de
cenário nunca saem da máquina.

## Limites honestos

É uma ajuda de planejamento sobre números que você fornece. Não observa
nada por si — sem sensores, sem conexão com robô, sem diagnóstico. **Não**
é certificação clínica, psicológica nem ética e não substitui cuidado
profissional, conversa em família nem a documentação de segurança do
fabricante. Apego e benefício são subjetivos; trate as notas como roteiro
estruturado de conversa, não como veredito sobre uma pessoa.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
