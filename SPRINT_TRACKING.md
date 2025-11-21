# DISCIPLINA OS - Acompanhamento de Sprints

**Última atualização:** 2024-12-19

---

## 📊 Status Geral

| Sprint | Status | Progresso | Data Início | Data Fim |
|--------|--------|-----------|-------------|----------|
| Sprint 0 - Fundação | ✅ Concluído | 100% | - | - |
| Sprint 1 - Autenticação Core | ✅ Concluído | 100% | - | - |
| Sprint 1.5 - Melhorias de Autenticação | 🔄 Em Andamento | 60% | - | - |
| Sprint 2 - CRUD Tasks & Projects | ✅ Concluído | 100% | 2024-12-19 | 2024-12-19 |
| Sprint 3 - CRUD Habits & Goals | ⏳ Pendente | 0% | - | - |
| Sprint 4 - Focus Sessions & Pomodoro | ⏳ Pendente | 0% | - | - |
| Sprint 5 - Sistema de Gatilhos | ⏳ Pendente | 0% | - | - |
| Sprint 6 - Métricas e Analytics | ⏳ Pendente | 0% | - | - |
| Sprint 7 - Expert IA | ⏳ Pendente | 0% | - | - |
| Sprint 8 - Sistema de Accountability | ⏳ Pendente | 0% | - | - |
| Sprint 9 - Testes Automatizados | ⏳ Pendente | 0% | - | - |
| Sprint 10 - Deploy e Otimização | ⏳ Pendente | 0% | - | - |

**Legenda:**
- ✅ Concluído
- 🔄 Em Andamento
- ⏳ Pendente
- ⚠️ Bloqueado

---

## Sprint 0 - Fundação ✅ CONCLUÍDO

**Objetivo:** Estrutura base do projeto e configurações iniciais

### Tarefas

- [x] Estrutura do projeto (Vite + React + TypeScript)
- [x] Configuração do Tailwind CSS
- [x] Banco de dados MySQL com schema completo
- [x] Backend Node.js/Express com endpoints básicos
- [x] Todas as páginas de UI implementadas
- [x] Zustand stores para Tasks, Habits, Goals, Focus, Triggers
- [x] Navegação completa e testada

**Notas:** Base sólida estabelecida. Todas as páginas principais criadas com estrutura básica.

---

## Sprint 1 - Autenticação Core ✅ CONCLUÍDO

**Objetivo:** Implementar sistema completo de autenticação tradicional (email/senha) e perfis de usuário

### Backend - Autenticação

- [x] Instalar bcrypt para hash de senhas
- [x] Endpoint POST /auth/register (email, senha, nome)
  - [x] Validação de email único
  - [x] Hash de senha com bcrypt (salt rounds: 10)
  - [x] Criação de usuário e perfil inicial
- [x] Endpoint POST /auth/login (email, senha)
  - [x] Validação de credenciais
  - [x] Comparação de senha com bcrypt
  - [x] Geração de JWT (access token + refresh token)
- [x] Endpoint POST /auth/refresh (refresh token)
  - [x] Validação de refresh token
  - [x] Geração de novo access token
- [x] Endpoint POST /auth/logout
  - [x] Invalidação de tokens (blacklist ou remoção)
- [x] Middleware de autenticação (verificação de JWT)
- [x] Endpoint POST /auth/forgot-password (email)
  - [x] Geração de token de recuperação
  - [ ] Envio de email (opcional: usar nodemailer)
- [x] Endpoint POST /auth/reset-password (token, nova senha)

### Backend - Perfis

- [x] GET /api/profile (retorna perfil do usuário autenticado)
- [x] PUT /api/profile (atualiza dados do perfil)
- [x] POST /api/profile/avatar
- [x] DELETE /api/profile/avatar

### Frontend - Autenticação

- [x] Página de Login (/login)
  - [x] Form com email e senha
  - [x] Validação e error handling
  - [x] Link para "Criar conta"
- [x] Página de Registro (/register)
  - [x] Form com nome, email, senha, confirmar senha
  - [x] Indicador de força de senha
  - [x] Validação completa
- [x] Página de Recuperação de Senha
- [x] Página de Redefinição de Senha
- [x] AuthStore com Zustand
  - [x] Estado: user, tokens, isAuthenticated, isLoading, error
  - [x] Actions: login, register, logout, refreshAccessToken
  - [x] Persistência em localStorage
