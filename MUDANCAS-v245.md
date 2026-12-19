# v245 · o que mudou (19/12/2026)

Base: v244. Feito a partir das 4 rodadas com 11 especialistas (prévia aprovada). Nada foi removido.

## Tela Hoje e rotina
- "Fazer agora" no topo com os dois relógios (Leitura e Questões) e o próximo passo: revisão vencida, leitura de onde parou, questões. Os blocos de antes ficam embaixo, em "Mais do seu dia".
- Minha meta: 30 min a 4h ou valor livre, divisão leitura/questões e dias de estudo (padrão 1h + 1h).
- Dia fechado com amanhã pronto, lembrete no calendário (.ics e Google Agenda) e número no ícone do app.
- Tela de volta "Faz N dias. Vamos com 20 min?" e meta mais leve na semana para quem sumiu 7 dias ou mais.
- Sessão curta de 10, 25 ou 50 min. Relatório da semana na segunda, com Copiar resumo.
- Julgado do dia (quando o filtro do cargo da Jurisprudência está disponível).

## Estudo e questões
- Aulas filtradas pelo cargo: 274 do Investigador; Física PRF, Processo Civil, Direito Civil e Processual do Trabalho em "Outras matérias", recolhido, sem apagar.
- Fila única "Revisar hoje": questões erradas, julgados marcados Revisar e artigos com estrela, em 1/3/7/15/30 dias, até 30 por dia.
- Ouvir a lei: leitura em voz alta com a voz do aparelho, pausar, voltar e velocidade.
- Desafio relâmpago FGV (5 questões em 3 min, iguais para todos no dia) e simulado no formato FGV de 35 ou 70 questões, com resultado por matéria e continuação em outro aparelho.
- "Tenho certeza / Na dúvida" na tela de questões; riscar e motivo do erro nos questionários novos.
- Trilha no Painel com o % do edital treinado pelos pesos do edital 04/2024.

## Visual
- Cores com contraste correto, azul da marca unificado, cabeçalho e barra do celular claros no tema claro, foco visível, botões de 44 px, Jota nas telas vazias e esqueleto no carregamento. Marcação estratégica intacta.

## Bugs e estabilidade
- Corrigido: aparelho com versão antiga apagava da conta o progresso novo.
- Registro de erros no aparelho (sem dados pessoais) e tela "Algo deu errado" com Recarregar, Modo de segurança, Enviar relatório e Continuar.
- Supabase com falha: espera que dobra até 30 min, sem deslogar à toa.
- Se as aulas não carregarem, Lei Seca e Juris continuam funcionando, com "Tentar de novo".
- Service worker mais seguro e versao.json para desligar um módulo ou voltar versão sem mexer no código.

## Segurança e defesa (lado do app)
- Chave do conteúdo fora do localStorage; CPF fora da sessão salva; Sair encerra a sessão no servidor; proteção contra abrir o app dentro de outro site.
- Marca d'água em PDF e impressão (nome, e-mail mascarado, data, código da conta, nº do documento e marcas invisíveis).
- PDF de várias aulas travado nos 7 primeiros dias; PDF de uma aula sai com marca d'água.
- Copiar com crédito ("Fonte: Buscador da Aprovação"), até 1.500 caracteres no Ctrl+A, sem bloquear seleção.
- Preparado para os 2 pacotes dos 7 dias, limite de 2 aparelhos, "Seus aparelhos" e painel de uso suspeito (Alt+Shift+S, só admin): tudo dormente até o SQL ser rodado.

## Testes (feitos aqui, sem navegador real)
- App montado no jsdom com Supabase simulado: 25 de 25 (login, conteúdo, troca de conta, 2 aparelhos, aparelho velho, falhas, marca d'água, 7 dias, versao.json, módulos novos no Hoje). Módulos isolados: 19 + 21 + 43 testes. Os 24 scripts passam na checagem de sintaxe.
- Ainda não visto num navegador de verdade: conferir no site logado como aluno antes do dia 26.

## O que ficou de fora e por quê
- Respostas do desafio e do simulado novos não entram no XP nem no ranking (o motor de questões é cifrado). O simulado antigo com ranking continua.
- Flashcards vencidos fora da fila Revisar hoje; questões "do mesmo assunto" só abrem a aba Questões.
- Unidade de estudo com Teste-se, Raio-X de entrada, plano pelo peso do edital, Gêmeos da lei e os 2 pacotes dos 7 dias precisam do código-fonte (jg-fonte).
- Ordem da barra de baixo do celular não mudou (é montada pelo código cifrado).
- Textos de Privacidade e Termos sobre registro de erros, aparelhos e marca d'água: pendentes de você.
- Enquanto existir aparelho com a v244, ele ainda pode apagar as chaves novas da conta; a v245 devolve no próximo sync.
