
-- Cria a tabela de pesquisa de satisfação
CREATE TABLE public."pesquisa_satisfação" (
  pesquisa_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  treinamento_id TEXT,
  "Recepção?" TEXT,
  "Coffee Breack e alimentação?" TEXT,
  "Salas, seu espaço, layout, isolamento acústico etc.?" TEXT,
  "Hall de atendimento?" TEXT,
  "Banheiros, quanto a limpeza, acessibilidade, etc.?" TEXT,
  "Climatização, a eficiência de seu funcionamento?" TEXT,
  "Equipamentos de projeção e sonorização?" TEXT,
  "Habilidade para criar interesse sobre o assunto?" TEXT,
  "Clareza e objetividade na exposição do tema?" TEXT,
  "Domínio dos conteúdos abordados?" TEXT,
  "Capacidade de utilização do tempo" TEXT,
  "Transmissão de confiança e credibilidade?" TEXT,
  "Os temas foram desenvolvidos em grau de profundidade condizente" TEXT,
  "O conteúdo Trabalhado tem relação com as minhas atividades d" TEXT,
  "A carga horária ideal para o conteúdo abordado" TEXT,
  "Avaliação geral do conteúdo?" TEXT,
  "No campo abaixo, gostaríamos de te ouvir, pode ser um elogio, " TEXT,
  "Carimbo de data/hora" DATE DEFAULT CURRENT_DATE
);

-- (Opcional) habilita Row Level Security se necessário
-- ALTER TABLE public."pesquisa_satisfação" ENABLE ROW LEVEL SECURITY;