- [x] Protected Routes (ProtectedRoute component)
  - [x] Redirecionar para /login se não autenticado
- [x] Interceptor HTTP (fetchWithAuth)
  - [x] Adicionar token em todas as requisições
  - [x] Refresh automático em 401/403

### Frontend - Perfil

- [x] Integrar página Settings com backend
- [x] Upload de avatar com preview
- [x] Edição de nome, bio, preferências
- [x] Validação de formulário

**Critérios de Aceitação:**
- ✅ Usuário consegue se registrar com email e senha
- ✅ Senha é armazenada com hash bcrypt
- ✅ Login retorna JWT válido
- ✅ Token JWT é armazenado (localStorage)
- ✅ Token é renovado automaticamente antes de expirar
- ✅ Rotas protegidas redirecionam para login
- ✅ Perfil pode ser editado e salvo no banco
- ✅ Avatar pode ser enviado e exibido

---

## Sprint 1.5 - Melhorias de Autenticação 🔄 EM ANDAMENTO

**Objetivo:** Completar funcionalidades de autenticação e melhorias de segurança

### Tarefas

- [x] Correção de redirect no logout
- [x] Forgot/reset password (implementado, falta envio de email)
- [x] Upload de avatar de perfil
- [ ] Rate limiting em endpoints de auth
- [ ] Remember me functionality
- [ ] Session management aprimorado
- [ ] Envio de email para recuperação de senha (nodemailer)
- [ ] Verificação de email (opcional)
- [ ] Autenticação de dois fatores (2FA) - futuro

**Progresso:** 60% - Funcionalidades principais implementadas, faltam melhorias de segurança

---

## Sprint 2 - CRUD Completo: Tasks & Projects ✅ CONCLUÍDO

**Objetivo:** Implementar operações completas de criação, leitura, atualização e exclusão para tarefas

**Duração estimada:** 1 semana
**Data de conclusão:** 2024-12-19

### Backend - Tasks

- [x] PUT/PATCH endpoint para atualizar tarefas
- [x] DELETE endpoint para remover tarefas
- [x] Endpoint para atualizar status da tarefa
- [x] Endpoint para reordenar tarefas (position)
- [x] Filtros e paginação em GET /tasks
  - [x] Filtro por status
  - [x] Filtro por prioridade
  - [x] Filtro por categoria
  - [x] Filtro por data
  - [x] Ordenação (data, prioridade, título)
  - [x] Paginação

### Backend - Task Categories

- [x] CRUD completo para categorias
  - [x] GET /api/task-categories
  - [x] POST /api/task-categories
  - [x] PUT /api/task-categories/:id
  - [x] DELETE /api/task-categories/:id
- [x] Associação de tarefas a categorias
- [x] Validação de categoria ao criar/editar tarefa

### Frontend - Tasks

- [x] Modal/Form para criar nova tarefa
  - [x] Campos: título, descrição, prioridade, categoria, data de vencimento
  - [x] Validação de formulário
  - [x] Integração com API
- [x] Modal/Form para editar tarefa existente
  - [x] Carregar dados da tarefa
  - [x] Atualizar via API
- [x] Confirmação de exclusão
  - [x] Modal de confirmação
  - [x] Chamada DELETE na API
- [x] Atualização de status (pending → in_progress → completed)
  - [x] Botões de ação rápida
  - [x] Atualização via API
- [x] Filtros por status, prioridade, categoria
  - [x] UI de filtros
  - [x] Aplicação de filtros na lista
- [x] Ordenação por data, prioridade
  - [x] Seletor de ordenação
  - [x] Aplicação de ordenação

### Frontend - Drag and Drop

- [x] Implementar react-beautiful-dnd ou dnd-kit
- [x] Drag entre colunas do Kanban
  - [x] Feedback visual durante drag
  - [x] Atualização de status ao soltar
- [x] Persistir nova posição no backend
  - [x] Endpoint para atualizar position
  - [x] Chamada API ao soltar
- [x] Feedback visual durante drag
  - [x] Preview da tarefa
  - [x] Indicador de drop zone

