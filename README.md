Neste primeiro momento, o foco do desenvolvimento foi exclusivamente no frontend visual da plataforma, com objetivo de prototipação e validação da experiência do usuário. A proposta consiste na criação de um marketplace de figurinhas; inicialmente o conceito estava voltado para figurinhas da Copa do Mundo, motivo pelo qual ainda existem alguns resquícios dessa temática em partes da interface.

A ideia foi construir uma experiência moderna, intuitiva e visualmente atrativa, priorizando UI/UX premium, responsividade e um alto nível de acabamento visual.

Considerando o tempo disponível e a estratégia adotada para o projeto, optou-se por não implementar inicialmente backend, autenticação, banco de dados, APIs, deploy ou regras de negócio. A prioridade foi validar a experiência do usuário, a arquitetura visual da aplicação e a navegação entre as funcionalidades principais antes da construção da camada de serviços.

O desenvolvimento concentrou-se na criação das telas, componentes, fluxos de navegação, estados visuais e experiência do usuário, utilizando referências de marketplaces modernos, plataformas de colecionáveis digitais e aplicações SaaS contemporâneas.

A identidade visual foi pensada para transmitir a sensação de coleção, evolução do álbum, troca entre usuários e descoberta de novas figurinhas. Para isso, foram utilizados cards ricos em informações, indicadores de raridade, badges, estatísticas visuais, filtros avançados, dashboards intuitivos e elementos que reforçam o aspecto de colecionismo.

Também foi priorizada a criação de componentes reutilizáveis e consistentes, incluindo sidebar, topbar, cards, tabelas avançadas, modais, drawers, dropdowns, filtros, skeleton loaders, empty states, badges, gráficos de progresso, indicadores de conclusão do álbum, notificações e feedbacks visuais.

A proposta visual segue princípios de design system, acessibilidade, responsividade mobile-first, animações suaves, espaçamento consistente e organização clara das informações, buscando entregar uma experiência semelhante às encontradas em marketplaces digitais modernos e plataformas especializadas em colecionismo.

Por se tratar de uma primeira versão focada na validação da interface, alguns pontos de refinamento visual ainda ficaram pendentes. Componentes como modais, formulários, estados vazios, feedbacks de interação, microanimações e alguns fluxos específicos poderiam receber um tratamento visual mais elaborado. Também seria possível evoluir aspectos relacionados à consistência visual, responsividade em cenários mais complexos, transições entre telas e polimento geral da experiência para atingir um nível ainda mais próximo de um produto pronto para produção.

Mesmo optando por desenvolver apenas o frontend visual nesta etapa, procurei estruturar a aplicação pensando em uma evolução futura para um ambiente de produção.

A organização do projeto foi baseada em separação de responsabilidades, componentização e escalabilidade. Busquei evitar acoplamento excessivo entre telas e componentes, permitindo que futuras integrações com APIs e regras de negócio possam ser realizadas com o menor impacto possível na interface.

Durante o desenvolvimento, segui conceitos amplamente utilizados em engenharia de software, como SOLID, Separation of Concerns e Clean Architecture. Embora a aplicação ainda não possua backend implementado, a estrutura foi pensada para que cada responsabilidade fique isolada em sua própria camada, facilitando manutenção, testes e evolução do produto.

Os componentes foram desenvolvidos buscando alta reutilização, evitando duplicação de código e permitindo consistência visual em toda a aplicação. Elementos como cards, tabelas, badges, modais, filtros e indicadores visuais podem ser reutilizados em diferentes contextos do sistema.

Como eu estruturaria o backend em produção

Em um cenário real, eu utilizaria uma arquitetura baseada em microserviços, dividindo os domínios de negócio de acordo com suas responsabilidades.

Os principais serviços seriam:

Serviço de Usuários
Serviço de Catálogo de Figurinhas
Serviço de Coleção
Serviço de Marketplace
Serviço de Compras
Serviço de Trocas
Serviço de Pagamentos
Serviço de Notificações

Cada serviço seria responsável pelos próprios dados e regras de negócio, reduzindo acoplamento e permitindo escalabilidade independente.

