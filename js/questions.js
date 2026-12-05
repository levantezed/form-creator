export const sections = [
  {
    "id": "s1",
    "order": 1,
    "title": "Identificação da empresa",
    "description": "Responda o que souber. Campos opcionais podem ficar em branco.",
    "questions": [
      {
        "id": "company",
        "label": "Qual é o nome comercial da empresa?",
        "type": "text",
        "order": 1,
        "required": true
      },
      {
        "id": "siteName",
        "label": "Qual nome deve aparecer no site?",
        "type": "text",
        "order": 2,
        "required": false
      },
      {
        "id": "owner",
        "label": "Quem está preenchendo o briefing?",
        "type": "text",
        "order": 3,
        "required": true
      },
      {
        "id": "slogan",
        "label": "Qual é o slogan?",
        "type": "text",
        "order": 4,
        "required": false
      },
      {
        "id": "history",
        "label": "Conte a história, descrição e tempo de atuação da empresa.",
        "type": "textarea",
        "order": 5,
        "required": false
      },
      {
        "id": "strengths",
        "label": "Quais são as especialidades, diferenciais, certificações, qualificações e garantias?",
        "type": "textarea",
        "order": 6,
        "required": false
      },
      {
        "id": "region",
        "label": "Em qual cidade atua e quais regiões atende?",
        "type": "text",
        "order": 7,
        "required": false
      },
      {
        "id": "presence",
        "label": "Como atende seus clientes?",
        "type": "multi",
        "order": 8,
        "required": false,
        "options": [
          "Loja física",
          "Showroom",
          "Oficina",
          "Atendimento remoto",
          "Visitas",
          "Outro"
        ],
        "other": true
      }
    ]
  },
  {
    "id": "s2",
    "order": 2,
    "title": "Público-alvo e posicionamento",
    "description": "Responda o que souber. Campos opcionais podem ficar em branco.",
    "questions": [
      {
        "id": "profile",
        "label": "Qual é o perfil dos clientes e suas principais necessidades?",
        "type": "textarea",
        "order": 1,
        "required": false
      },
      {
        "id": "market",
        "label": "Qual público atende?",
        "type": "multi",
        "order": 2,
        "required": false,
        "options": [
          "Residencial",
          "Comercial",
          "Outro"
        ],
        "other": true
      },
      {
        "id": "range",
        "label": "Qual faixa de mercado?",
        "type": "radio",
        "order": 3,
        "required": false,
        "options": [
          "Econômico",
          "Intermediário",
          "Alto padrão",
          "Diversificado",
          "Não sei"
        ]
      },
      {
        "id": "position",
        "label": "Que imagem deseja transmitir?",
        "type": "multi",
        "order": 4,
        "required": false,
        "options": [
          "Sofisticação",
          "Modernidade",
          "Exclusividade",
          "Tradição",
          "Confiança",
          "Qualidade artesanal",
          "Criatividade",
          "Preço acessível",
          "Profissionalismo",
          "Sustentabilidade",
          "Atendimento personalizado",
          "Outro"
        ],
        "other": true
      },
      {
        "id": "impression",
        "label": "Por que os clientes escolhem a empresa? O que destacar e qual primeira impressão deseja causar?",
        "type": "textarea",
        "order": 5,
        "required": false
      }
    ]
  },
  {
    "id": "s3",
    "order": 3,
    "title": "Identidade visual da empresa",
    "description": "Responda o que souber. Campos opcionais podem ficar em branco.",
    "questions": [
      {
        "id": "brand",
        "label": "Quais materiais de marca já possui?",
        "type": "multi",
        "order": 1,
        "required": false,
        "options": [
          "Logotipo",
          "Arquivos originais",
          "Identidade visual",
          "Manual de identidade",
          "Não possuo"
        ]
      },
      {
        "id": "brandAction",
        "label": "O que deseja fazer com a identidade visual?",
        "type": "radio",
        "order": 2,
        "required": false,
        "options": [
          "Preservar",
          "Modernizar",
          "Criar nova",
          "Delegar ao desenvolvedor"
        ]
      },
      {
        "id": "colors",
        "label": "Quais cores utiliza, deseja ou quer evitar?",
        "type": "textarea",
        "order": 3,
        "required": false
      },
      {
        "id": "color",
        "label": "Se desejar, escolha uma cor principal.",
        "type": "color",
        "order": 4,
        "required": false
      },
      {
        "id": "fonts",
        "label": "Quais fontes, estilos, símbolos ou elementos gráficos prefere?",
        "type": "textarea",
        "order": 5,
        "required": false
      },
      {
        "id": "brandStyle",
        "label": "Como deseja representar a empresa?",
        "type": "multi",
        "order": 6,
        "required": false,
        "options": [
          "Moderna e tecnológica",
          "Elegante e sofisticada",
          "Rústica e artesanal",
          "Minimalista e organizada",
          "Tradicional e acolhedora",
          "Industrial e contemporânea",
          "Exclusiva e de alto padrão",
          "Simples e acessível",
          "Outro"
        ],
        "other": true
      },
      {
        "id": "brandLinks",
        "label": "Links de logotipos, manuais e materiais da marca.",
        "type": "textarea",
        "order": 7,
        "required": false
      }
    ]
  },
  {
    "id": "s4",
    "order": 4,
    "title": "Aparência e design do site",
    "description": "Responda o que souber. Campos opcionais podem ficar em branco.",
    "questions": [
      {
        "id": "light",
        "label": "Qual aparência prefere?",
        "type": "radio",
        "order": 1,
        "required": false,
        "options": [
          "Clara",
          "Escura",
          "Combinada",
          "Delegar ao desenvolvedor"
        ]
      },
      {
        "id": "palette",
        "label": "Quais estilos de cores prefere?",
        "type": "multi",
        "order": 2,
        "required": false,
        "options": [
          "Neutras",
          "Naturais",
          "Vibrantes",
          "Sofisticadas",
          "Tons e texturas de madeira",
          "Outro"
        ],
        "other": true
      },
      {
        "id": "visual",
        "label": "Quais características visuais deseja?",
        "type": "multi",
        "order": 3,
        "required": false,
        "options": [
          "Simples",
          "Elaborada",
          "Fotografias em destaque",
          "Imagens grandes",
          "Animações suaves",
          "Institucional",
          "Comercial",
          "Outro"
        ],
        "other": true
      },
      {
        "id": "references",
        "label": "Indique sites de referência e o que gosta neles.",
        "type": "textarea",
        "order": 4,
        "required": false
      },
      {
        "id": "avoid",
        "label": "Quais elementos ou estilos deseja incluir ou evitar?",
        "type": "textarea",
        "order": 5,
        "required": false
      },
      {
        "id": "freedom",
        "label": "Qual liberdade criativa concede?",
        "type": "radio",
        "order": 6,
        "required": false,
        "options": [
          "Seguir minhas referências",
          "Equilibrar referências e criação",
          "Delegar ao desenvolvedor"
        ]
      }
    ]
  },
  {
    "id": "s5",
    "order": 5,
    "title": "Objetivos do site",
    "description": "Responda o que souber. Campos opcionais podem ficar em branco.",
    "questions": [
      {
        "id": "goals",
        "label": "Quais resultados espera do site?",
        "type": "multi",
        "order": 1,
        "required": false,
        "options": [
          "Atrair novos clientes",
          "Receber orçamentos",
          "Apresentar projetos",
          "Divulgar produtos e serviços",
          "Fortalecer credibilidade",
          "Melhorar presença digital",
          "Facilitar atendimento",
          "Destacar diferenciais",
          "Vender online",
          "Catálogo digital",
          "Divulgar promoções",
          "Outro"
        ],
        "other": true
      },
      {
        "id": "priority",
        "label": "Qual é o objetivo prioritário e a principal ação esperada do visitante?",
        "type": "textarea",
        "order": 2,
        "required": false
      }
    ]
  },
  {
    "id": "s6",
    "order": 6,
    "title": "Produtos e serviços",
    "description": "Responda o que souber. Campos opcionais podem ficar em branco.",
    "questions": [
      {
        "id": "services",
        "label": "Quais produtos e serviços oferece?",
        "type": "multi",
        "order": 1,
        "required": false,
        "options": [
          "Móveis planejados",
          "Cozinhas planejadas",
          "Dormitórios",
          "Closets",
          "Salas",
          "Banheiros",
          "Escritórios",
          "Móveis comerciais",
          "Painéis e revestimentos",
          "Móveis personalizados",
          "Restauração",
          "Instalação e montagem",
          "Projetos sob medida",
          "Outro"
        ],
        "other": true
      },
      {
        "id": "servicePriority",
        "label": "Quais serviços devem receber destaque?",
        "type": "textarea",
        "order": 2,
        "required": false
      },
      {
        "id": "materials",
        "label": "Quais materiais, acabamentos e opções de personalização oferece? Há projetos exclusivos ou pronta entrega?",
        "type": "textarea",
        "order": 3,
        "required": false
      },
      {
        "id": "specs",
        "label": "Quais medidas, especificações, garantias, condições de entrega e instalação devem aparecer?",
        "type": "textarea",
        "order": 4,
        "required": false
      },
      {
        "id": "prices",
        "label": "Como apresentar preços?",
        "type": "radio",
        "order": 5,
        "required": false,
        "options": [
          "Exibir preços",
          "Somente orçamento",
          "Ambos",
          "Não sei"
        ]
      }
    ]
  },
  {
    "id": "s7",
    "order": 7,
    "title": "Portfólio e apresentação dos projetos",
    "description": "Responda o que souber. Campos opcionais podem ficar em branco.",
    "questions": [
      {
        "id": "media",
        "label": "Quais materiais de projetos possui?",
        "type": "multi",
        "order": 1,
        "required": false,
        "options": [
          "Fotografias",
          "Vídeos",
          "Antes e depois",
          "Não possuo"
        ]
      },
      {
        "id": "mediaQuality",
        "label": "Como avalia a qualidade dos materiais?",
        "type": "radio",
        "order": 2,
        "required": false,
        "options": [
          "Alta",
          "Regular",
          "Precisa melhorar",
          "Não sei"
        ]
      },
      {
        "id": "portfolio",
        "label": "Como deseja apresentar projetos?",
        "type": "multi",
        "order": 3,
        "required": false,
        "options": [
          "Por ambiente",
          "Por categoria",
          "Descrições individuais",
          "Materiais e acabamentos",
          "Antes e depois",
          "Outro"
        ],
        "other": true
      },
      {
        "id": "featured",
        "label": "Quais projetos destacar? Pretende adicionar novos?",
        "type": "textarea",
        "order": 4,
        "required": false
      },
      {
        "id": "permission",
        "label": "Possui autorização para divulgar as imagens?",
        "type": "radio",
        "order": 5,
        "required": false,
        "options": [
          "Sim",
          "Não",
          "Parcialmente",
          "Não sei"
        ]
      },
      {
        "id": "mediaLinks",
        "label": "Links de fotos, vídeos e pastas compartilhadas.",
        "type": "textarea",
        "order": 6,
        "required": false
      }
    ]
  },
  {
    "id": "s8",
    "order": 8,
    "title": "Estrutura e conteúdo do site",
    "description": "Responda o que souber. Campos opcionais podem ficar em branco.",
    "questions": [
      {
        "id": "pages",
        "label": "Quais páginas ou seções deseja?",
        "type": "multi",
        "order": 1,
        "required": false,
        "options": [
          "Página inicial",
          "Sobre",
          "Produtos e serviços",
          "Portfólio",
          "Galeria",
          "Catálogo",
          "Diferenciais",
          "Etapas dos projetos",
          "Materiais e acabamentos",
          "Depoimentos",
          "Perguntas frequentes",
          "Orçamento",
          "Contato",
          "Localização",
          "Redes sociais",
          "Outro"
        ],
        "other": true
      },
      {
        "id": "home",
        "label": "Quais informações devem aparecer primeiro na página inicial?",
        "type": "textarea",
        "order": 2,
        "required": false
      },
      {
        "id": "layout",
        "label": "Qual estrutura prefere?",
        "type": "radio",
        "order": 3,
        "required": false,
        "options": [
          "Página única",
          "Múltiplas páginas",
          "Delegar ao desenvolvedor"
        ]
      }
    ]
  },
  {
    "id": "s9",
    "order": 9,
    "title": "Funcionalidades do site",
    "description": "Responda o que souber. Campos opcionais podem ficar em branco.",
    "questions": [
      {
        "id": "features",
        "label": "Quais recursos deseja?",
        "type": "multi",
        "order": 1,
        "required": false,
        "options": [
          "WhatsApp",
          "Formulário de contato",
          "Formulário de orçamento",
          "Galeria interativa",
          "Filtros de projetos",
          "Catálogo digital",
          "Busca",
          "Redes sociais",
          "Mapa",
          "Compartilhamento",
          "Download de catálogos",
          "Agendamento de visitas",
          "Agendamento de atendimento",
          "Avaliações",
          "Compra online",
          "Outro"
        ],
        "other": true
      },
      {
        "id": "feature1",
        "order": 2,
        "label": "Como gostaria que o recurso WhatsApp funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "WhatsApp"
        }
      },
      {
        "id": "feature2",
        "order": 3,
        "label": "Como gostaria que o recurso Formulário de contato funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "Formulário de contato"
        }
      },
      {
        "id": "feature3",
        "order": 4,
        "label": "Como gostaria que o recurso Formulário de orçamento funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "Formulário de orçamento"
        }
      },
      {
        "id": "feature4",
        "order": 5,
        "label": "Como gostaria que o recurso Galeria interativa funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "Galeria interativa"
        }
      },
      {
        "id": "feature5",
        "order": 6,
        "label": "Como gostaria que o recurso Filtros de projetos funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "Filtros de projetos"
        }
      },
      {
        "id": "feature6",
        "order": 7,
        "label": "Como gostaria que o recurso Catálogo digital funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "Catálogo digital"
        }
      },
      {
        "id": "feature7",
        "order": 8,
        "label": "Como gostaria que o recurso Busca funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "Busca"
        }
      },
      {
        "id": "feature8",
        "order": 9,
        "label": "Como gostaria que o recurso Redes sociais funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "Redes sociais"
        }
      },
      {
        "id": "feature9",
        "order": 10,
        "label": "Como gostaria que o recurso Mapa funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "Mapa"
        }
      },
      {
        "id": "feature10",
        "order": 11,
        "label": "Como gostaria que o recurso Compartilhamento funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "Compartilhamento"
        }
      },
      {
        "id": "feature11",
        "order": 12,
        "label": "Como gostaria que o recurso Download de catálogos funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "Download de catálogos"
        }
      },
      {
        "id": "feature12",
        "order": 13,
        "label": "Como gostaria que o recurso Agendamento de visitas funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "Agendamento de visitas"
        }
      },
      {
        "id": "feature13",
        "order": 14,
        "label": "Como gostaria que o recurso Agendamento de atendimento funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "Agendamento de atendimento"
        }
      },
      {
        "id": "feature14",
        "order": 15,
        "label": "Como gostaria que o recurso Avaliações funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "Avaliações"
        }
      },
      {
        "id": "feature15",
        "order": 16,
        "label": "Como gostaria que o recurso Compra online funcionasse? Informe detalhes relevantes.",
        "type": "textarea",
        "when": {
          "id": "features",
          "value": "Compra online"
        }
      }
    ]
  },
  {
    "id": "s10",
    "order": 10,
    "title": "Solicitação de orçamento e atendimento",
    "description": "Responda o que souber. Campos opcionais podem ficar em branco.",
    "questions": [
      {
        "id": "current",
        "label": "Como recebe orçamentos hoje e qual canal prefere?",
        "type": "textarea",
        "order": 1,
        "required": false
      },
      {
        "id": "receive",
        "label": "Deseja receber solicitações diretamente pelo site?",
        "type": "radio",
        "order": 2,
        "required": false,
        "options": [
          "Sim",
          "Não",
          "Não sei"
        ]
      },
      {
        "id": "quoteFields",
        "label": "Quais informações deseja receber nos pedidos?",
        "type": "multi",
        "order": 3,
        "required": false,
        "options": [
          "Fotografias e referências",
          "Medidas aproximadas",
          "Tipo de móvel ou ambiente",
          "Localização",
          "Orçamento disponível",
          "Agendamento de visita técnica",
          "Outro"
        ],
        "other": true,
        "when": {
          "id": "receive",
          "value": "Sim"
        }
      },
      {
        "id": "mandatory",
        "label": "Quais informações do pedido devem ser obrigatórias?",
        "type": "textarea",
        "order": 4,
        "required": false,
        "when": {
          "id": "receive",
          "value": "Sim"
        }
      },
      {
        "id": "workflow",
        "label": "Descreva as etapas do atendimento até a entrega.",
        "type": "textarea",
        "order": 5,
        "required": false
      }
    ]
  },
  {
    "id": "s11",
    "order": 11,
    "title": "Conteúdo e materiais disponíveis",
    "description": "Responda o que souber. Campos opcionais podem ficar em branco.",
    "questions": [
      {
        "id": "content",
        "label": "Além dos materiais já indicados, o que possui?",
        "type": "multi",
        "order": 1,
        "required": false,
        "options": [
          "Fotos da empresa",
          "Fotos da equipe",
          "Textos institucionais",
          "Descrições dos serviços",
          "Catálogos",
          "Depoimentos",
          "Avaliações públicas",
          "Materiais publicitários",
          "Certificações",
          "Informações sobre garantias",
          "Não possuo"
        ]
      },
      {
        "id": "produce",
        "label": "O que precisa ser produzido ou organizado?",
        "type": "textarea",
        "order": 2,
        "required": false
      },
      {
        "id": "copy",
        "label": "Deseja delegar a produção dos textos?",
        "type": "radio",
        "order": 3,
        "required": false,
        "options": [
          "Sim",
          "Não",
          "Parcialmente"
        ]
      },
      {
        "id": "contentLinks",
        "label": "Links de outros materiais existentes.",
        "type": "textarea",
        "order": 4,
        "required": false
      }
    ]
  },
  {
    "id": "s12",
    "order": 12,
    "title": "Informações de contato",
    "description": "Responda o que souber. Campos opcionais podem ficar em branco.",
    "questions": [
      {
        "id": "whatsapp",
        "label": "WhatsApp comercial.",
        "type": "tel",
        "order": 1,
        "required": false
      },
      {
        "id": "phone",
        "label": "Telefone comercial.",
        "type": "tel",
        "order": 2,
        "required": false
      },
      {
        "id": "email",
        "label": "E-mail comercial.",
        "type": "email",
        "order": 3,
        "required": false
      },
      {
        "id": "address",
        "label": "Endereço comercial.",
        "type": "text",
        "order": 4,
        "required": false
      },
      {
        "id": "hours",
        "label": "Horário de funcionamento.",
        "type": "text",
        "order": 5,
        "required": false
      },
      {
        "id": "social",
        "label": "Links ou perfis de Instagram, Facebook, TikTok e outras redes.",
        "type": "textarea",
        "order": 6,
        "required": false
      },
      {
        "id": "maps",
        "label": "Link do Google Maps ou perfil comercial.",
        "type": "url",
        "order": 7,
        "required": false
      },
      {
        "id": "public",
        "label": "Quais contatos podem ser divulgados publicamente?",
        "type": "multi",
        "order": 8,
        "required": false,
        "options": [
          "WhatsApp",
          "Telefone",
          "E-mail",
          "Endereço",
          "Horários",
          "Redes sociais",
          "Mapa",
          "Outro"
        ],
        "other": true
      }
    ]
  },
  {
    "id": "s13",
    "order": 13,
    "title": "Gerenciamento e manutenção",
    "description": "Responda o que souber. Campos opcionais podem ficar em branco.",
    "questions": [
      {
        "id": "updates",
        "label": "Com que frequência adicionará projetos? Precisa atualizar serviços, produtos, preços ou promoções?",
        "type": "textarea",
        "order": 1,
        "required": false
      },
      {
        "id": "manage",
        "label": "Como prefere realizar alterações?",
        "type": "radio",
        "order": 2,
        "required": false,
        "options": [
          "Por conta própria",
          "Solicitar ao desenvolvedor",
          "Ambos",
          "Não sei"
        ]
      },
      {
        "id": "domain",
        "label": "Já possui domínio, site ou hospedagem? Informe os detalhes, sem senhas.",
        "type": "textarea",
        "order": 3,
        "required": false
      },
      {
        "id": "launch",
        "label": "Qual data desejada para lançamento?",
        "type": "date",
        "order": 4,
        "required": false
      }
    ]
  },
  {
    "id": "s14",
    "order": 14,
    "title": "Preferências, expectativas e sugestões",
    "description": "Responda o que souber. Campos opcionais podem ficar em branco.",
    "questions": [
      {
        "id": "specific",
        "label": "Quais funcionalidades específicas e informações indispensáveis ainda não mencionou?",
        "type": "textarea",
        "order": 1,
        "required": false
      },
      {
        "id": "unwanted",
        "label": "O que não deseja no site?",
        "type": "textarea",
        "order": 2,
        "required": false
      },
      {
        "id": "problems",
        "label": "Quais dificuldades no atendimento o site deve resolver?",
        "type": "textarea",
        "order": 3,
        "required": false
      },
      {
        "id": "ideal",
        "label": "Como imagina o site ideal?",
        "type": "textarea",
        "order": 4,
        "required": false
      },
      {
        "id": "suggestions",
        "label": "Ideias, sugestões e observações adicionais.",
        "type": "textarea",
        "order": 5,
        "required": false
      }
    ]
  }
];