**Critérios de Aceitação:**
- ✅ Usuário pode criar, editar e deletar tarefas
- ✅ Tarefas podem ser movidas entre colunas via drag and drop
- ✅ Mudanças são persistidas no banco de dados
- ✅ Filtros e ordenação funcionam corretamente

**Testes:**
- [ ] Teste de criação de tarefa com campos obrigatórios
- [ ] Teste de edição e exclusão
- [ ] Teste de drag and drop entre colunas
- [ ] Teste de filtros e ordenação

**Notas:** 
- Todos os endpoints protegidos com autenticação
- Parse de tags JSON implementado no backend
- Build TypeScript passando sem erros
- Componentes criados: TaskForm, TaskFilters, TaskKanban, TaskCard (atualizado), CategorySelector, CategoryManager
- Stores atualizados: TaskStore, CategoryStore (novo)

---

## Sprint 3 - CRUD Completo: Habits & Goals ⏳ PENDENTE

**Objetivo:** Completar funcionalidades de hábitos e metas

**Duração estimada:** 1 semana

### Backend - Habits

- [ ] PUT/PATCH para atualizar hábitos
- [ ] DELETE para remover hábitos
- [ ] POST /habits/:id/entries para registrar conclusão
- [ ] GET /habits/:id/entries para histórico
- [ ] Cálculo automático de streaks
  - [ ] Lógica de streak diário
  - [ ] Lógica de streak semanal
  - [ ] Atualização de best_streak

### Backend - Goals

- [ ] PUT/PATCH para atualizar metas
- [ ] DELETE para remover metas
- [ ] CRUD para milestones
  - [ ] GET /goals/:id/milestones
  - [ ] POST /goals/:id/milestones
  - [ ] PUT /goals/:id/milestones/:milestoneId
  - [ ] DELETE /goals/:id/milestones/:milestoneId
- [ ] Cálculo automático de progress_percentage
  - [ ] Baseado em milestones completados
  - [ ] Baseado em current_value vs target_value

### Frontend - Habits

- [ ] Modal para criar/editar hábito
  - [ ] Campos: título, descrição, frequência, meta diária
  - [ ] Validação
- [ ] Botão para marcar hábito como concluído
  - [ ] Registro de entrada no banco
  - [ ] Atualização de streak
- [ ] Visualização de streak com animação
  - [ ] Contador de streak atual
  - [ ] Melhor streak
  - [ ] Animação ao completar
- [ ] Calendário de hábitos (react-calendar)
  - [ ] Marcação de dias completados
  - [ ] Visualização de histórico
- [ ] Gráfico de consistência semanal
  - [ ] Integração com Chart.js
  - [ ] Dados reais do banco

### Frontend - Goals

- [ ] Modal para criar/editar meta
  - [ ] Campos: título, descrição, valor alvo, unidade, data alvo
  - [ ] Validação
- [ ] Adicionar/editar milestones
  - [ ] Form de milestone
  - [ ] Lista de milestones
  - [ ] Marcar milestone como completo
- [ ] Barra de progresso animada
  - [ ] Cálculo de porcentagem
  - [ ] Animação ao atualizar
- [ ] Atualização manual de progresso
  - [ ] Input para current_value
  - [ ] Atualização via API
- [ ] Visualização de metas por status
  - [ ] Filtros: active, completed, archived
  - [ ] Cards de metas

**Critérios de Aceitação:**
- [ ] Hábitos podem ser criados, editados e deletados
- [ ] Streak é calculado automaticamente ao marcar conclusão
- [ ] Metas podem ter milestones adicionados
- [ ] Progresso de metas é calculado e exibido corretamente

**Testes:**
- [ ] Teste de criação e conclusão de hábito
- [ ] Teste de cálculo de streak
- [ ] Teste de criação de meta com milestones
- [ ] Teste de cálculo de progresso

---

## Sprint 4 - Focus Sessions & Pomodoro ⏳ PENDENTE

**Objetivo:** Implementar sistema completo de sessões de foco com timer funcional

**Duração estimada:** 1 semana

### Backend - Focus Sessions

- [ ] PUT/PATCH para atualizar sessão
- [ ] DELETE para remover sessão
- [ ] Endpoint para estatísticas de foco
  - [ ] GET /api/focus-sessions/stats
  - [ ] Horas totais por período
  - [ ] Média de foco score
  - [ ] Sessões completadas