A comunicação ocorreria através de APIs REST para operações síncronas e eventos assíncronos para integrações entre domínios.

Banco de Dados

Em produção, cada microserviço possuiria seu próprio banco de dados, evitando compartilhamento direto de tabelas entre serviços.

O MySQL atenderia a maior parte dos cenários transacionais. Dependendo da necessidade, eu avaliaria a utilização de tecnologias complementares, como Redis para cache e controle de concorrência, e OpenSearch para consultas e filtros avançados.

Para garantir consistência entre serviços, utilizaria arquitetura orientada a eventos e padrões como Saga para coordenação de transações distribuídas.

Controle de Concorrência

Um dos pontos mais críticos deste sistema é impedir que uma mesma figurinha seja vendida ou trocada simultaneamente.

Para resolver esse problema, eu implementaria mecanismos de reserva de estoque, bloqueio transacional e controle de concorrência otimista ou pessimista, dependendo do fluxo.

Ao criar um anúncio ou proposta de troca, a quantidade disponível seria reservada imediatamente, impedindo múltiplas operações sobre o mesmo recurso.

Também utilizaria operações transacionais e validações adicionais para evitar inconsistências causadas por acessos simultâneos.

Comunicação Entre Serviços

Eu utilizaria uma abordagem híbrida:

Comunicação síncrona
Consulta de usuários
Consulta de catálogo
Validações imediatas
Comunicação assíncrona
Criação de compras
Pagamentos
Notificações
Atualização de coleções
Processamento de trocas

Eventos como:

UserCreated
StickerCreated
StickerAddedToCollection
ListingCreated
PurchaseCreated
PurchasePaid
TradeProposalCreated
TradeAccepted
TradeCanceled

seriam publicados através de filas para desacoplamento dos serviços.

Para evitar processamento duplicado de eventos, utilizaria estratégias de idempotência, armazenando identificadores únicos e controlando reprocessamentos.

AWS

Em um ambiente real, minha escolha seria:

Backend
ECS Fargate para hospedagem das APIs
API Gateway para exposição dos serviços
Application Load Balancer para distribuição de tráfego
Banco de Dados
Amazon RDS MySQL
Réplicas de leitura para consultas
Backups automáticos e Multi-AZ para alta disponibilidade


Frontend
S3 para hospedagem estática
CloudFront para distribuição global e cache
Mensageria
Amazon SQS
Amazon EventBridge

Arquivos
Amazon S3

Observabilidade
CloudWatch
X-Ray
Alarmes e dashboards operacionais

Segurança
Cognito para autenticação
Secrets Manager para armazenamento de credenciais
IAM para controle de permissões
O que eu faria diferente com mais tempo

Caso tivesse mais tempo disponível, eu implementaria:

Backend completo utilizando Node.js e TypeScript
Clean Architecture completa
Casos de uso isolados
Repositories com inversão de dependência
Testes unitários e de integração
Controle de autenticação e autorização
Integração entre frontend e backend
Paginação e filtros avançados
Upload de imagens com compressão
Melhorias de acessibilidade
Refinamento visual completo de modais, formulários e fluxos secundários
Sistema de notificações em tempo real

O que eu priorizei nas 3 horas
Durante o tempo disponível, priorizei a construção de uma base sólida de interface, focando na experiência do usuário, arquitetura visual, organização dos componentes e clareza dos fluxos principais.

Optei por concentrar esforços na validação do produto e na construção das telas mais relevantes do sistema, deixando a implementação das regras de negócio, persistência de dados e integrações para uma etapa posterior.

Essa decisão permitiu entregar uma visão clara do produto, demonstrar capacidade de organização, preocupação com escalabilidade futura e entendimento arquitetural, sem comprometer a qualidade da experiência visual apresentada.

Caso houvesse mais tempo disponível, o próximo passo seria a implementação da camada de domínio, casos de uso, integrações com API e persistência dos dados seguindo os princípios de SOLID, Clean Architecture e boas práticas de desenvolvimento orientado a domínio.