- [ ] CRUD para pomodoro_settings
  - [ ] GET /api/pomodoro-settings
  - [ ] PUT /api/pomodoro-settings

### Frontend - Focus Timer

- [ ] Timer funcional com estados (work, short break, long break)
  - [ ] Contador regressivo
  - [ ] Transição entre estados
  - [ ] Persistência de estado
- [ ] Controles: start, pause, resume, stop
  - [ ] Botões de controle
  - [ ] Estados do timer
  - [ ] Salvamento ao parar
- [ ] Notificações sonoras/visuais ao término
  - [ ] Som de notificação
  - [ ] Notificação do navegador
  - [ ] Configuração de som
- [ ] Contador de interrupções
  - [ ] Botão de interrupção
  - [ ] Registro no banco
- [ ] Associação de sessão a tarefa específica
  - [ ] Seletor de tarefa
  - [ ] Link com tarefa

### Frontend - Focus Analytics

- [ ] Gráfico de horas de foco por dia/semana
  - [ ] Integração com Chart.js
  - [ ] Dados reais do banco
- [ ] Estatísticas de produtividade
  - [ ] Total de horas
  - [ ] Média diária
  - [ ] Sessões completadas
- [ ] Histórico de sessões com detalhes
  - [ ] Lista de sessões
  - [ ] Filtros por período
  - [ ] Detalhes de cada sessão
- [ ] Focus score calculation
  - [ ] Algoritmo de cálculo
  - [ ] Exibição de score

### Configurações de Pomodoro

- [ ] Personalização de durações
  - [ ] Work duration
  - [ ] Short break duration
  - [ ] Long break duration
  - [ ] Long break interval
- [ ] Auto-start de breaks/pomodoros
  - [ ] Toggle de configuração
  - [ ] Implementação de auto-start
- [ ] Preferências de som
  - [ ] Toggle de som
  - [ ] Seleção de som

**Critérios de Aceitação:**
- [ ] Timer funciona corretamente com todos os estados
- [ ] Sessões são salvas no banco com duração real
- [ ] Estatísticas refletem dados reais do banco
- [ ] Configurações de Pomodoro são persistidas

**Testes:**
- [ ] Teste de timer (start, pause, stop)
- [ ] Teste de salvamento de sessão
- [ ] Teste de cálculo de estatísticas
- [ ] Teste de configurações personalizadas

---

## Sprint 5 - Sistema de Gatilhos e Notificações ⏳ PENDENTE

**Objetivo:** Implementar sistema de gatilhos automáticos e notificações

**Duração estimada:** 1 semana

### Backend - Triggers

- [ ] PUT/PATCH para atualizar gatilhos
- [ ] DELETE para remover gatilhos
- [ ] Endpoint para ativar/desativar gatilho
- [ ] Sistema de execução de gatilhos (cron jobs)
  - [ ] Setup de node-cron
  - [ ] Execução periódica
  - [ ] Avaliação de condições
  - [ ] Execução de ações
- [ ] Logs de execução de gatilhos
  - [ ] Tabela trigger_logs
  - [ ] Registro de execuções
  - [ ] Status de execução

### Backend - Notificações

- [ ] Criar tabela notifications
  - [ ] Campos: id, user_id, type, title, message, read, created_at
- [ ] CRUD para notificações
  - [ ] GET /api/notifications
  - [ ] POST /api/notifications
  - [ ] PUT /api/notifications/:id/read
  - [ ] DELETE /api/notifications/:id
- [ ] Endpoint para marcar como lida
- [ ] Sistema de envio (email, push, in-app)
  - [ ] In-app notifications
  - [ ] Email notifications (futuro)
  - [ ] Push notifications (futuro)

### Frontend - Triggers

- [ ] Modal para criar/editar gatilho
  - [ ] Campos: título, descrição, tipo, condição, ação
  - [ ] Validação
- [ ] Seletor de tipo (time, location, event)
  - [ ] UI de seleção
  - [ ] Campos condicionais por tipo
- [ ] Editor de condições e ações
  - [ ] Interface de edição
  - [ ] Validação de sintaxe
- [ ] Toggle para ativar/desativar
  - [ ] Switch de ativação
  - [ ] Atualização via API
- [ ] Histórico de execuções
  - [ ] Lista de logs
  - [ ] Filtros e paginação

### Frontend - Notificações

- [ ] Badge de notificações não lidas
  - [ ] Contador no header
  - [ ] Atualização em tempo real
- [ ] Dropdown de notificações
  - [ ] Lista de notificações
  - [ ] Scroll infinito
  - [ ] Marcar como lida
- [ ] Marcar como lida
  - [ ] Ação individual
  - [ ] Marcar todas como lidas
- [ ] Configurações de notificação
  - [ ] Preferências por tipo
  - [ ] Frequência de notificações

**Critérios de Aceitação:**
- [ ] Gatilhos são executados automaticamente no horário configurado
- [ ] Notificações são enviadas e exibidas corretamente
- [ ] Usuário pode configurar preferências de notificação
- [ ] Histórico de execuções é visível

**Testes:**
- [ ] Teste de criação de gatilho com condição
- [ ] Teste de execução automática (mock de cron)
- [ ] Teste de envio de notificação
- [ ] Teste de marcação como lida

---

## Sprint 6 - Métricas e Analytics com Dados Reais ⏳ PENDENTE

**Objetivo:** Conectar gráficos e analytics a dados reais do banco

**Duração estimada:** 1 semana

### Backend - Analytics

- [ ] Endpoint para estatísticas do dashboard
  - [ ] GET /api/analytics/dashboard
  - [ ] KPIs principais
  - [ ] Dados agregados
- [ ] Endpoint para atividade semanal
  - [ ] GET /api/analytics/weekly-activity
  - [ ] Dados por dia da semana
- [ ] Endpoint para distribuição por categoria
  - [ ] GET /api/analytics/category-distribution
  - [ ] Tarefas por categoria
  - [ ] Hábitos por categoria
- [ ] Endpoint para scoring de disciplina
  - [ ] GET /api/analytics/discipline-score
  - [ ] Cálculo de score
  - [ ] Histórico de scores
- [ ] Endpoint para previsões (mock inicial)
  - [ ] GET /api/analytics/predictions
  - [ ] Algoritmo simples de previsão

### Frontend - Metrics

- [ ] Integrar gráficos com dados reais
  - [ ] Substituir placeholders
  - [ ] Carregar dados da API
- [ ] KPIs dinâmicos (conclusão, foco, consistência)
  - [ ] Cálculo em tempo real
  - [ ] Atualização automática
- [ ] Filtros por período (7 dias, 30 dias, ano)
  - [ ] UI de filtros
  - [ ] Aplicação de filtros
- [ ] Comparação com períodos anteriores
  - [ ] Gráfico comparativo
  - [ ] Indicadores de mudança

### Frontend - Analytics

- [ ] Radar chart com dados reais (Wheel of Life)
  - [ ] Integração com Chart.js
  - [ ] Dados de diferentes áreas
- [ ] Insights preditivos (mock inicial)
  - [ ] Exibição de insights
  - [ ] Sugestões baseadas em dados
- [ ] Sistema de badges/conquistas
  - [ ] Tabela de badges
  - [ ] Lógica de desbloqueio
  - [ ] Exibição de badges
- [ ] Previsão de burnout (algoritmo simples)
  - [ ] Cálculo de risco
  - [ ] Alertas preventivos

### Cálculos de Scoring

- [ ] Algoritmo de productivity_score
  - [ ] Fórmula baseada em tarefas completadas
  - [ ] Peso por prioridade
- [ ] Algoritmo de focus_score
  - [ ] Baseado em sessões de foco
  - [ ] Duração e consistência
- [ ] Algoritmo de consistency_score
  - [ ] Baseado em hábitos
  - [ ] Streaks e frequência

**Critérios de Aceitação:**
- [ ] Gráficos exibem dados reais do banco de dados
- [ ] KPIs são calculados dinamicamente
- [ ] Filtros de período funcionam corretamente
- [ ] Scoring é calculado e atualizado automaticamente

**Testes:**
- [ ] Teste de cálculo de KPIs
- [ ] Teste de filtros de período
- [ ] Teste de algoritmos de scoring
- [ ] Teste de geração de insights

---

## Sprint 7 - Expert IA - Integração Real ⏳ PENDENTE

**Objetivo:** Integrar API de IA real para o assistente conversacional

**Duração estimada:** 1 semana

### Backend - IA

- [ ] Integração com OpenAI API ou Google Gemini
  - [ ] Setup de API key
  - [ ] Cliente de API
  - [ ] Tratamento de erros
- [ ] Endpoint POST /chat com streaming
  - [ ] Streaming de respostas
  - [ ] SSE (Server-Sent Events)
- [ ] Contexto de usuário (tarefas, hábitos, metas)
  - [ ] Busca de dados do usuário
  - [ ] Injeção de contexto
- [ ] Sistema de prompts otimizados
  - [ ] System prompt para produtividade
  - [ ] Templates de prompts
- [ ] Histórico de conversas no banco
  - [ ] Tabela conversations
  - [ ] Tabela messages
  - [ ] Salvamento de histórico

### Frontend - Expert IA

- [ ] Chat com streaming de respostas
  - [ ] Interface de chat
  - [ ] Exibição de streaming
  - [ ] Typing indicator
- [ ] Histórico de conversas
  - [ ] Lista de conversas
  - [ ] Carregamento de histórico
- [ ] Quick actions sugeridas
  - [ ] Botões de ação rápida
  - [ ] Integração com funcionalidades
- [ ] Contexto visual (mostrar tarefas/hábitos relevantes)
  - [ ] Cards de contexto
  - [ ] Links para ações

### Prompts e Contexto

- [ ] System prompt para produtividade
  - [ ] Definição de personalidade
  - [ ] Instruções de comportamento
- [ ] Injeção de contexto do usuário
  - [ ] Tarefas pendentes
  - [ ] Hábitos ativos
  - [ ] Metas em andamento
- [ ] Sugestões baseadas em dados
  - [ ] Análise de padrões
  - [ ] Recomendações personalizadas
- [ ] Análise de sentimento (opcional)
  - [ ] Detecção de tom
  - [ ] Respostas empáticas

**Critérios de Aceitação:**
- [ ] Chat responde com IA real
- [ ] Respostas são contextualizadas com dados do usuário
- [ ] Histórico de conversas é salvo
- [ ] Sugestões são acionáveis

**Testes:**
- [ ] Teste de envio de mensagem e resposta
- [ ] Teste de contexto de usuário
- [ ] Teste de salvamento de histórico
- [ ] Teste de quick actions

---

## Sprint 8 - Sistema de Accountability ⏳ PENDENTE

**Objetivo:** Implementar funcionalidades de accountability social

**Duração estimada:** 1 semana

### Backend - Accountability

- [ ] Tabela accountability_partners
  - [ ] Campos: id, user1_id, user2_id, status, created_at
- [ ] Tabela accountability_commitments
  - [ ] Campos: id, user_id, title, description, deadline, status, created_at
- [ ] Tabela check_ins
  - [ ] Campos: id, commitment_id, user_id, status, notes, created_at
- [ ] Endpoint para convidar parceiro
  - [ ] POST /api/accountability/invite
  - [ ] Envio de convite por email
- [ ] Endpoint para aceitar/rejeitar convite
  - [ ] PUT /api/accountability/invite/:id/accept
  - [ ] PUT /api/accountability/invite/:id/reject
- [ ] Endpoint para criar compromisso público
  - [ ] POST /api/accountability/commitments
- [ ] Endpoint para check-ins
  - [ ] POST /api/accountability/check-ins
  - [ ] GET /api/accountability/check-ins

### Frontend - Accountability

- [ ] Lista de parceiros
  - [ ] Cards de parceiros
  - [ ] Status da parceria
- [ ] Convite de parceiros (email)
  - [ ] Form de convite
  - [ ] Validação de email
- [ ] Feed de atividades compartilhadas
  - [ ] Timeline de atividades
  - [ ] Filtros e ordenação
- [ ] Criação de compromissos públicos
  - [ ] Form de compromisso
  - [ ] Definição de deadline
- [ ] Sistema de check-ins
  - [ ] Form de check-in
  - [ ] Status de check-in
  - [ ] Histórico de check-ins
- [ ] Penalidades configuráveis
  - [ ] Configuração de penalidades
  - [ ] Aplicação automática

### Notificações de Accountability

- [ ] Lembretes de check-in
  - [ ] Notificações automáticas
  - [ ] Configuração de frequência
- [ ] Alertas de compromissos não cumpridos
  - [ ] Detecção de atraso
  - [ ] Notificações de alerta
- [ ] Notificações de atividades de parceiros
  - [ ] Atualizações em tempo real
  - [ ] Feed de notificações

**Critérios de Aceitação:**
- [ ] Usuário pode convidar e adicionar parceiros
- [ ] Compromissos públicos são criados e monitorados
- [ ] Check-ins são registrados
- [ ] Feed de atividades é atualizado em tempo real

**Testes:**
- [ ] Teste de convite de parceiro
- [ ] Teste de criação de compromisso
- [ ] Teste de check-in
- [ ] Teste de feed de atividades

---

## Sprint 9 - Testes Automatizados e Qualidade ⏳ PENDENTE

**Objetivo:** Garantir qualidade e estabilidade com testes automatizados

**Duração estimada:** 1 semana

### Backend - Testes

- [ ] Setup de Jest ou Vitest
  - [ ] Configuração de ambiente de teste
  - [ ] Setup de banco de teste
- [ ] Testes unitários para controllers
  - [ ] AuthController
  - [ ] TaskController
  - [ ] HabitController
  - [ ] GoalController
- [ ] Testes de integração para APIs
  - [ ] Endpoints de autenticação
  - [ ] Endpoints de CRUD
  - [ ] Endpoints de analytics
- [ ] Testes de autenticação
  - [ ] Login/registro
  - [ ] Refresh token
  - [ ] Protected routes
- [ ] Coverage mínimo de 70%
  - [ ] Configuração de coverage
  - [ ] Relatórios de coverage

### Frontend - Testes

- [ ] Setup de Vitest + React Testing Library
  - [ ] Configuração de ambiente
  - [ ] Mocks de API
- [ ] Testes de componentes críticos
  - [ ] Login/Register
  - [ ] Dashboard
  - [ ] TaskList
  - [ ] HabitTracker
- [ ] Testes de stores Zustand
  - [ ] AuthStore
  - [ ] TaskStore
  - [ ] HabitStore
- [ ] Testes de integração de fluxos
  - [ ] Fluxo de autenticação
  - [ ] Fluxo de criação de tarefa
  - [ ] Fluxo de criação de hábito
- [ ] Coverage mínimo de 60%
  - [ ] Configuração de coverage
  - [ ] Relatórios de coverage

### E2E - Testes

- [ ] Setup de Playwright ou Cypress
  - [ ] Configuração de ambiente
  - [ ] Scripts de teste
- [ ] Testes de fluxo de autenticação
  - [ ] Registro
  - [ ] Login
  - [ ] Logout
- [ ] Testes de CRUD de tarefas
  - [ ] Criar tarefa
  - [ ] Editar tarefa
  - [ ] Deletar tarefa
- [ ] Testes de criação de hábitos
  - [ ] Criar hábito
  - [ ] Marcar como concluído
- [ ] Testes de timer de foco
  - [ ] Iniciar timer
  - [ ] Pausar timer
  - [ ] Completar sessão

### Qualidade de Código

- [ ] ESLint configurado
  - [ ] Regras customizadas
  - [ ] Integração com CI
- [ ] Prettier configurado
  - [ ] Formatação automática
  - [ ] Integração com editor
- [ ] Husky para pre-commit hooks
  - [ ] Lint antes de commit
  - [ ] Testes antes de commit
- [ ] CI com GitHub Actions
  - [ ] Pipeline de testes
  - [ ] Pipeline de build
  - [ ] Notificações

**Critérios de Aceitação:**
- [ ] Testes unitários e de integração passam
- [ ] Coverage atinge metas definidas
- [ ] Testes E2E cobrem fluxos principais
- [ ] CI roda automaticamente em PRs

**Testes:**
- [ ] Executar suite completa de testes
- [ ] Verificar coverage reports
- [ ] Testar CI pipeline

---

## Sprint 10 - Deploy e Otimização ⏳ PENDENTE

**Objetivo:** Preparar aplicação para produção e realizar deploy

**Duração estimada:** 1 semana

### Infraestrutura

- [ ] Configurar servidor de produção (VPS, AWS, etc.)
  - [ ] Escolha de provedor
  - [ ] Setup de servidor
- [ ] Setup de MySQL em produção
  - [ ] Instalação de MySQL
  - [ ] Configuração de segurança
  - [ ] Backup automático
- [ ] Configurar variáveis de ambiente
  - [ ] Arquivo .env.production
  - [ ] Secrets management
- [ ] SSL/HTTPS com Let's Encrypt
  - [ ] Instalação de certificado
  - [ ] Renovação automática

### Backend - Deploy

- [ ] Build de produção
  - [ ] Otimização de build
  - [ ] Minificação
- [ ] PM2 ou Docker para gerenciamento
  - [ ] Configuração de PM2
  - [ ] Dockerfile (opcional)
- [ ] Logs estruturados
  - [ ] Winston ou Pino
  - [ ] Rotação de logs
- [ ] Monitoramento (opcional: Sentry)
  - [ ] Setup de Sentry
  - [ ] Tracking de erros

### Frontend - Deploy

- [ ] Build otimizado (Vite)
  - [ ] Otimização de assets
  - [ ] Code splitting
- [ ] Deploy em Vercel/Netlify ou servidor próprio
  - [ ] Configuração de deploy
  - [ ] Variáveis de ambiente
- [ ] CDN para assets
  - [ ] Configuração de CDN
  - [ ] Cache de assets
- [ ] Service Worker para PWA (opcional)
  - [ ] Setup de service worker
  - [ ] Cache offline

### Otimizações

- [ ] Lazy loading de rotas
  - [ ] React.lazy
  - [ ] Suspense
- [ ] Code splitting
  - [ ] Divisão por rotas
  - [ ] Divisão por features
- [ ] Otimização de imagens
  - [ ] Compressão
  - [ ] Formatos modernos (WebP)
- [ ] Caching de API
  - [ ] Cache de requisições
  - [ ] Invalidação de cache
- [ ] Compressão gzip/brotli
  - [ ] Configuração de compressão
  - [ ] Teste de compressão

### Segurança

- [ ] Rate limiting
  - [ ] Configuração de limites
  - [ ] Proteção de endpoints
- [ ] CORS configurado
  - [ ] Whitelist de origens
  - [ ] Configuração de headers
- [ ] Helmet.js para headers
  - [ ] Configuração de segurança
  - [ ] Headers de segurança
- [ ] Sanitização de inputs
  - [ ] Validação de inputs
  - [ ] Proteção contra XSS
- [ ] Auditoria de dependências
  - [ ] npm audit
  - [ ] Atualização de dependências

**Critérios de Aceitação:**
- [ ] Aplicação está acessível em produção
- [ ] Performance é aceitável (Lighthouse > 80)
- [ ] Segurança básica está implementada
- [ ] Logs e monitoramento funcionam

**Testes:**
- [ ] Teste de performance com Lighthouse
- [ ] Teste de segurança com OWASP ZAP
- [ ] Teste de carga (opcional)
- [ ] Teste de acessibilidade

---

## 📈 Métricas de Sucesso

### Por Sprint
- [ ] Todos os critérios de aceitação atendidos
- [ ] Testes específicos do sprint passando
- [ ] Code review aprovado
- [ ] Deploy em ambiente de staging

### Geral
- [ ] Cobertura de testes > 70% (backend) e > 60% (frontend)
- [ ] Performance Lighthouse > 80
- [ ] Acessibilidade WCAG AA
- [ ] Zero vulnerabilidades críticas
- [ ] Documentação atualizada

---

## 📝 Notas Importantes

- Cada sprint deve terminar com uma demo funcional
- Testes devem ser escritos junto com o código, não depois
- Code review é obrigatório para todas as mudanças
- Documentação deve ser atualizada continuamente
- Refactoring deve ser feito incrementalmente, não em sprints separados

---

## 🔄 Próximos Passos Imediatos

1. Revisar este plano com stakeholders
2. Priorizar sprints conforme necessidades do negócio
3. Iniciar Sprint 1.5 (completar melhorias de autenticação)
4. Configurar ferramentas de gestão (Jira, Trello, GitHub Projects)
5. Definir cerimônias (daily, planning, review, retro)

---

**Última atualização:** 2024-12-19

