/* CláusulaGovTech — base curada; revisão 02/12/2026. */
window.QUESTIONS = [
  {
    "id": "sisp_scope",
    "module": "escopo",
    "title": "O órgão ou entidade integra o SISP do Poder Executivo federal?",
    "description": "Confirme o vínculo institucional. Estados, municípios e órgãos de outros Poderes não integram automaticamente o SISP. Empresas estatais podem participar por termo próprio, mas a contratação sob a Lei nº 13.303/2016 permanece fora deste protótipo.",
    "type": "single",
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Não sei / ainda não definido"
      }
    ]
  },
  {
    "id": "process_context",
    "title": "Qual é o contexto jurídico e temporal da contratação?",
    "description": "A triagem automática cobre o planejamento de nova contratação de TIC sob a Lei nº 14.133/2021, com as normas consultadas em 02/12/2026. Contratos legados e outros regimes exigem análise específica.",
    "module": "escopo",
    "type": "single",
    "options": [
      {
        "value": "current",
        "label": "Nova contratação de TIC sob a Lei nº 14.133/2021"
      },
      {
        "value": "legacy",
        "label": "Contrato existente, renovação ou processo anterior"
      },
      {
        "value": "other",
        "label": "Outro regime, inclusive Lei nº 13.303/2016"
      },
      {
        "value": "unknown",
        "label": "Ainda não sei"
      }
    ],
    "showIf": {
      "questionId": "sisp_scope",
      "equals": "yes"
    }
  },
  {
    "id": "in94_mode",
    "title": "Qual é a forma de aplicação da IN SGD/ME nº 94/2022?",
    "description": "O art. 1º, § 1º torna facultativa a aplicação integral em dispensas por valor abaixo do limite atualizado do art. 75, II, ressalvados os arts. 6º e 24. O protótipo não calcula o limite monetário.",
    "module": "escopo",
    "type": "single",
    "options": [
      {
        "value": "full",
        "label": "Aplicação integral obrigatória ou expressamente adotada"
      },
      {
        "value": "simplified",
        "label": "Dispensa por valor sem adoção integral da IN nº 94"
      },
      {
        "value": "unknown",
        "label": "Enquadramento ainda não confirmado"
      }
    ],
    "showIf": {
      "allOf": [
        {
          "questionId": "sisp_scope",
          "equals": "yes"
        },
        {
          "questionId": "process_context",
          "equals": "current"
        }
      ]
    }
  },
  {
    "id": "standard_models",
    "title": "Serão usados os modelos padronizados da SGD aplicáveis ao objeto?",
    "description": "Modelos alternativos dependem de justificativa e aprovação prévia da SGD (Portaria 750, art. 2º, parágrafo único; 1.070, art. 3º, parágrafo único; 5.950, art. 3º, § 2º). Para aplicação não integral da IN nº 94, os modelos específicos ficam sujeitos a revisão manual.",
    "module": "escopo",
    "type": "single",
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Não sei / ainda não definido"
      }
    ],
    "showIf": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "questionId": "in94_mode",
          "equals": "full"
        }
      ]
    }
  },
  {
    "id": "software",
    "module": "objeto",
    "title": "A solução envolve software?",
    "description": "Considere licenciamento, subscrição, Software como Serviço (SaaS), desenvolvimento ou customização de software.",
    "type": "single",
    "showIf": {
      "allOf": [
        {
          "questionId": "sisp_scope",
          "equals": "yes"
        },
        {
          "questionId": "process_context",
          "equals": "current"
        }
      ]
    },
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Não sei / ainda não definido"
      }
    ]
  },
  {
    "id": "software_model",
    "module": "software",
    "title": "Quais formas de contratação de software estão presentes?",
    "description": "Marque todas as modalidades do objeto. Subscrição sem nuvem e SaaS são separados; desenvolvimento pode coexistir com licenciamento. “Não definido” é exclusivo.",
    "type": "multiple",
    "showIf": {
      "questionId": "software",
      "equals": "yes"
    },
    "options": [
      {
        "value": "permanent_license",
        "label": "Licenciamento permanente"
      },
      {
        "value": "temporary_license",
        "label": "Cessão temporária de uso"
      },
      {
        "value": "subscription",
        "label": "Subscrição sem fornecimento de SaaS"
      },
      {
        "value": "subscription_saas",
        "label": "Software como Serviço (SaaS)"
      },
      {
        "value": "software_support",
        "label": "Suporte técnico de software"
      },
      {
        "value": "specialized_consulting",
        "label": "Consultoria especializada em software (configuração, instalação, otimização ou customização)"
      },
      {
        "value": "custom_development",
        "label": "Desenvolvimento sob demanda"
      },
      {
        "value": "other",
        "label": "Outra modalidade — requer enquadramento manual"
      },
      {
        "value": "unknown",
        "label": "Ainda não definido"
      }
    ]
  },
  {
    "id": "software_creation",
    "module": "propriedade intelectual",
    "title": "A contratação prevê criação ou alteração de software, código-fonte, documentação, modelos de dados ou bases de dados?",
    "description": "A pergunta identifica situações em que a relação contratual pode produzir ou modificar artefatos sujeitos a regras de propriedade intelectual.",
    "type": "single",
    "showIf": {
      "questionId": "software",
      "equals": "yes"
    },
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Ainda não foi definido"
      }
    ]
  },
  {
    "id": "software_dev_services",
    "module": "desenvolvimento de software",
    "title": "O objeto inclui serviços de desenvolvimento, manutenção ou sustentação de software?",
    "description": "A resposta permite identificar a incidência do modelo específico estabelecido pela Portaria SGD/MGI nº 750/2023.",
    "type": "single",
    "showIf": {
      "questionId": "software",
      "equals": "yes"
    },
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Ainda não foi definido"
      }
    ]
  },
  {
    "id": "ai_assisted_development",
    "module": "inteligência artificial",
    "title": "A contratada poderá utilizar ferramentas de inteligência artificial no desenvolvimento, manutenção ou sustentação de software?",
    "description": "Considere ferramentas de IA utilizadas para geração, revisão, teste, documentação ou apoio à produção de código e demais artefatos de software.",
    "type": "single",
    "showIf": {
      "questionId": "software_dev_services",
      "equals": "yes"
    },
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Ainda não foi definido"
      }
    ]
  },
  {
    "id": "cloud",
    "module": "nuvem",
    "title": "Há fornecimento de infraestrutura ou plataforma como serviço (IaaS/PaaS)?",
    "description": "Considere recursos de nuvem contratados. O SaaS já é identificado na pergunta de software. Hospedagem incidental do fornecedor, sem serviço de nuvem contratado, não basta para responder “Sim”.",
    "type": "single",
    "showIf": {
      "allOf": [
        {
          "questionId": "sisp_scope",
          "equals": "yes"
        },
        {
          "questionId": "process_context",
          "equals": "current"
        }
      ]
    },
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Não sei"
      }
    ]
  },
  {
    "id": "cloud_related",
    "title": "Há suporte, operação, migração, integração ou consultoria especializada em software/nuvem?",
    "description": "Considere serviços do art. 6º, VI a X, da Portaria nº 5.950/2023. Esta resposta não pressupõe fornecimento de IaaS, PaaS ou SaaS.",
    "module": "software e nuvem",
    "type": "single",
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Não sei / ainda não definido"
      }
    ],
    "showIf": {
      "allOf": [
        {
          "questionId": "sisp_scope",
          "equals": "yes"
        },
        {
          "questionId": "process_context",
          "equals": "current"
        }
      ]
    }
  },
  {
    "id": "personal_data",
    "module": "dados",
    "title": "A execução da solução envolve tratamento de dados pessoais?",
    "description": "Considere operações como coleta, acesso, armazenamento, consulta, compartilhamento, alteração ou eliminação de dados relacionados a pessoas naturais.",
    "type": "single",
    "showIf": {
      "allOf": [
        {
          "questionId": "sisp_scope",
          "equals": "yes"
        },
        {
          "questionId": "process_context",
          "equals": "current"
        }
      ]
    },
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Não sei"
      }
    ]
  },
  {
    "id": "lgpd_scope",
    "title": "O tratamento está no âmbito da LGPD, após examinar os arts. 3º e 4º?",
    "description": "A LGPD possui condições territoriais e exclusões, como tratamentos exclusivamente destinados à segurança pública. Se houver dúvida, registre “Não sei”; as obrigações específicas ficam pendentes.",
    "module": "dados",
    "type": "single",
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Não sei / ainda não definido"
      }
    ],
    "showIf": {
      "questionId": "personal_data",
      "equals": "yes"
    }
  },
  {
    "id": "contractor_data_role",
    "module": "dados",
    "title": "A contratada realizará tratamento de dados pessoais em nome do órgão contratante e segundo suas instruções?",
    "description": "A resposta ajuda a identificar situações em que a contratada poderá atuar como operadora de dados pessoais.",
    "type": "single",
    "showIf": {
      "allOf": [
        {
          "questionId": "personal_data",
          "equals": "yes"
        },
        {
          "questionId": "lgpd_scope",
          "equals": "yes"
        }
      ]
    },
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Ainda não foi definido"
      }
    ]
  },
  {
    "id": "subprocessor",
    "module": "dados",
    "title": "A contratada poderá recorrer a terceiro para auxiliá-la no tratamento de dados pessoais?",
    "description": "A pergunta identifica situações em que poderá existir suboperador na cadeia de tratamento de dados pessoais.",
    "type": "single",
    "showIf": {
      "questionId": "contractor_data_role",
      "equals": "yes"
    },
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Ainda não foi definido"
      }
    ]
  },
  {
    "id": "automated_decision",
    "title": "Há decisão baseada unicamente em tratamento automatizado de dados pessoais que afete interesses do titular?",
    "description": "Esta condição ativa o art. 20 da LGPD mesmo sem IA. Uma recomendação examinada de forma substantiva por pessoa competente não é, por essa razão apenas, decisão unicamente automatizada.",
    "module": "dados",
    "type": "single",
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Não sei / ainda não definido"
      }
    ],
    "showIf": {
      "allOf": [
        {
          "questionId": "personal_data",
          "equals": "yes"
        },
        {
          "questionId": "lgpd_scope",
          "equals": "yes"
        }
      ]
    }
  },
  {
    "id": "ripd_order",
    "title": "Existe determinação da ANPD para elaboração de RIPD neste tratamento?",
    "description": "O art. 38 permite à ANPD determinar o relatório de impacto. A simples presença de IA ou de dados pessoais não equivale a essa determinação.",
    "module": "dados",
    "type": "single",
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Não sei / ainda não definido"
      }
    ],
    "showIf": {
      "allOf": [
        {
          "questionId": "personal_data",
          "equals": "yes"
        },
        {
          "questionId": "lgpd_scope",
          "equals": "yes"
        }
      ]
    }
  },
  {
    "id": "third_parties",
    "module": "subcontratacao",
    "title": "Haverá subcontratação de parte da execução do objeto?",
    "description": "Não confunda a mera presença de um fabricante, revendedor ou terceiro com subcontratação. Considere a atribuição de parte da execução a outro contratado.",
    "type": "single",
    "showIf": {
      "allOf": [
        {
          "questionId": "sisp_scope",
          "equals": "yes"
        },
        {
          "questionId": "process_context",
          "equals": "current"
        }
      ]
    },
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Ainda não foi definido"
      }
    ]
  },
  {
    "id": "infra_user_services",
    "module": "infraestrutura",
    "title": "O objeto inclui serviços de operação de infraestrutura de TIC ou atendimento a usuários?",
    "description": "A resposta permite identificar situações abrangidas pelo modelo específico de contratação desses serviços no âmbito do SISP.",
    "type": "single",
    "showIf": {
      "allOf": [
        {
          "questionId": "sisp_scope",
          "equals": "yes"
        },
        {
          "questionId": "process_context",
          "equals": "current"
        }
      ]
    },
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Ainda não foi definido"
      }
    ]
  },
  {
    "id": "ai_infra_use",
    "module": "inteligência artificial",
    "title": "A contratada poderá utilizar ferramentas de inteligência artificial na execução dos serviços de infraestrutura ou atendimento a usuários?",
    "description": "A pergunta identifica situações em que ferramentas de IA poderão ser utilizadas pela contratada durante a prestação desses serviços.",
    "type": "single",
    "showIf": {
      "questionId": "infra_user_services",
      "equals": "yes"
    },
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Ainda não foi definido"
      }
    ]
  },
  {
    "id": "ai_solution",
    "module": "ia",
    "title": "A solução contratada incorpora sistema ou funcionalidade de inteligência artificial?",
    "description": "Considere classificação, previsão, recomendação, geração de conteúdo ou ações automatizadas por modelos de IA. Regras fixas e cálculos simples, por si sós, não demonstram IA. O CláusulaGovTech é uma aplicação de regras fixas.",
    "showIf": {
      "allOf": [
        {
          "questionId": "sisp_scope",
          "equals": "yes"
        },
        {
          "questionId": "process_context",
          "equals": "current"
        }
      ]
    },
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Não sei"
      }
    ]
  },
  {
    "id": "ai_function",
    "title": "Quais funções a IA executará na solução?",
    "description": "Marque todas as funções conhecidas. O protótipo não atribui uma classificação legal automática de alto risco.",
    "module": "inteligência artificial",
    "type": "multiple",
    "options": [
      {
        "value": "classify",
        "label": "Classificar ou prever"
      },
      {
        "value": "recommend",
        "label": "Recomendar ou apoiar decisões"
      },
      {
        "value": "generate",
        "label": "Gerar conteúdo"
      },
      {
        "value": "act",
        "label": "Executar ações ou decisões com autonomia"
      },
      {
        "value": "unknown",
        "label": "Ainda não definido"
      }
    ],
    "showIf": {
      "questionId": "ai_solution",
      "equals": "yes"
    }
  },
  {
    "id": "ai_affected",
    "title": "Quem pode ser afetado pela saída da IA?",
    "description": "Identifique o público para orientar controles e revisão humana. Múltiplos públicos podem coexistir.",
    "module": "inteligência artificial",
    "type": "multiple",
    "options": [
      {
        "value": "citizens",
        "label": "Cidadãos e usuários de serviços públicos"
      },
      {
        "value": "staff",
        "label": "Servidores e trabalhadores"
      },
      {
        "value": "companies",
        "label": "Empresas e fornecedores"
      },
      {
        "value": "unknown",
        "label": "Ainda não definido"
      }
    ],
    "showIf": {
      "questionId": "ai_solution",
      "equals": "yes"
    }
  },
  {
    "id": "human_oversight",
    "title": "Há supervisão humana substantiva prevista?",
    "description": "Considere responsável com competência, tempo, informação e poder para interromper, revisar ou corrigir o resultado; mera confirmação automática não basta.",
    "module": "inteligência artificial",
    "type": "single",
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Não sei / ainda não definido"
      }
    ],
    "showIf": {
      "questionId": "ai_solution",
      "equals": "yes"
    }
  },
  {
    "id": "expense_expansion",
    "title": "A contratação cria, expande ou aperfeiçoa ação governamental com aumento de despesa?",
    "description": "Condição do art. 16 da LRF. Não se presume apenas por haver contrato novo, software ou IA.",
    "module": "direito financeiro",
    "type": "single",
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Não sei / ainda não definido"
      }
    ],
    "showIf": {
      "allOf": [
        {
          "questionId": "sisp_scope",
          "equals": "yes"
        },
        {
          "questionId": "process_context",
          "equals": "current"
        }
      ]
    }
  },
  {
    "id": "expense_irrelevant",
    "title": "A despesa foi formalmente enquadrada como irrelevante pela LDO aplicável?",
    "description": "O art. 16, § 3º, da LRF ressalva as despesas consideradas irrelevantes pela LDO. Não confunda com o limite de dispensa de licitação.",
    "module": "direito financeiro",
    "type": "single",
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Não sei / ainda não definido"
      }
    ],
    "showIf": {
      "questionId": "expense_expansion",
      "equals": "yes"
    }
  },
  {
    "id": "indexed_adjustment",
    "title": "Há serviços de TIC com previsão de reajuste por índice de correção monetária?",
    "description": "Considere conjuntamente a natureza de serviço de TIC e a previsão de reajuste por índice. Não confunda reajuste por índice com repactuação.",
    "module": "direito financeiro",
    "type": "single",
    "options": [
      {
        "value": "yes",
        "label": "Sim"
      },
      {
        "value": "no",
        "label": "Não"
      },
      {
        "value": "unknown",
        "label": "Não sei / ainda não definido"
      }
    ],
    "showIf": {
      "allOf": [
        {
          "questionId": "sisp_scope",
          "equals": "yes"
        },
        {
          "questionId": "process_context",
          "equals": "current"
        }
      ]
    }
  }
];
window.REQUIREMENTS = [
  {
    "id": "CGT-SEG-01",
    "module": "segurança e privacidade",
    "title": "Requisitos de segurança da informação e privacidade",
    "nature": "Obrigação normativa",
    "summary": "Examinar e especificar os requisitos e as obrigações de segurança da informação e privacidade pertinentes ao objeto e aos riscos da contratação.",
    "materialization": "Termo de Referência e, quando cabível, contrato.",
    "source": "IN SGD/ME nº 94/2022",
    "provision": "Anexo I, item 7.1 e item 7.2",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/processo-de-contratacao-de-solucoes-de-tic-regido-pela-lei-ndeg-14-133-de-2021",
    "activationText": "Este requisito foi apresentado porque a contratação foi identificada como compreendida no recorte institucional e material da IN SGD/ME nº 94/2022.",
    "explanation": "A IN SGD/ME nº 94/2022 determina que o Termo de Referência contenha, no que couber ao objeto contratado, requisitos e obrigações de Segurança da Informação e Privacidade. A definição deve considerar a legislação aplicável e os riscos associados à solução.",
    "humanReview": "A Equipe de Planejamento da Contratação deverá determinar quais requisitos de segurança e privacidade são pertinentes ao objeto e aos riscos concretos da solução.",
    "sourceIds": [
      "IN94"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "sisp_scope",
                  "equals": "yes"
                },
                {
                  "questionId": "process_context",
                  "equals": "current"
                }
              ]
            },
            {
              "questionId": "in94_mode",
              "equals": "full"
            }
          ]
        },
        {
          "questionId": "sisp_scope",
          "equals": "yes"
        }
      ]
    },
    "scope": "Contratações de TIC no SISP; art. 1º, § 1º: facultatividade parcial nas dispensas por valor.",
    "validity": "Vigente desde 01/02/2023; art. 45. Procedimentos dos regimes anteriores permanecem na IN nº 1/2019.",
    "conditionNote": "Dever de especificar/avaliar no que couber ao objeto; o conteúdo técnico não é universal.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-LOG-01",
    "module": "segurança e privacidade",
    "title": "Rastreabilidade, trilha de auditoria e registros de logs",
    "nature": "Obrigação normativa",
    "summary": "Examinar a necessidade de mecanismos de rastreabilidade, trilha de auditoria e registros de logs relacionados à segurança da informação e privacidade.",
    "materialization": "Termo de Referência e instrumentos de gestão e fiscalização, conforme a solução contratada.",
    "source": "IN SGD/ME nº 94/2022",
    "provision": "Anexo I, itens 7.2.4, 7.2.7 e 7.2.11",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/processo-de-contratacao-de-solucoes-de-tic-regido-pela-lei-ndeg-14-133-de-2021",
    "activationText": "Este requisito foi apresentado para exame porque a contratação está compreendida no âmbito da IN SGD/ME nº 94/2022, que inclui rastreabilidade, auditoria e registros de logs entre os aspectos de Segurança da Informação e Privacidade a considerar, no que couber.",
    "explanation": "A IN SGD/ME nº 94/2022 prevê a consideração de mecanismos que possibilitem rastreabilidade e trilha de auditoria de Segurança da Informação e Privacidade; auditoria relativa à conformidade dos requisitos especificados; e registros de logs.",
    "humanReview": "A necessidade, a extensão, o prazo de retenção e as características técnicas dos registros dependem da solução, dos riscos identificados e das normas aplicáveis ao caso.",
    "sourceIds": [
      "IN94"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "sisp_scope",
                  "equals": "yes"
                },
                {
                  "questionId": "process_context",
                  "equals": "current"
                }
              ]
            },
            {
              "questionId": "in94_mode",
              "equals": "full"
            }
          ]
        },
        {
          "questionId": "sisp_scope",
          "equals": "yes"
        }
      ]
    },
    "scope": "Contratações de TIC no SISP; art. 1º, § 1º: facultatividade parcial nas dispensas por valor.",
    "validity": "Vigente desde 01/02/2023; art. 45. Procedimentos dos regimes anteriores permanecem na IN nº 1/2019.",
    "conditionNote": "Dever de especificar/avaliar no que couber ao objeto; o conteúdo técnico não é universal.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-CON-01",
    "module": "continuidade",
    "title": "Disponibilidade e continuidade da solução de TIC",
    "nature": "Obrigação normativa",
    "summary": "Examinar os requisitos necessários para disponibilidade da solução e continuidade das atividades apoiadas pela contratação.",
    "materialization": "Termo de Referência e instrumentos de execução e gestão contratual, conforme o caso.",
    "source": "IN SGD/ME nº 94/2022",
    "provision": "Anexo I, itens 7.2.1 e 7.2.5",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/processo-de-contratacao-de-solucoes-de-tic-regido-pela-lei-ndeg-14-133-de-2021",
    "activationText": "Este requisito foi apresentado para exame porque a contratação está compreendida no âmbito da IN SGD/ME nº 94/2022, que inclui disponibilidade e continuidade entre os aspectos de Segurança da Informação e Privacidade a considerar, no que couber.",
    "explanation": "A IN SGD/ME nº 94/2022 prevê que a especificação dos requisitos de Segurança da Informação e Privacidade considere aspectos que propiciem a disponibilidade da solução contratada e assegurem a continuidade do negócio apoiado pela solução de TIC.",
    "humanReview": "Os níveis de disponibilidade, os mecanismos de continuidade e as responsabilidades correspondentes devem ser definidos de acordo com a criticidade, os riscos e as características da solução contratada.",
    "sourceIds": [
      "IN94"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "sisp_scope",
                  "equals": "yes"
                },
                {
                  "questionId": "process_context",
                  "equals": "current"
                }
              ]
            },
            {
              "questionId": "in94_mode",
              "equals": "full"
            }
          ]
        },
        {
          "questionId": "sisp_scope",
          "equals": "yes"
        }
      ]
    },
    "scope": "Contratações de TIC no SISP; art. 1º, § 1º: facultatividade parcial nas dispensas por valor.",
    "validity": "Vigente desde 01/02/2023; art. 45. Procedimentos dos regimes anteriores permanecem na IN nº 1/2019.",
    "conditionNote": "Dever de especificar/avaliar no que couber ao objeto; o conteúdo técnico não é universal.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-DAD-01",
    "module": "dados",
    "title": "Segurança no tratamento de dados pessoais",
    "nature": "Obrigação normativa",
    "summary": "Examinar as medidas técnicas e administrativas de segurança necessárias ao tratamento de dados pessoais realizado no contexto da contratação.",
    "materialization": "Termo de Referência e/ou instrumento contratual, conforme a modelagem da contratação.",
    "source": "Lei nº 13.709/2018 (LGPD)",
    "provision": "Art. 46",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
    "activationText": "Este requisito foi apresentado porque foi informado que a solução envolve tratamento de dados pessoais.",
    "explanation": "O art. 46 da LGPD exige que os agentes de tratamento adotem medidas técnicas e administrativas aptas a proteger os dados pessoais contra acessos não autorizados e situações acidentais ou ilícitas.",
    "humanReview": "A definição das medidas concretas e de sua forma de incorporação aos instrumentos da contratação depende de análise técnica e jurídica.",
    "sourceIds": [
      "LGPD"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "personal_data",
                  "equals": "yes"
                },
                {
                  "questionId": "lgpd_scope",
                  "equals": "yes"
                }
              ]
            },
            {
              "questionId": "personal_data",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "scope": "Tratamento abrangido pelos arts. 3º e 4º, inclusive pelo poder público (art. 23).",
    "validity": "Dispositivos operativos selecionados vigentes; art. 20 na redação da Lei nº 13.853/2019.",
    "conditionNote": "Incidência depende da confirmação de todas as condições da regra e da revisão do caso concreto.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-DAD-02",
    "module": "dados",
    "title": "Registro das operações de tratamento de dados pessoais",
    "nature": "Obrigação normativa",
    "summary": "Examinar como serão mantidos os registros das operações de tratamento de dados pessoais realizadas no contexto da contratação.",
    "materialization": "Termo de Referência, contrato e procedimentos de gestão ou fiscalização, conforme o caso.",
    "source": "Lei nº 13.709/2018 (LGPD)",
    "provision": "Art. 37",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
    "activationText": "Este requisito foi apresentado porque foi informado que a contratação envolve tratamento de dados pessoais.",
    "explanation": "O art. 37 da LGPD determina que controlador e operador mantenham registro das operações de tratamento de dados pessoais que realizarem.",
    "humanReview": "A forma, o conteúdo e as responsabilidades relativas aos registros devem ser definidos de acordo com as operações de tratamento e os agentes envolvidos.",
    "sourceIds": [
      "LGPD"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "personal_data",
                  "equals": "yes"
                },
                {
                  "questionId": "lgpd_scope",
                  "equals": "yes"
                }
              ]
            },
            {
              "questionId": "personal_data",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "scope": "Tratamento abrangido pelos arts. 3º e 4º, inclusive pelo poder público (art. 23).",
    "validity": "Dispositivos operativos selecionados vigentes; art. 20 na redação da Lei nº 13.853/2019.",
    "conditionNote": "Incidência depende da confirmação de todas as condições da regra e da revisão do caso concreto.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-DAD-03",
    "module": "dados",
    "title": "Instruções ao operador de dados pessoais",
    "nature": "Obrigação normativa",
    "summary": "Examinar a definição das instruções que deverão orientar o tratamento de dados pessoais realizado pela contratada em nome do órgão.",
    "materialization": "Termo de Referência e contrato.",
    "source": "Lei nº 13.709/2018 (LGPD)",
    "provision": "Arts. 5º, VI e VII, e 39",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
    "activationText": "Este requisito foi apresentado porque foi informado que a contratada realizará tratamento de dados pessoais em nome do órgão contratante e segundo suas instruções.",
    "explanation": "O operador segue as instruções do controlador, que deve verificar seu cumprimento. Os papéis decorrem das operações efetivas e não apenas do rótulo contratual.",
    "humanReview": "A qualificação da contratada como operadora depende das atividades efetivamente desempenhadas e da estrutura concreta do tratamento de dados.",
    "sourceIds": [
      "LGPD"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "personal_data",
                  "equals": "yes"
                },
                {
                  "questionId": "lgpd_scope",
                  "equals": "yes"
                }
              ]
            },
            {
              "questionId": "contractor_data_role",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "scope": "Tratamento abrangido pelos arts. 3º e 4º, inclusive pelo poder público (art. 23).",
    "validity": "Dispositivos operativos selecionados vigentes; art. 20 na redação da Lei nº 13.853/2019.",
    "conditionNote": "Incidência depende da confirmação de todas as condições da regra e da revisão do caso concreto.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-DAD-04",
    "module": "dados",
    "title": "Autorização para contratação de suboperador",
    "nature": "Orientação institucional",
    "summary": "Examinar a necessidade de autorização do órgão controlador para que a contratada recorra a terceiro no tratamento de dados pessoais.",
    "materialization": "Termo de Referência e/ou contrato, conforme a estrutura da contratação.",
    "source": "ANPD — Guia de agentes de tratamento, versão 2.0 (abril/2022)",
    "provision": "Versão 2.0, item 67, p. 20",
    "sourceUrl": "https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/Segunda_Versao_do_Guia_de_Agentes_de_Tratamento_retificada.pdf/@@display-file/file",
    "activationText": "Este requisito foi apresentado porque foi informado que a contratada poderá recorrer a terceiro para auxiliá-la no tratamento de dados pessoais.",
    "explanation": "A ANPD caracteriza o suboperador como o terceiro contratado pelo operador para auxiliá-lo no tratamento de dados pessoais em nome do controlador e recomenda que o operador obtenha autorização formal, genérica ou específica, do controlador para essa contratação.",
    "humanReview": "Deve-se verificar se o terceiro efetivamente participará do tratamento de dados pessoais, a extensão de sua atuação e a forma adequada de autorização e responsabilização no caso concreto.",
    "sourceIds": [
      "ANPD_GUIA"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "personal_data",
                  "equals": "yes"
                },
                {
                  "questionId": "lgpd_scope",
                  "equals": "yes"
                }
              ]
            },
            {
              "questionId": "contractor_data_role",
              "equals": "yes"
            },
            {
              "questionId": "subprocessor",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "scope": "Orientação não vinculante; suboperadores, itens 65 a 69, pp. 19–21.",
    "validity": "Documento orientativo de 2022; não é regulamento.",
    "conditionNote": "Recomendação da ANPD, distinta de obrigação normativa geral de autorização de suboperador.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-INC-01",
    "module": "dados",
    "title": "Tratamento de incidentes envolvendo dados pessoais",
    "nature": "Obrigação normativa",
    "summary": "Examinar a distribuição de responsabilidades e o fluxo aplicável a incidentes de segurança que envolvam dados pessoais.",
    "materialization": "Termo de Referência, contrato e procedimentos de gestão ou fiscalização, conforme o caso.",
    "source": "Lei nº 13.709/2018 (LGPD)",
    "provision": "LGPD, art. 48; Resolução nº 15/2024, Anexo, arts. 4º–6º, 9º e 10",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
    "activationText": "Este requisito foi apresentado porque foi informado que a contratação envolve tratamento de dados pessoais.",
    "explanation": "Planejar identificação, contenção, cooperação e registro. O controlador comunica à ANPD e aos titulares quando houver risco ou dano relevante; o prazo geral é de três dias úteis desde o conhecimento de que o incidente afetou dados pessoais, observadas as ressalvas normativas. O registro de incidentes, inclusive não comunicados, deve ser mantido por ao menos cinco anos. O prazo contratual do operador para avisar o controlador deve viabilizar esses deveres; não se confunde com o prazo legal do controlador.",
    "humanReview": "A incidência das obrigações e a distribuição concreta de responsabilidades dependem dos agentes de tratamento e da estrutura adotada para a contratação.",
    "sourceIds": [
      "LGPD",
      "ANPD15"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "personal_data",
                  "equals": "yes"
                },
                {
                  "questionId": "lgpd_scope",
                  "equals": "yes"
                }
              ]
            },
            {
              "questionId": "personal_data",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "scope": "Tratamento abrangido pelos arts. 3º e 4º, inclusive pelo poder público (art. 23).",
    "validity": "Dispositivos operativos selecionados vigentes; art. 20 na redação da Lei nº 13.853/2019.",
    "conditionNote": "A regra identifica a necessidade de preparar o fluxo; não afirma que já ocorreu incidente comunicável. Aplicar os critérios do art. 5º e os regimes especiais pertinentes.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-PI-01",
    "module": "propriedade intelectual",
    "title": "Direitos sobre artefatos e produtos produzidos na contratação",
    "nature": "Obrigação normativa",
    "summary": "Examinar a titularidade e a cessão dos direitos relativos aos artefatos e produtos cuja criação ou alteração seja objeto da relação contratual.",
    "materialization": "Instrumentos de planejamento e contratação aplicáveis, inclusive Termo de Referência e contrato, quando cabíveis.",
    "source": "Lei nº 14.133/2021; IN SGD/ME nº 94/2022",
    "provision": "Lei nº 14.133, art. 93, caput e §§ 1º–2º; IN nº 94, arts. 1º, § 1º, e 17, I, h, e II, h",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm",
    "activationText": "Este requisito foi apresentado porque foi informado que a contratação prevê criação ou alteração de software, código-fonte, documentação, modelos de dados ou bases de dados.",
    "explanation": "O art. 93 da Lei nº 14.133/2021 exige a cessão dos direitos patrimoniais nas contratações de projetos ou serviços técnicos especializados abrangidas pelo dispositivo, inclusive as que contemplem desenvolvimento de software. O § 2º prevê hipótese específica de dispensa da cessão em atividades de pesquisa e desenvolvimento científico, tecnológico ou de inovação. A dispensa de licitação por valor não afasta, por si só, o art. 93. Quando adotada ou exigida a aplicação integral da IN nº 94, seu art. 17 também disciplina a titularidade e a cessão dos direitos sobre os artefatos produzidos. A justificativa prevista na IN não afasta eventual obrigação legal.",
    "humanReview": "Verificar o enquadramento do objeto no art. 93, a natureza dos artefatos, os componentes preexistentes ou de terceiros, eventual hipótese do § 2º e a incidência específica do art. 17 da IN nº 94.",
    "sourceIds": [
      "L14133",
      "IN94"
    ],
    "rule": {
      "allOf": [
        {
          "questionId": "sisp_scope",
          "equals": "yes"
        },
        {
          "questionId": "process_context",
          "equals": "current"
        },
        {
          "questionId": "software_creation",
          "equals": "yes"
        }
      ]
    },
    "scope": "Novas contratações de TIC no SISP sob a Lei nº 14.133/2021; o art. 17 da IN nº 94 tem incidência condicionada à aplicação dessa disposição.",
    "validity": "Lei nº 14.133/2021 vigente; IN nº 94 vigente desde 01/02/2023, observadas as regras de aplicação e transição.",
    "conditionNote": "A criação ou alteração de artefatos aciona o exame do art. 93, inclusive na dispensa por valor sem adoção integral da IN nº 94. A incidência do art. 17 da IN depende de seu regime de aplicação. Não se presume cessão de software preexistente apenas licenciado.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-DEV-AI-01",
    "module": "inteligência artificial",
    "title": "Regras, limites e responsabilidades no desenvolvimento assistido por IA",
    "nature": "Obrigação normativa",
    "summary": "Definir as regras, os limites e as responsabilidades aplicáveis ao uso de ferramentas de inteligência artificial no desenvolvimento, manutenção ou sustentação de software.",
    "materialization": "Termo de Referência.",
    "source": "Portaria SGD/MGI nº 750/2023 (consolidada)",
    "provision": "Anexo I, item 11.3.1 (incluído pela Portaria nº 4.777/2026)",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contratacao-de-servicos-de-desenvolvimento-manutencao-e-sustentacao-de-software/portaria-sgd-mgi-no-750-de-20-de-marco-de-2023",
    "activationText": "Este requisito foi apresentado porque foi informado que a contratada poderá utilizar ferramentas de inteligência artificial durante o desenvolvimento, manutenção ou sustentação de software.",
    "explanation": "O item 11.3.1 determina que as regras, os limites e as responsabilidades do desenvolvimento de software assistido por inteligência artificial estejam previstos no Termo de Referência e em conformidade com a Política de Governança de IA do órgão, caso exista.",
    "humanReview": "Devem ser definidos os usos permitidos e vedados, as responsabilidades das partes e a compatibilidade com eventual política institucional de governança de IA.",
    "sourceIds": [
      "P750"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "sisp_scope",
                      "equals": "yes"
                    },
                    {
                      "questionId": "process_context",
                      "equals": "current"
                    }
                  ]
                },
                {
                  "questionId": "in94_mode",
                  "equals": "full"
                }
              ]
            },
            {
              "questionId": "standard_models",
              "equals": "yes"
            }
          ]
        },
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "software",
                  "equals": "yes"
                },
                {
                  "questionId": "software_dev_services",
                  "equals": "yes"
                }
              ]
            },
            {
              "questionId": "ai_assisted_development",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "scope": "SISP; desenvolvimento, manutenção e sustentação de software. Modelo alternativo depende de aprovação prévia da SGD.",
    "validity": "Desde 03/04/2023; arts. 9º e 11: transição para processos anteriores. Item 11.3 incluído pela Portaria nº 4.777, de 16/06/2026.",
    "conditionNote": "Incidência depende da confirmação de todas as condições da regra e da revisão do caso concreto.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-DEV-AI-02",
    "module": "inteligência artificial",
    "title": "Responsabilidade pelos custos das ferramentas de IA",
    "nature": "Obrigação normativa",
    "summary": "Definir de forma clara a responsabilidade pelos custos decorrentes do uso de ferramentas de inteligência artificial na execução dos serviços de software.",
    "materialization": "Termo de Referência.",
    "source": "Portaria SGD/MGI nº 750/2023 (consolidada)",
    "provision": "Anexo I, item 11.3.2 (incluído pela Portaria nº 4.777/2026)",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contratacao-de-servicos-de-desenvolvimento-manutencao-e-sustentacao-de-software/portaria-sgd-mgi-no-750-de-20-de-marco-de-2023",
    "activationText": "Este requisito foi apresentado porque foi informado que ferramentas de inteligência artificial poderão ser utilizadas na execução dos serviços de software.",
    "explanation": "O item 11.3.2 determina que o Termo de Referência atribua de forma clara e objetiva as responsabilidades quanto aos custos decorrentes do uso de ferramentas de inteligência artificial.",
    "humanReview": "A Administração deverá definir a distribuição dos custos de forma compatível com o modelo de remuneração e com as condições concretas da contratação.",
    "sourceIds": [
      "P750"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "sisp_scope",
                      "equals": "yes"
                    },
                    {
                      "questionId": "process_context",
                      "equals": "current"
                    }
                  ]
                },
                {
                  "questionId": "in94_mode",
                  "equals": "full"
                }
              ]
            },
            {
              "questionId": "standard_models",
              "equals": "yes"
            }
          ]
        },
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "software",
                  "equals": "yes"
                },
                {
                  "questionId": "software_dev_services",
                  "equals": "yes"
                }
              ]
            },
            {
              "questionId": "ai_assisted_development",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "scope": "SISP; desenvolvimento, manutenção e sustentação de software. Modelo alternativo depende de aprovação prévia da SGD.",
    "validity": "Desde 03/04/2023; arts. 9º e 11: transição para processos anteriores. Item 11.3 incluído pela Portaria nº 4.777, de 16/06/2026.",
    "conditionNote": "Incidência depende da confirmação de todas as condições da regra e da revisão do caso concreto.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-DEV-AI-03",
    "module": "inteligência artificial",
    "title": "Privacidade e segurança no desenvolvimento de software assistido por IA",
    "nature": "Obrigação normativa",
    "summary": "Definir previamente os requisitos de privacidade e segurança da informação relacionados ao uso de ferramentas de inteligência artificial no desenvolvimento de software.",
    "materialization": "Termo de Referência.",
    "source": "Portaria SGD/MGI nº 750/2023 (consolidada)",
    "provision": "Anexo I, item 11.3.3 (incluído pela Portaria nº 4.777/2026)",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contratacao-de-servicos-de-desenvolvimento-manutencao-e-sustentacao-de-software/portaria-sgd-mgi-no-750-de-20-de-marco-de-2023",
    "activationText": "Este requisito foi apresentado porque foi informado que ferramentas de inteligência artificial poderão ser utilizadas no desenvolvimento, manutenção ou sustentação de software.",
    "explanation": "O item 11.3.3 determina que os aspectos de privacidade e segurança da informação relacionados ao desenvolvimento de software assistido por IA sejam previamente definidos e constem expressamente no Termo de Referência, em conformidade com a Política de Segurança da Informação do órgão.",
    "humanReview": "Devem ser avaliados, entre outros aspectos pertinentes ao caso, os dados e artefatos que poderão ser fornecidos às ferramentas de IA, as restrições de acesso e as políticas institucionais aplicáveis.",
    "sourceIds": [
      "P750"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "sisp_scope",
                      "equals": "yes"
                    },
                    {
                      "questionId": "process_context",
                      "equals": "current"
                    }
                  ]
                },
                {
                  "questionId": "in94_mode",
                  "equals": "full"
                }
              ]
            },
            {
              "questionId": "standard_models",
              "equals": "yes"
            }
          ]
        },
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "software",
                  "equals": "yes"
                },
                {
                  "questionId": "software_dev_services",
                  "equals": "yes"
                }
              ]
            },
            {
              "questionId": "ai_assisted_development",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "scope": "SISP; desenvolvimento, manutenção e sustentação de software. Modelo alternativo depende de aprovação prévia da SGD.",
    "validity": "Desde 03/04/2023; arts. 9º e 11: transição para processos anteriores. Item 11.3 incluído pela Portaria nº 4.777, de 16/06/2026.",
    "conditionNote": "Incidência depende da confirmação de todas as condições da regra e da revisão do caso concreto.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-INF-AI-01",
    "module": "inteligência artificial",
    "title": "Autorização e governança do uso de IA em serviços de infraestrutura",
    "nature": "Obrigação normativa",
    "summary": "Autorizar expressamente o uso de ferramentas de inteligência artificial e definir as regras, os limites e as responsabilidades aplicáveis à sua utilização pela contratada.",
    "materialization": "Termo de Referência ou política de governança de IA referenciada no instrumento convocatório.",
    "source": "Portaria SGD/MGI nº 1.070/2023 (consolidada)",
    "provision": "Anexo I, itens 8.7 e 8.7.1 (incluído pela Portaria nº 5.921/2026)",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contracao-de-servicos-de-operacao-de-infraestrutura-e-de-atendimento-a-usuarios-de-tic/portaria-sgd-mgi-no-1-070-de-1o-de-junho-de-2023",
    "activationText": "Este requisito foi apresentado porque foi informado que a contratada poderá utilizar ferramentas de inteligência artificial nos serviços de infraestrutura ou atendimento a usuários.",
    "explanation": "A Portaria exige autorização expressa para o uso de ferramentas de IA e, quando seu uso for admitido, determina a definição das regras, dos limites e das responsabilidades correspondentes, em conformidade com eventual Política de Governança de IA do órgão.",
    "humanReview": "Devem ser identificados os usos autorizados, as restrições aplicáveis, as responsabilidades das partes e a política institucional eventualmente incidente.",
    "sourceIds": [
      "P1070"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "sisp_scope",
                      "equals": "yes"
                    },
                    {
                      "questionId": "process_context",
                      "equals": "current"
                    }
                  ]
                },
                {
                  "questionId": "in94_mode",
                  "equals": "full"
                }
              ]
            },
            {
              "questionId": "standard_models",
              "equals": "yes"
            }
          ]
        },
        {
          "allOf": [
            {
              "questionId": "infra_user_services",
              "equals": "yes"
            },
            {
              "questionId": "ai_infra_use",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "scope": "SISP; operação de infraestrutura e atendimento a usuários de TIC.",
    "validity": "Desde 03/07/2023; arts. 7º e 9º: ressalvas para processos avançados e renovações anteriores. Item 8.7 incluído pela Portaria nº 5.921, de 22/07/2026.",
    "conditionNote": "Incidência depende da confirmação de todas as condições da regra e da revisão do caso concreto.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-INF-AI-02",
    "module": "inteligência artificial",
    "title": "Custos e condições de uso de IA em serviços de infraestrutura",
    "nature": "Obrigação normativa",
    "summary": "Definir a responsabilidade pelos custos das ferramentas de inteligência artificial e, quando suportados pela contratante, estabelecer seus limites e condições de uso.",
    "materialization": "Termo de Referência.",
    "source": "Portaria SGD/MGI nº 1.070/2023 (consolidada)",
    "provision": "Anexo I, itens 8.7.2 e 8.7.2.1 (incluído pela Portaria nº 5.921/2026)",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contracao-de-servicos-de-operacao-de-infraestrutura-e-de-atendimento-a-usuarios-de-tic/portaria-sgd-mgi-no-1-070-de-1o-de-junho-de-2023",
    "activationText": "Este requisito foi apresentado porque foi informado que ferramentas de inteligência artificial poderão ser utilizadas pela contratada na execução dos serviços.",
    "explanation": "A Portaria determina que o Termo de Referência atribua a responsabilidade pelos custos das ferramentas de IA e, quando o custeio couber à contratante, estabeleça os respectivos limites e condições de uso.",
    "humanReview": "A distribuição dos custos e as condições de utilização devem ser compatibilizadas com a modelagem econômica e operacional da contratação.",
    "sourceIds": [
      "P1070"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "sisp_scope",
                      "equals": "yes"
                    },
                    {
                      "questionId": "process_context",
                      "equals": "current"
                    }
                  ]
                },
                {
                  "questionId": "in94_mode",
                  "equals": "full"
                }
              ]
            },
            {
              "questionId": "standard_models",
              "equals": "yes"
            }
          ]
        },
        {
          "allOf": [
            {
              "questionId": "infra_user_services",
              "equals": "yes"
            },
            {
              "questionId": "ai_infra_use",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "scope": "SISP; operação de infraestrutura e atendimento a usuários de TIC.",
    "validity": "Desde 03/07/2023; arts. 7º e 9º: ressalvas para processos avançados e renovações anteriores. Item 8.7 incluído pela Portaria nº 5.921, de 22/07/2026.",
    "conditionNote": "Incidência depende da confirmação de todas as condições da regra e da revisão do caso concreto.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-INF-AI-03",
    "module": "inteligência artificial",
    "title": "Privacidade e segurança no uso de IA em serviços de infraestrutura",
    "nature": "Obrigação normativa",
    "summary": "Definir previamente os aspectos de privacidade e segurança da informação relacionados ao uso de ferramentas de inteligência artificial pela contratada.",
    "materialization": "Termo de Referência.",
    "source": "Portaria SGD/MGI nº 1.070/2023 (consolidada)",
    "provision": "Anexo I, item 8.7.3 (incluído pela Portaria nº 5.921/2026)",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contracao-de-servicos-de-operacao-de-infraestrutura-e-de-atendimento-a-usuarios-de-tic/portaria-sgd-mgi-no-1-070-de-1o-de-junho-de-2023",
    "activationText": "Este requisito foi apresentado porque foi informado que a contratada poderá utilizar inteligência artificial na prestação dos serviços de infraestrutura ou atendimento a usuários.",
    "explanation": "O item 8.7.3 determina que os aspectos de privacidade e segurança da informação relacionados ao uso de ferramentas de IA pela contratada sejam previamente definidos e constem expressamente no Termo de Referência, em conformidade com a Política de Segurança da Informação do órgão.",
    "humanReview": "Devem ser identificados os dados, credenciais, registros, informações e ambientes aos quais as ferramentas poderão ter acesso, bem como as restrições e controles aplicáveis.",
    "sourceIds": [
      "P1070"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "sisp_scope",
                      "equals": "yes"
                    },
                    {
                      "questionId": "process_context",
                      "equals": "current"
                    }
                  ]
                },
                {
                  "questionId": "in94_mode",
                  "equals": "full"
                }
              ]
            },
            {
              "questionId": "standard_models",
              "equals": "yes"
            }
          ]
        },
        {
          "allOf": [
            {
              "questionId": "infra_user_services",
              "equals": "yes"
            },
            {
              "questionId": "ai_infra_use",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "scope": "SISP; operação de infraestrutura e atendimento a usuários de TIC.",
    "validity": "Desde 03/07/2023; arts. 7º e 9º: ressalvas para processos avançados e renovações anteriores. Item 8.7 incluído pela Portaria nº 5.921, de 22/07/2026.",
    "conditionNote": "Incidência depende da confirmação de todas as condições da regra e da revisão do caso concreto.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-AI-REF-01",
    "module": "inteligência artificial",
    "title": "Cláusulas específicas para sistemas de inteligência artificial",
    "nature": "Referência comparada",
    "summary": "Considerar, como referência comparada e de forma proporcional ao caso concreto, cláusulas sobre responsabilidades, transparência, documentação, auditoria, dados e mecanismos de supervisão relacionados ao sistema de inteligência artificial contratado.",
    "materialization": "Termo de Referência e contrato, após avaliação de pertinência pela Administração.",
    "source": "Comissão Europeia — cláusulas-modelo contratuais de IA (2025)",
    "provision": "MCC-AI High Risk: arts. 2 a 8 e seção E (registro e auditoria)",
    "sourceUrl": "https://public-buyers-community.ec.europa.eu/communities/procurement-ai/resources/updated-eu-ai-model-contractual-clauses",
    "activationText": "Esta referência foi apresentada porque foi informado que a própria solução contratada incorpora sistema ou funcionalidade de inteligência artificial.",
    "explanation": "As EU AI Model Contractual Clauses oferecem modelos destinados a contratações públicas de sistemas de inteligência artificial, com versões adaptáveis a diferentes níveis de risco. Sua utilização neste protótipo tem caráter exclusivamente comparativo e não substitui a legislação brasileira aplicável.",
    "humanReview": "A utilização de qualquer cláusula comparada exige avaliação de compatibilidade com o objeto, com a legislação brasileira, com o regime jurídico da contratação e com os riscos concretos da solução.",
    "sourceIds": [
      "EU_MCC"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "questionId": "ai_solution",
          "equals": "yes"
        }
      ]
    },
    "scope": "Referência comparada de contratação de IA; sem força obrigatória por si só no Brasil.",
    "validity": "Página de 05/03/2025; arquivo High Risk disponibilizado em 2025.",
    "conditionNote": "Referência exclusivamente comparada; não impõe classificação de risco nem cláusula europeia ao Brasil.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-CLD-SEC-01",
    "module": "nuvem",
    "title": "Comunicação de eventos de segurança em serviços de nuvem",
    "nature": "Obrigação normativa",
    "summary": "Prever canais previamente definidos para comunicação rápida e eficiente de eventos de segurança da informação relacionados aos serviços em nuvem.",
    "materialization": "Termo de Referência, contrato e procedimentos de gestão e fiscalização.",
    "source": "Portaria SGD/MGI nº 5.950/2023",
    "provision": "Anexo I, item 10.2, alínea “d”",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contratacao-de-software-e-servicos-em-nuvem/vigentes/portaria-sgd-mgi-no-5-950-de-26-de-outubro-de-2023",
    "activationText": "Este requisito foi apresentado porque as informações fornecidas indicam utilização de serviço de computação em nuvem ou de Software como Serviço (SaaS).",
    "explanation": "O item 10.2 da Portaria SGD/MGI nº 5.950/2023 determina, nas contratações de serviços em nuvem, a definição prévia de canais para comunicação rápida e eficiente de eventos de segurança da informação, observados os requisitos legais, regulatórios e contratuais aplicáveis.",
    "humanReview": "Devem ser definidos os responsáveis, os canais, os prazos e os procedimentos aplicáveis à comunicação de eventos de segurança conforme os riscos e as características da solução.",
    "sourceIds": [
      "P5950"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "sisp_scope",
                      "equals": "yes"
                    },
                    {
                      "questionId": "process_context",
                      "equals": "current"
                    }
                  ]
                },
                {
                  "questionId": "in94_mode",
                  "equals": "full"
                }
              ]
            },
            {
              "questionId": "standard_models",
              "equals": "yes"
            }
          ]
        },
        {
          "anyOf": [
            {
              "questionId": "cloud",
              "equals": "yes"
            },
            {
              "allOf": [
                {
                  "questionId": "software",
                  "equals": "yes"
                },
                {
                  "questionId": "software_model",
                  "in": [
                    "subscription_saas"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "scope": "SISP; modalidades do art. 6º, I a X. Controles do item 10.2 restritos a IaaS/PaaS/SaaS.",
    "validity": "Vigente desde 01/11/2023; modelo obrigatório a partir de 30/04/2024, com a regra de processos do art. 9º e ressalva de contratos anteriores a 01/11/2023.",
    "conditionNote": "Incidência depende da confirmação de todas as condições da regra e da revisão do caso concreto.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-CLD-SEC-02",
    "module": "nuvem",
    "title": "Logs, controle de acesso e criptografia em serviços de nuvem",
    "nature": "Obrigação normativa",
    "summary": "Examinar requisitos relativos a logs de auditoria, controle de acesso, gerenciamento de identidades e uso de criptografia nos serviços em nuvem.",
    "materialization": "Termo de Referência, contrato e instrumentos de gestão e fiscalização.",
    "source": "Portaria SGD/MGI nº 5.950/2023",
    "provision": "Anexo I, item 10.2, alíneas “f” a “l”",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contratacao-de-software-e-servicos-em-nuvem/vigentes/portaria-sgd-mgi-no-5-950-de-26-de-outubro-de-2023",
    "activationText": "Este requisito foi apresentado porque as informações fornecidas indicam utilização de serviço de computação em nuvem ou de Software como Serviço (SaaS).",
    "explanation": "A Portaria prevê requisitos mínimos relacionados à manutenção e disponibilização de logs, controle lógico de acesso, gerenciamento de identidades, proteção das transferências de dados, criptografia e isolamento dos recursos e dados mantidos em ambiente de nuvem.",
    "humanReview": "A configuração técnica dos controles, os prazos de retenção, os níveis de acesso e os mecanismos criptográficos devem ser definidos de acordo com a classificação das informações, os riscos da contratação e as normas aplicáveis.",
    "sourceIds": [
      "P5950"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "sisp_scope",
                      "equals": "yes"
                    },
                    {
                      "questionId": "process_context",
                      "equals": "current"
                    }
                  ]
                },
                {
                  "questionId": "in94_mode",
                  "equals": "full"
                }
              ]
            },
            {
              "questionId": "standard_models",
              "equals": "yes"
            }
          ]
        },
        {
          "anyOf": [
            {
              "questionId": "cloud",
              "equals": "yes"
            },
            {
              "allOf": [
                {
                  "questionId": "software",
                  "equals": "yes"
                },
                {
                  "questionId": "software_model",
                  "in": [
                    "subscription_saas"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "scope": "SISP; modalidades do art. 6º, I a X. Controles do item 10.2 restritos a IaaS/PaaS/SaaS.",
    "validity": "Vigente desde 01/11/2023; modelo obrigatório a partir de 30/04/2024, com a regra de processos do art. 9º e ressalva de contratos anteriores a 01/11/2023.",
    "conditionNote": "Incidência depende da confirmação de todas as condições da regra e da revisão do caso concreto.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-CLD-DAT-01",
    "module": "nuvem",
    "title": "Localização, confidencialidade e limites de uso dos dados em nuvem",
    "nature": "Obrigação normativa",
    "summary": "Definir limites geográficos para armazenamento e processamento de dados e prever obrigações de confidencialidade e restrições ao uso não autorizado das informações do órgão.",
    "materialization": "Termo de Referência e contrato.",
    "source": "Portaria SGD/MGI nº 5.950/2023",
    "provision": "Anexo I, item 10.2, alíneas “m” e “n”",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contratacao-de-software-e-servicos-em-nuvem/vigentes/portaria-sgd-mgi-no-5-950-de-26-de-outubro-de-2023",
    "activationText": "Este requisito foi apresentado porque as informações fornecidas indicam utilização de serviço de computação em nuvem ou de Software como Serviço (SaaS).",
    "explanation": "A Portaria determina que sejam definidos os países e as regiões em que os serviços poderão ser prestados e os dados armazenados, processados ou gerenciados. Prevê ainda termo de confidencialidade com restrições ao uso, transferência ou liberação das informações do órgão, inclusive para usos secundários não autorizados.",
    "humanReview": "Os limites territoriais, as restrições de acesso e as hipóteses admissíveis de tratamento ou transferência devem ser compatibilizados com a natureza dos dados, a legislação aplicável e a arquitetura da solução.",
    "sourceIds": [
      "P5950"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "sisp_scope",
                      "equals": "yes"
                    },
                    {
                      "questionId": "process_context",
                      "equals": "current"
                    }
                  ]
                },
                {
                  "questionId": "in94_mode",
                  "equals": "full"
                }
              ]
            },
            {
              "questionId": "standard_models",
              "equals": "yes"
            }
          ]
        },
        {
          "anyOf": [
            {
              "questionId": "cloud",
              "equals": "yes"
            },
            {
              "allOf": [
                {
                  "questionId": "software",
                  "equals": "yes"
                },
                {
                  "questionId": "software_model",
                  "in": [
                    "subscription_saas"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "scope": "SISP; modalidades do art. 6º, I a X. Controles do item 10.2 restritos a IaaS/PaaS/SaaS.",
    "validity": "Vigente desde 01/11/2023; modelo obrigatório a partir de 30/04/2024, com a regra de processos do art. 9º e ressalva de contratos anteriores a 01/11/2023.",
    "conditionNote": "Incidência depende da confirmação de todas as condições da regra e da revisão do caso concreto.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-POR-01",
    "module": "nuvem",
    "title": "Portabilidade, interoperabilidade e dependência tecnológica",
    "nature": "Obrigação normativa",
    "summary": "Avaliar dependência tecnológica, planejar redução dos impactos da substituição e assegurar portabilidade nos serviços contratados.",
    "materialization": "Estudo Técnico Preliminar, Termo de Referência e demais instrumentos pertinentes ao planejamento da contratação.",
    "source": "Portaria SGD/MGI nº 5.950/2023",
    "provision": "Anexo I, itens 8.1, 8.2 e 8.5",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contratacao-de-software-e-servicos-em-nuvem/vigentes/portaria-sgd-mgi-no-5-950-de-26-de-outubro-de-2023",
    "activationText": "Este requisito foi apresentado porque as características informadas indicam contratação de software ou de serviços de computação em nuvem compreendida no modelo da Portaria SGD/MGI nº 5.950/2023.",
    "explanation": "Os itens 8.1 e 8.2 tratam da avaliação da dependência e de medidas preventivas, sempre que possível. O item 8.5 exige portabilidade de dados e aplicativos, transferência em prazo definido no TR e sem custo adicional. Não equivale a proibir toda tecnologia proprietária.",
    "humanReview": "As medidas adequadas dependem da arquitetura da solução, do modelo de contratação e das possibilidades técnicas de migração.",
    "sourceIds": [
      "P5950"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "sisp_scope",
                      "equals": "yes"
                    },
                    {
                      "questionId": "process_context",
                      "equals": "current"
                    }
                  ]
                },
                {
                  "questionId": "in94_mode",
                  "equals": "full"
                }
              ]
            },
            {
              "questionId": "standard_models",
              "equals": "yes"
            }
          ]
        },
        {
          "anyOf": [
            {
              "anyOf": [
                {
                  "questionId": "cloud",
                  "equals": "yes"
                },
                {
                  "allOf": [
                    {
                      "questionId": "software",
                      "equals": "yes"
                    },
                    {
                      "questionId": "software_model",
                      "in": [
                        "subscription_saas"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "questionId": "cloud_related",
              "equals": "yes"
            },
            {
              "allOf": [
                {
                  "questionId": "software",
                  "equals": "yes"
                },
                {
                  "questionId": "software_model",
                  "in": [
                    "permanent_license",
                    "temporary_license",
                    "subscription",
                    "subscription_saas",
                    "software_support",
                    "specialized_consulting"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "scope": "SISP; modalidades do art. 6º, I a X. Controles do item 10.2 restritos a IaaS/PaaS/SaaS.",
    "validity": "Vigente desde 01/11/2023; modelo obrigatório a partir de 30/04/2024, com a regra de processos do art. 9º e ressalva de contratos anteriores a 01/11/2023.",
    "conditionNote": "Incidência depende da confirmação de todas as condições da regra e da revisão do caso concreto.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-EXIT-01",
    "module": "nuvem",
    "title": "Transição, encerramento e devolução de dados",
    "nature": "Obrigação normativa",
    "summary": "Examinar as condições necessárias para transição e encerramento contratual, inclusive devolução de dados, informações e sistemas.",
    "materialization": "Termo de Referência e contrato.",
    "source": "Portaria SGD/MGI nº 5.950/2023",
    "provision": "Anexo I, item 24.1",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contratacao-de-software-e-servicos-em-nuvem/vigentes/portaria-sgd-mgi-no-5-950-de-26-de-outubro-de-2023",
    "activationText": "Este requisito foi apresentado porque foi informado que a contratação envolve serviços de computação em nuvem.",
    "explanation": "Estabelecer devolução, exportação verificável, eliminação e retenção legal de dados na transição e no encerramento. O texto do item 24.1 menciona direito ao esquecimento, mas a ferramenta não deduz direito irrestrito à eliminação: a retenção e a eliminação devem respeitar as hipóteses legais, inclusive os arts. 15 e 16 da LGPD.",
    "humanReview": "Os procedimentos concretos devem ser definidos de acordo com a solução contratada e com as responsabilidades atribuídas às partes.",
    "sourceIds": [
      "P5950"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "sisp_scope",
                      "equals": "yes"
                    },
                    {
                      "questionId": "process_context",
                      "equals": "current"
                    }
                  ]
                },
                {
                  "questionId": "in94_mode",
                  "equals": "full"
                }
              ]
            },
            {
              "questionId": "standard_models",
              "equals": "yes"
            }
          ]
        },
        {
          "anyOf": [
            {
              "questionId": "cloud",
              "equals": "yes"
            },
            {
              "allOf": [
                {
                  "questionId": "software",
                  "equals": "yes"
                },
                {
                  "questionId": "software_model",
                  "in": [
                    "subscription_saas"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "scope": "SISP; modalidades do art. 6º, I a X. Controles do item 10.2 restritos a IaaS/PaaS/SaaS.",
    "validity": "Vigente desde 01/11/2023; modelo obrigatório a partir de 30/04/2024, com a regra de processos do art. 9º e ressalva de contratos anteriores a 01/11/2023.",
    "conditionNote": "A leitura operacional do item 24.1 é limitada ao vínculo com integrador/provedor de nuvem; saída de software fora de nuvem é examinada nos arts. 18–19 da IN e itens 8.1–8.5 da Portaria.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-SUB-01",
    "module": "subcontratacao",
    "title": "Limites e condições para subcontratação",
    "nature": "Obrigação normativa",
    "summary": "Examinar se haverá subcontratação e quais limites, condições, responsabilidades e vedações devem ser considerados.",
    "materialization": "Edital e contrato, conforme a modelagem adotada.",
    "source": "Lei nº 14.133/2021",
    "provision": "Art. 122, caput e §§ 1º–3º",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm",
    "activationText": "Indicação acionada pela previsão de subcontratação de parte da execução, e não pela mera presença de terceiros.",
    "explanation": "A subcontratação de parte do objeto depende do limite autorizado, da capacidade técnica comprovada e das condições do edital. O contrato principal conserva suas responsabilidades. O § 3º contém vedações de vínculos que devem constar do edital.",
    "humanReview": "A admissibilidade, os limites e as condições concretas da subcontratação devem ser definidos pela Administração para o caso analisado.",
    "sourceIds": [
      "L14133"
    ],
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "questionId": "third_parties",
          "equals": "yes"
        }
      ]
    },
    "scope": "Administração direta, autárquica e fundacional; observar arts. 1º a 3º e o regime eleito. Estatais sob Lei nº 13.303/2016 excluídas da triagem.",
    "validity": "Em vigor desde a publicação; dispositivos selecionados no texto consolidado consultado.",
    "conditionNote": "Incidência depende da confirmação de todas as condições da regra e da revisão do caso concreto.",
    "evidence": "Registrar a análise do requisito, o dispositivo consultado, o responsável funcional e o instrumento em que a decisão será materializada.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-PLAN-01",
    "title": "Alinhamento estratégico da contratação de TIC",
    "module": "direito financeiro",
    "nature": "Obrigação normativa",
    "sourceIds": [
      "IN94"
    ],
    "source": "IN SGD/ME nº 94/2022",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/processo-de-contratacao-de-solucoes-de-tic-regido-pela-lei-ndeg-14-133-de-2021",
    "provision": "Art. 1º, § 1º; art. 6º, I–III",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        }
      ]
    },
    "summary": "Alinhar a contratação ao PDTIC e à Estratégia de Governo Digital; examinar integração à Plataforma gov.br quando houver oferta digital de serviços públicos.",
    "explanation": "O art. 6º permanece obrigatório mesmo quando a aplicação integral da IN nº 94 for facultativa por valor. O inciso III contém condição específica para a integração à Plataforma gov.br. A triagem não verifica tecnicamente essa integração.",
    "humanReview": "Conferir os instrumentos vigentes de planejamento e a necessidade de integração, quando pertinente.",
    "materialization": "Documento de demanda e planejamento da contratação.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Contratações de TIC no SISP; art. 1º, § 1º: facultatividade parcial nas dispensas por valor.",
    "validity": "Vigente desde 01/02/2023; art. 45. Procedimentos dos regimes anteriores permanecem na IN nº 1/2019.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Conferir os instrumentos vigentes de planejamento e a necessidade de integração, quando pertinente.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-FIN-07",
    "title": "Índice de reajuste dos serviços de TIC",
    "module": "direito financeiro",
    "nature": "Obrigação normativa",
    "sourceIds": [
      "IN94"
    ],
    "source": "IN SGD/ME nº 94/2022",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/processo-de-contratacao-de-solucoes-de-tic-regido-pela-lei-ndeg-14-133-de-2021",
    "provision": "Art. 1º, § 1º; art. 24",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "questionId": "indexed_adjustment",
          "equals": "yes"
        }
      ]
    },
    "summary": "Adotar o ICTI nas contratações de serviços de TIC com previsão de reajuste por índice de correção monetária.",
    "explanation": "O art. 24 exige o Índice de Custos de Tecnologia da Informação (ICTI), mantido pelo IPEA, nessa hipótese. Esse dispositivo permanece obrigatório mesmo na aplicação facultativa por valor. Não se confunde com repactuação nem se presume sua incidência sobre qualquer aquisição de bens.",
    "humanReview": "Confirmar natureza do objeto, regime de reajuste e previsão contratual; o protótipo não calcula o índice.",
    "materialization": "Termo de Referência e cláusula de reajuste do contrato.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Contratações de TIC no SISP; art. 1º, § 1º: facultatividade parcial nas dispensas por valor.",
    "validity": "Vigente desde 01/02/2023; art. 45. Procedimentos dos regimes anteriores permanecem na IN nº 1/2019.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Confirmar natureza do objeto, regime de reajuste e previsão contratual; o protótipo não calcula o índice.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-FIN-01",
    "title": "Custo total de propriedade e alternativas",
    "module": "direito financeiro",
    "nature": "Obrigação normativa",
    "sourceIds": [
      "IN94"
    ],
    "source": "IN SGD/ME nº 94/2022",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/processo-de-contratacao-de-solucoes-de-tic-regido-pela-lei-ndeg-14-133-de-2021",
    "provision": "Arts. 7º e 10; art. 11, II–V e § 1º",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "sisp_scope",
                  "equals": "yes"
                },
                {
                  "questionId": "process_context",
                  "equals": "current"
                }
              ]
            },
            {
              "questionId": "in94_mode",
              "equals": "full"
            }
          ]
        },
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "sisp_scope",
                  "equals": "yes"
                },
                {
                  "questionId": "process_context",
                  "equals": "current"
                }
              ]
            },
            {
              "questionId": "in94_mode",
              "equals": "full"
            }
          ]
        }
      ]
    },
    "summary": "Comparar soluções viáveis pelo custo do ciclo de vida, com memória de cálculo e justificativa da escolha.",
    "explanation": "O planejamento registra a demanda no PCA e seu alinhamento ao PDTIC. O TCO inclui aquisição, operação, manutenção, migração e treinamento. Custos variáveis de IA, expansão de uso e troca de fornecedor podem ser relevantes; sua inclusão é aplicação técnica ao caso. Soluções inviáveis devem ser registradas, sem exigir cálculo de TCO delas.",
    "humanReview": "Registrar premissas, preços, horizonte temporal, cenários de demanda e evidências de viabilidade.",
    "materialization": "Estudo Técnico Preliminar, Termo de Referência e contrato, conforme a etapa.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Contratações de TIC no SISP; art. 1º, § 1º: facultatividade parcial nas dispensas por valor.",
    "validity": "Vigente desde 01/02/2023; art. 45. Procedimentos dos regimes anteriores permanecem na IN nº 1/2019.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Registrar premissas, preços, horizonte temporal, cenários de demanda e evidências de viabilidade.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-FIN-02",
    "title": "Adequação orçamentária e cronograma físico-financeiro",
    "module": "direito financeiro",
    "nature": "Obrigação normativa",
    "sourceIds": [
      "IN94"
    ],
    "source": "IN SGD/ME nº 94/2022",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/processo-de-contratacao-de-solucoes-de-tic-regido-pela-lei-ndeg-14-133-de-2021",
    "provision": "Art. 21, I–II",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "sisp_scope",
                  "equals": "yes"
                },
                {
                  "questionId": "process_context",
                  "equals": "current"
                }
              ]
            },
            {
              "questionId": "in94_mode",
              "equals": "full"
            }
          ]
        },
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "sisp_scope",
                  "equals": "yes"
                },
                {
                  "questionId": "process_context",
                  "equals": "current"
                }
              ]
            },
            {
              "questionId": "in94_mode",
              "equals": "full"
            }
          ]
        }
      ]
    },
    "summary": "Indicar impacto no orçamento, fontes de recursos e previsão de desembolso por etapa.",
    "explanation": "A equipe de planejamento deve relacionar a execução física e financeira. A triagem não atesta disponibilidade de crédito nem calcula vantajosidade.",
    "humanReview": "Conferir dotações, fontes e desembolsos com a área orçamentária.",
    "materialization": "Estudo Técnico Preliminar, Termo de Referência e contrato, conforme a etapa.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Contratações de TIC no SISP; art. 1º, § 1º: facultatividade parcial nas dispensas por valor.",
    "validity": "Vigente desde 01/02/2023; art. 45. Procedimentos dos regimes anteriores permanecem na IN nº 1/2019.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Conferir dotações, fontes e desembolsos com a área orçamentária.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-RISK-01",
    "title": "Gerenciamento de riscos durante a contratação",
    "module": "governança",
    "nature": "Obrigação normativa",
    "sourceIds": [
      "IN94"
    ],
    "source": "IN SGD/ME nº 94/2022",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/processo-de-contratacao-de-solucoes-de-tic-regido-pela-lei-ndeg-14-133-de-2021",
    "provision": "Art. 38, §§ 1º–6º",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "sisp_scope",
                  "equals": "yes"
                },
                {
                  "questionId": "process_context",
                  "equals": "current"
                }
              ]
            },
            {
              "questionId": "in94_mode",
              "equals": "full"
            }
          ]
        },
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "sisp_scope",
                  "equals": "yes"
                },
                {
                  "questionId": "process_context",
                  "equals": "current"
                }
              ]
            },
            {
              "questionId": "in94_mode",
              "equals": "full"
            }
          ]
        }
      ]
    },
    "summary": "Identificar, avaliar, tratar e atualizar riscos da contratação, com responsáveis e evidências.",
    "explanation": "O mapa de gerenciamento de riscos acompanha planejamento, seleção e execução. Não se confunde com matriz contratual de alocação de riscos, cuja incidência deve ser examinada separadamente.",
    "humanReview": "Registrar probabilidade, impacto, resposta, responsável e gatilhos de atualização; incluir riscos de erro, viés e dependência quando pertinentes.",
    "materialization": "Estudo Técnico Preliminar, Termo de Referência e contrato, conforme a etapa.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Contratações de TIC no SISP; art. 1º, § 1º: facultatividade parcial nas dispensas por valor.",
    "validity": "Vigente desde 01/02/2023; art. 45. Procedimentos dos regimes anteriores permanecem na IN nº 1/2019.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Registrar probabilidade, impacto, resposta, responsável e gatilhos de atualização; incluir riscos de erro, viés e dependência quando pertinentes.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-FIN-03",
    "title": "Empenho, liquidação e comprovação da entrega",
    "module": "direito financeiro",
    "nature": "Obrigação normativa",
    "sourceIds": [
      "L4320"
    ],
    "source": "Lei nº 4.320/1964",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/leis/l4320.htm",
    "provision": "Arts. 60, 62 e 63",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        }
      ]
    },
    "summary": "Relacionar a despesa ao empenho e a entrega comprovada à liquidação e ao pagamento.",
    "explanation": "A despesa exige prévio empenho e o pagamento depende da regular liquidação, com verificação do direito do credor. Dispensa da emissão da nota em caso previsto em lei não se confunde com dispensa do empenho.",
    "humanReview": "Definir evidências de execução, medições e ateste; conferir o instrumento de empenho e a liquidação.",
    "materialization": "Gestão, fiscalização e execução orçamentária.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Execução orçamentária e financeira da despesa pública; arts. 60, 62 e 63.",
    "validity": "Dispositivos selecionados consultados no texto oficial vigente.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Definir evidências de execução, medições e ateste; conferir o instrumento de empenho e a liquidação.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-FIN-04",
    "title": "Impacto da expansão de ação governamental",
    "module": "direito financeiro",
    "nature": "Obrigação normativa",
    "sourceIds": [
      "LRF"
    ],
    "source": "Lei Complementar nº 101/2000 (LRF)",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm",
    "provision": "Art. 16, caput, I–II e §§ 1º–4º",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "allOf": [
            {
              "questionId": "expense_expansion",
              "equals": "yes"
            },
            {
              "questionId": "expense_irrelevant",
              "equals": "no"
            }
          ]
        }
      ]
    },
    "summary": "Preparar estimativa de impacto no exercício e nos dois seguintes, premissas de cálculo e declaração do ordenador.",
    "explanation": "A condição exige criação, expansão ou aperfeiçoamento de ação com aumento de despesa, ressalvada a irrelevância definida pela LDO. Não se aplica automaticamente a todo contrato de TIC ou IA.",
    "humanReview": "Verificar a LDO aplicável, a caracterização da ação e a competência do ordenador; sem cálculo automático.",
    "materialization": "Processo administrativo e instrução orçamentária.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Gestão fiscal dos entes; art. 16 depende da criação, expansão ou aperfeiçoamento de ação que aumente a despesa.",
    "validity": "Arts. 1º, § 1º, e 16 consultados no texto oficial vigente.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Verificar a LDO aplicável, a caracterização da ação e a competência do ordenador; sem cálculo automático.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-FIN-05",
    "title": "Responsabilidades, medição e fiscalização",
    "module": "gestão contratual",
    "nature": "Obrigação normativa",
    "sourceIds": [
      "L14133"
    ],
    "source": "Lei nº 14.133/2021",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm",
    "provision": "Art. 92, V, VI, XIV e XVIII; art. 117, §§ 1º–3º",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        }
      ]
    },
    "summary": "Definir obrigações, medição, pagamento e fiscalização com registros da execução.",
    "explanation": "O fiscal acompanha a execução e registra ocorrências. Penalidades e responsabilidades devem ser individualizadas e compatíveis com a lei; a ferramenta não aplica sanções. Nos instrumentos substitutivos, observar art. 95, § 1º.",
    "humanReview": "Relacionar cada entrega a critérios de aceitação e responsável; prever tratamento de falhas.",
    "materialization": "Termo de Referência, contrato e registros de fiscalização.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Administração direta, autárquica e fundacional; observar arts. 1º a 3º e o regime eleito. Estatais sob Lei nº 13.303/2016 excluídas da triagem.",
    "validity": "Em vigor desde a publicação; dispositivos selecionados no texto consolidado consultado.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Relacionar cada entrega a critérios de aceitação e responsável; prever tratamento de falhas.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-FIN-06",
    "title": "Dependência tecnológica e custo de saída",
    "module": "direito financeiro",
    "nature": "Obrigação normativa",
    "sourceIds": [
      "P5950"
    ],
    "source": "Portaria SGD/MGI nº 5.950/2023",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contratacao-de-software-e-servicos-em-nuvem/vigentes/portaria-sgd-mgi-no-5-950-de-26-de-outubro-de-2023",
    "provision": "Anexo I, itens 8.1–8.5 e 11.1–11.3",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "sisp_scope",
                      "equals": "yes"
                    },
                    {
                      "questionId": "process_context",
                      "equals": "current"
                    }
                  ]
                },
                {
                  "questionId": "in94_mode",
                  "equals": "full"
                }
              ]
            },
            {
              "questionId": "standard_models",
              "equals": "yes"
            }
          ]
        },
        {
          "anyOf": [
            {
              "anyOf": [
                {
                  "questionId": "cloud",
                  "equals": "yes"
                },
                {
                  "allOf": [
                    {
                      "questionId": "software",
                      "equals": "yes"
                    },
                    {
                      "questionId": "software_model",
                      "in": [
                        "subscription_saas"
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "questionId": "cloud_related",
              "equals": "yes"
            },
            {
              "allOf": [
                {
                  "questionId": "software",
                  "equals": "yes"
                },
                {
                  "questionId": "software_model",
                  "in": [
                    "permanent_license",
                    "temporary_license",
                    "subscription",
                    "subscription_saas",
                    "software_support",
                    "specialized_consulting"
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    "summary": "Comparar manter ou substituir a solução e avaliar custo, viabilidade e prazo de migração.",
    "explanation": "Avaliar economicidade com cenários de TCO e sustentação orçamentária; documentar formatos de exportação, integração, capacitação e retorno dos dados. O item 11.3 contém exceção específica à comparação das formas de comercialização quando houver indicação da SGD em catálogo.",
    "humanReview": "Testar uma exportação demonstrativa e estimar custos de transição, com tratamento do dever de portabilidade sem custo adicional do item 8.5.",
    "materialization": "Estudo Técnico Preliminar, Termo de Referência e contrato, conforme a etapa.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "SISP; modalidades do art. 6º, I a X. Controles do item 10.2 restritos a IaaS/PaaS/SaaS.",
    "validity": "Vigente desde 01/11/2023; modelo obrigatório a partir de 30/04/2024, com a regra de processos do art. 9º e ressalva de contratos anteriores a 01/11/2023.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Testar uma exportação demonstrativa e estimar custos de transição, com tratamento do dever de portabilidade sem custo adicional do item 8.5.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-DAD-05",
    "title": "Finalidade, base legal, minimização e transparência",
    "module": "dados",
    "nature": "Obrigação normativa",
    "sourceIds": [
      "LGPD"
    ],
    "source": "Lei nº 13.709/2018 (LGPD)",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
    "provision": "Arts. 6º, 7º, 11 e 23",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "allOf": [
            {
              "questionId": "personal_data",
              "equals": "yes"
            },
            {
              "questionId": "lgpd_scope",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "summary": "Mapear dados, finalidade pública, hipótese legal, necessidade e informação ao titular.",
    "explanation": "Não se presume consentimento como base padrão do poder público. Dados sensíveis exigem exame do art. 11. A cláusula contratual não cria, por si só, base legal para tratamento.",
    "humanReview": "Documentar entradas, saídas, retenção, reutilização e acesso; conferir finalidade e hipótese legal em cada operação.",
    "materialization": "Estudo Técnico Preliminar, Termo de Referência e contrato, conforme a etapa.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Tratamento abrangido pelos arts. 3º e 4º, inclusive pelo poder público (art. 23).",
    "validity": "Dispositivos operativos selecionados vigentes; art. 20 na redação da Lei nº 13.853/2019.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Documentar entradas, saídas, retenção, reutilização e acesso; conferir finalidade e hipótese legal em cada operação.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-DAD-06",
    "title": "Revisão e informação sobre decisão automatizada",
    "module": "dados",
    "nature": "Obrigação normativa",
    "sourceIds": [
      "LGPD"
    ],
    "source": "Lei nº 13.709/2018 (LGPD)",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
    "provision": "Art. 20, caput e §§ 1º–2º",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "personal_data",
                  "equals": "yes"
                },
                {
                  "questionId": "lgpd_scope",
                  "equals": "yes"
                }
              ]
            },
            {
              "questionId": "automated_decision",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "summary": "Viabilizar solicitação de revisão e informações sobre critérios e procedimentos da decisão automatizada.",
    "explanation": "A norma alcança decisão baseada unicamente em tratamento automatizado de dados pessoais que afete interesses. A redação atual não exige literalmente revisão por pessoa natural. Supervisão humana substantiva é proposta de governança separada. Segredos comercial e industrial devem ser considerados nos termos dos §§ 1º e 2º.",
    "humanReview": "Organizar canal de contestação e acesso aos elementos necessários à revisão; não confundir este direito com abertura irrestrita do código-fonte.",
    "materialization": "Estudo Técnico Preliminar, Termo de Referência e contrato, conforme a etapa.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Tratamento abrangido pelos arts. 3º e 4º, inclusive pelo poder público (art. 23).",
    "validity": "Dispositivos operativos selecionados vigentes; art. 20 na redação da Lei nº 13.853/2019.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Organizar canal de contestação e acesso aos elementos necessários à revisão; não confundir este direito com abertura irrestrita do código-fonte.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-DAD-07",
    "title": "RIPD determinado pela ANPD",
    "module": "dados",
    "nature": "Obrigação normativa",
    "sourceIds": [
      "LGPD"
    ],
    "source": "Lei nº 13.709/2018 (LGPD)",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
    "provision": "Art. 38 e parágrafo único",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "personal_data",
                  "equals": "yes"
                },
                {
                  "questionId": "lgpd_scope",
                  "equals": "yes"
                }
              ]
            },
            {
              "questionId": "ripd_order",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "summary": "Atender à determinação de elaboração do relatório de impacto à proteção de dados pessoais.",
    "explanation": "A regra exige confirmação da determinação da ANPD. Descrever dados, metodologia de coleta e segurança, riscos e salvaguardas. Avaliações preventivas podem ser úteis, mas não são automaticamente obrigatórias por este dispositivo.",
    "humanReview": "Conferir o teor, alcance, responsável e prazo da determinação.",
    "materialization": "RIPD e documentação do controlador.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Tratamento abrangido pelos arts. 3º e 4º, inclusive pelo poder público (art. 23).",
    "validity": "Dispositivos operativos selecionados vigentes; art. 20 na redação da Lei nº 13.853/2019.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Conferir o teor, alcance, responsável e prazo da determinação.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-DEV-SUB-01",
    "title": "Subcontratação excepcional em desenvolvimento",
    "module": "subcontratação",
    "nature": "Obrigação normativa",
    "sourceIds": [
      "P750"
    ],
    "source": "Portaria SGD/MGI nº 750/2023 (consolidada)",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contratacao-de-servicos-de-desenvolvimento-manutencao-e-sustentacao-de-software/portaria-sgd-mgi-no-750-de-20-de-marco-de-2023",
    "provision": "Anexo I, item 10.1",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "sisp_scope",
                      "equals": "yes"
                    },
                    {
                      "questionId": "process_context",
                      "equals": "current"
                    }
                  ]
                },
                {
                  "questionId": "in94_mode",
                  "equals": "full"
                }
              ]
            },
            {
              "questionId": "standard_models",
              "equals": "yes"
            }
          ]
        },
        {
          "allOf": [
            {
              "allOf": [
                {
                  "questionId": "software",
                  "equals": "yes"
                },
                {
                  "questionId": "software_dev_services",
                  "equals": "yes"
                }
              ]
            },
            {
              "questionId": "third_parties",
              "equals": "yes"
            }
          ]
        }
      ]
    },
    "summary": "Justificar eventual subcontratação de etapas específicas de desenvolvimento, manutenção ou sustentação.",
    "explanation": "O modelo admite excepcionalmente etapas específicas, como testes ou codificação. A condição se soma aos limites do art. 122 da Lei nº 14.133/2021.",
    "humanReview": "Identificar a etapa, a razão técnica e o limite autorizado.",
    "materialization": "Estudo Técnico Preliminar, Termo de Referência e contrato, conforme a etapa.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "SISP; desenvolvimento, manutenção e sustentação de software. Modelo alternativo depende de aprovação prévia da SGD.",
    "validity": "Desde 03/04/2023; arts. 9º e 11: transição para processos anteriores. Item 11.3 incluído pela Portaria nº 4.777, de 16/06/2026.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Identificar a etapa, a razão técnica e o limite autorizado.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-AI-GOV-01",
    "title": "Uso pretendido, riscos e limites da IA",
    "module": "inteligência artificial",
    "nature": "Proposta de governança",
    "sourceIds": [
      "IN94",
      "EU_MCC"
    ],
    "source": "IN SGD/ME nº 94/2022",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/processo-de-contratacao-de-solucoes-de-tic-regido-pela-lei-ndeg-14-133-de-2021",
    "provision": "IN nº 94, art. 38 (dever geral); proposta operacional do protótipo",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "anyOf": [
            {
              "questionId": "ai_solution",
              "equals": "yes"
            },
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "software",
                      "equals": "yes"
                    },
                    {
                      "questionId": "software_dev_services",
                      "equals": "yes"
                    }
                  ]
                },
                {
                  "questionId": "ai_assisted_development",
                  "equals": "yes"
                }
              ]
            },
            {
              "allOf": [
                {
                  "questionId": "infra_user_services",
                  "equals": "yes"
                },
                {
                  "questionId": "ai_infra_use",
                  "equals": "yes"
                }
              ]
            }
          ]
        }
      ]
    },
    "summary": "Documentar finalidade, tipo de IA, tarefas, público afetado, dados e usos proibidos.",
    "explanation": "Proposta de detalhamento para operacionalizar a análise de risco: testar erro, discriminação, alucinação, uso indevido e falhas de integração. Não atribui categoria legal de alto risco.",
    "humanReview": "Aprovar inventário, responsáveis, métricas, amostras de avaliação e limites de uso.",
    "materialization": "Estudo Técnico Preliminar, Termo de Referência e contrato, conforme a etapa.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Contratações de TIC no SISP; art. 1º, § 1º: facultatividade parcial nas dispensas por valor.",
    "validity": "Vigente desde 01/02/2023; art. 45. Procedimentos dos regimes anteriores permanecem na IN nº 1/2019.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Inventário do uso; matriz de risco; plano de validação e monitoramento.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-AI-GOV-02",
    "title": "Supervisão humana com poder de intervenção",
    "module": "inteligência artificial",
    "nature": "Proposta de governança",
    "sourceIds": [
      "EU_MCC"
    ],
    "source": "Comissão Europeia — cláusulas-modelo contratuais de IA (2025)",
    "sourceUrl": "https://public-buyers-community.ec.europa.eu/communities/procurement-ai/resources/updated-eu-ai-model-contractual-clauses",
    "provision": "MCC-AI High Risk, art. 7; adaptação acadêmica ao contexto brasileiro",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "questionId": "ai_solution",
          "equals": "yes"
        }
      ]
    },
    "summary": "Prever responsável apto a revisar, interromper e corrigir a utilização da IA.",
    "explanation": "Proposta de governança inspirada em referência comparada. Não afirma uma obrigação brasileira geral derivada do art. 20 da LGPD. Deve haver tempo, capacitação, informação e autoridade reais para intervir.",
    "humanReview": "Definir pontos de revisão, escalonamento, suspensão e alternativa operacional.",
    "materialization": "Estudo Técnico Preliminar, Termo de Referência e contrato, conforme a etapa.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Referência comparada de contratação de IA; sem força obrigatória por si só no Brasil.",
    "validity": "Página de 05/03/2025; arquivo High Risk disponibilizado em 2025.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Procedimento de intervenção; teste de interrupção; registro de responsáveis funcionais.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-AI-GOV-03",
    "title": "Documentação, auditabilidade e mudanças de versão",
    "module": "inteligência artificial",
    "nature": "Proposta de governança",
    "sourceIds": [
      "IN94",
      "EU_MCC"
    ],
    "source": "IN SGD/ME nº 94/2022",
    "sourceUrl": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/processo-de-contratacao-de-solucoes-de-tic-regido-pela-lei-ndeg-14-133-de-2021",
    "provision": "IN nº 94, Anexo I, 7.2.4 e 7.2.7 (SIP); MCC-AI, documentação, registros e seção E",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "anyOf": [
            {
              "questionId": "ai_solution",
              "equals": "yes"
            },
            {
              "allOf": [
                {
                  "allOf": [
                    {
                      "questionId": "software",
                      "equals": "yes"
                    },
                    {
                      "questionId": "software_dev_services",
                      "equals": "yes"
                    }
                  ]
                },
                {
                  "questionId": "ai_assisted_development",
                  "equals": "yes"
                }
              ]
            },
            {
              "allOf": [
                {
                  "questionId": "infra_user_services",
                  "equals": "yes"
                },
                {
                  "questionId": "ai_infra_use",
                  "equals": "yes"
                }
              ]
            }
          ]
        }
      ]
    },
    "summary": "Pactuar documentação de versões, avaliações, registros proporcionais e acesso para auditoria.",
    "explanation": "Os controles específicos de IA são proposta de governança; os deveres de SIP possuem âmbito próprio. Registrar proveniência e mudanças relevantes, critérios de aceitação e cooperação do fornecedor, com proteção de dados e sigilos.",
    "humanReview": "Definir quais evidências podem ser entregues e retidas; revalidar atualizações materiais.",
    "materialization": "Estudo Técnico Preliminar, Termo de Referência e contrato, conforme a etapa.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Contratações de TIC no SISP; art. 1º, § 1º: facultatividade parcial nas dispensas por valor.",
    "validity": "Vigente desde 01/02/2023; art. 45. Procedimentos dos regimes anteriores permanecem na IN nº 1/2019.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Ficha do sistema; histórico de versão; resultados de testes; registros de ocorrências e plano de auditoria.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-AI-GOV-04",
    "title": "Transparência e comunicação de limites da IA",
    "module": "inteligência artificial",
    "nature": "Proposta de governança",
    "sourceIds": [
      "EU_MCC"
    ],
    "source": "Comissão Europeia — cláusulas-modelo contratuais de IA (2025)",
    "sourceUrl": "https://public-buyers-community.ec.europa.eu/communities/procurement-ai/resources/updated-eu-ai-model-contractual-clauses",
    "provision": "MCC-AI High Risk, art. 6; adaptação acadêmica",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "questionId": "ai_solution",
          "equals": "yes"
        }
      ]
    },
    "summary": "Informar finalidade, capacidades, limites, responsável e canal de questionamento do uso da IA.",
    "explanation": "Proposta de governança proporcional ao impacto. Não presume publicidade irrestrita de dados pessoais, segredos ou códigos; os deveres brasileiros específicos são examinados nas regras normativas pertinentes.",
    "humanReview": "Preparar instruções de uso e avisos compreensíveis para cada público afetado.",
    "materialization": "Estudo Técnico Preliminar, Termo de Referência e contrato, conforme a etapa.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Referência comparada de contratação de IA; sem força obrigatória por si só no Brasil.",
    "validity": "Página de 05/03/2025; arquivo High Risk disponibilizado em 2025.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Instruções ao usuário; aviso de limitações; canal de revisão.",
    "verifiedAt": "2026-12-02"
  },
  {
    "id": "CGT-AI-GOV-05",
    "title": "Autonomia, conteúdo gerado e testes de abuso",
    "module": "inteligência artificial",
    "nature": "Proposta de governança",
    "sourceIds": [
      "EU_MCC"
    ],
    "source": "Comissão Europeia — cláusulas-modelo contratuais de IA (2025)",
    "sourceUrl": "https://public-buyers-community.ec.europa.eu/communities/procurement-ai/resources/updated-eu-ai-model-contractual-clauses",
    "provision": "MCC-AI High Risk, gestão de risco, supervisão e robustez; adaptação acadêmica",
    "rule": {
      "allOf": [
        {
          "allOf": [
            {
              "questionId": "sisp_scope",
              "equals": "yes"
            },
            {
              "questionId": "process_context",
              "equals": "current"
            }
          ]
        },
        {
          "allOf": [
            {
              "questionId": "ai_solution",
              "equals": "yes"
            },
            {
              "questionId": "ai_function",
              "in": [
                "generate",
                "act"
              ]
            }
          ]
        }
      ]
    },
    "summary": "Prever validação de conteúdo e limites para ações autônomas antes de efeitos externos.",
    "explanation": "Proposta técnica: testar instruções maliciosas, vazamento, conteúdo sem suporte e ação fora da finalidade; adotar permissões mínimas, aprovação de ações relevantes e interrupção segura. O protótipo não executa essas ações.",
    "humanReview": "Definir casos de teste, limiares de erro, ambiente controlado e critérios de suspensão.",
    "materialization": "Estudo Técnico Preliminar, Termo de Referência e contrato, conforme a etapa.",
    "activationText": "Indicação derivada das condições exibidas no rastro desta análise.",
    "scope": "Referência comparada de contratação de IA; sem força obrigatória por si só no Brasil.",
    "validity": "Página de 05/03/2025; arquivo High Risk disponibilizado em 2025.",
    "conditionNote": "Aplicar o dispositivo ao objeto e ao estágio da contratação, com revisão humana.",
    "evidence": "Casos de teste adversarial; plano de reversão e registro de falhas.",
    "verifiedAt": "2026-12-02"
  }
];
window.CGT_SOURCES = {
  "IN94": {
    "id": "IN94",
    "title": "IN SGD/ME nº 94/2022",
    "url": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/processo-de-contratacao-de-solucoes-de-tic-regido-pela-lei-ndeg-14-133-de-2021",
    "scope": "Contratações de TIC no SISP; art. 1º, § 1º: facultatividade parcial nas dispensas por valor.",
    "validity": "Vigente desde 01/02/2023; art. 45. Procedimentos dos regimes anteriores permanecem na IN nº 1/2019.",
    "verifiedAt": "2026-12-02",
    "verification": "Texto oficial de referência da base.",
    "nature": "Norma brasileira",
    "limitation": "A base cobre dispositivos selecionados, não todos os guias, catálogos ou regulamentos subsidiários."
  },
  "P750": {
    "id": "P750",
    "title": "Portaria SGD/MGI nº 750/2023 (consolidada)",
    "url": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contratacao-de-servicos-de-desenvolvimento-manutencao-e-sustentacao-de-software/portaria-sgd-mgi-no-750-de-20-de-marco-de-2023",
    "scope": "SISP; desenvolvimento, manutenção e sustentação de software. Modelo alternativo depende de aprovação prévia da SGD.",
    "validity": "Desde 03/04/2023; arts. 9º e 11: transição para processos anteriores. Item 11.3 incluído pela Portaria nº 4.777, de 16/06/2026.",
    "verifiedAt": "2026-12-02",
    "verification": "Texto consolidado da SGD.",
    "nature": "Norma brasileira",
    "limitation": "Aplicação do modelo de desenvolvimento, manutenção e sustentação de software. Para o regime temporal da alteração de 2026, consulte também a publicação original da Portaria nº 4.777/2026."
  },
  "P1070": {
    "id": "P1070",
    "title": "Portaria SGD/MGI nº 1.070/2023 (consolidada)",
    "url": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contracao-de-servicos-de-operacao-de-infraestrutura-e-de-atendimento-a-usuarios-de-tic/portaria-sgd-mgi-no-1-070-de-1o-de-junho-de-2023",
    "scope": "SISP; operação de infraestrutura e atendimento a usuários de TIC.",
    "validity": "Desde 03/07/2023; arts. 7º e 9º: ressalvas para processos avançados e renovações anteriores. Item 8.7 incluído pela Portaria nº 5.921, de 22/07/2026.",
    "verifiedAt": "2026-12-02",
    "verification": "Texto consolidado da SGD.",
    "nature": "Norma brasileira",
    "limitation": "Aplicação do modelo de operação de infraestrutura e atendimento a usuários de TIC. Para o regime temporal da alteração de 2026, consulte também a publicação original da Portaria nº 5.921/2026."
  },
  "P5950": {
    "id": "P5950",
    "title": "Portaria SGD/MGI nº 5.950/2023",
    "url": "https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/modelo-de-contratacao-de-software-e-servicos-em-nuvem/vigentes/portaria-sgd-mgi-no-5-950-de-26-de-outubro-de-2023",
    "scope": "SISP; modalidades do art. 6º, I a X. Controles do item 10.2 restritos a IaaS/PaaS/SaaS.",
    "validity": "Vigente desde 01/11/2023; modelo obrigatório a partir de 30/04/2024, com a regra de processos do art. 9º e ressalva de contratos anteriores a 01/11/2023.",
    "verifiedAt": "2026-12-02",
    "verification": "Texto oficial de referência da base.",
    "nature": "Norma brasileira",
    "limitation": "Não se presume que qualquer hospedagem incidental seja contratação de serviço de nuvem. Demais normas GSI e requisitos setoriais demandam exame próprio."
  },
  "L14133": {
    "id": "L14133",
    "title": "Lei nº 14.133/2021",
    "url": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm",
    "scope": "Administração direta, autárquica e fundacional; observar arts. 1º a 3º e o regime eleito. Estatais sob Lei nº 13.303/2016 excluídas da triagem.",
    "validity": "Em vigor desde a publicação; dispositivos selecionados no texto consolidado consultado.",
    "verifiedAt": "2026-12-02",
    "verification": "Texto oficial de referência da base.",
    "nature": "Norma brasileira",
    "limitation": ""
  },
  "LGPD": {
    "id": "LGPD",
    "title": "Lei nº 13.709/2018 (LGPD)",
    "url": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
    "scope": "Tratamento abrangido pelos arts. 3º e 4º, inclusive pelo poder público (art. 23).",
    "validity": "Dispositivos operativos selecionados vigentes; art. 20 na redação da Lei nº 13.853/2019.",
    "verifiedAt": "2026-12-02",
    "verification": "Texto oficial de referência da base.",
    "nature": "Norma brasileira",
    "limitation": "Não cobre exaustivamente normas setoriais, dados de crianças, transferências internacionais ou normas da ANPD."
  },
  "SISP": {
    "id": "SISP",
    "title": "Decreto nº 7.579/2011",
    "url": "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/decreto/d7579.htm",
    "scope": "Organização do SISP federal; arts. 1º e 3º.",
    "validity": "Texto oficial consolidado consultado; participação de estatais é facultativa mediante termo próprio.",
    "verifiedAt": "2026-12-02",
    "verification": "Texto oficial de referência da base.",
    "nature": "Norma brasileira",
    "limitation": ""
  },
  "LRF": {
    "id": "LRF",
    "title": "Lei Complementar nº 101/2000 (LRF)",
    "url": "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm",
    "scope": "Gestão fiscal dos entes; art. 16 depende da criação, expansão ou aperfeiçoamento de ação que aumente a despesa.",
    "validity": "Arts. 1º, § 1º, e 16 consultados no texto oficial vigente.",
    "verifiedAt": "2026-12-02",
    "verification": "Texto oficial de referência da base.",
    "nature": "Norma brasileira",
    "limitation": "Art. 17 não é acionado pelo simples fato de o contrato durar mais de dois exercícios. O protótipo não calcula impacto nem substitui o ordenador de despesa."
  },
  "L4320": {
    "id": "L4320",
    "title": "Lei nº 4.320/1964",
    "url": "https://www.planalto.gov.br/ccivil_03/leis/l4320.htm",
    "scope": "Execução orçamentária e financeira da despesa pública; arts. 60, 62 e 63.",
    "validity": "Dispositivos selecionados consultados no texto oficial vigente.",
    "verifiedAt": "2026-12-02",
    "verification": "Texto oficial de referência da base.",
    "nature": "Norma brasileira",
    "limitation": ""
  },
  "ANPD_GUIA": {
    "id": "ANPD_GUIA",
    "title": "ANPD — Guia de agentes de tratamento, versão 2.0 (abril/2022)",
    "url": "https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/Segunda_Versao_do_Guia_de_Agentes_de_Tratamento_retificada.pdf/@@display-file/file",
    "scope": "Orientação não vinculante; suboperadores, itens 65 a 69, pp. 19–21.",
    "validity": "Documento orientativo de 2022; não é regulamento.",
    "verifiedAt": "2026-12-02",
    "verification": "Guia orientativo, versão 2.0, item 67.",
    "nature": "Orientação institucional",
    "limitation": "Usado somente para o suboperador; regras posteriores sobre encarregado não são deduzidas deste guia."
  },
  "ANPD15": {
    "id": "ANPD15",
    "title": "Resolução CD/ANPD nº 15/2024",
    "url": "https://bibliotecadigital.mj.gov.br/bitstream/1/12879/2/RES_ANPD_2024_15.html",
    "scope": "Comunicação e registro de incidentes de segurança envolvendo dados pessoais.",
    "validity": "Em vigor desde a publicação; catálogo oficial da ANPD a indica como vigente.",
    "verifiedAt": "2026-12-02",
    "verification": "Resolução nº 15/2024, Anexo, arts. 4º–6º, 9º e 10.",
    "nature": "Norma brasileira",
    "limitation": "A consulta baseia-se no texto disponível no repositório oficial do Ministério da Justiça. A aplicação das condições e exceções exige exame da situação concreta do controlador."
  },
  "EU_MCC": {
    "id": "EU_MCC",
    "title": "Comissão Europeia — cláusulas-modelo contratuais de IA (2025)",
    "url": "https://public-buyers-community.ec.europa.eu/communities/procurement-ai/resources/updated-eu-ai-model-contractual-clauses",
    "scope": "Referência comparada de contratação de IA; sem força obrigatória por si só no Brasil.",
    "validity": "Página de 05/03/2025; arquivo High Risk disponibilizado em 2025.",
    "verifiedAt": "2026-12-02",
    "verification": "Cláusulas-modelo para sistemas de IA de alto risco, versão de 2025.",
    "nature": "Referência comparada",
    "limitation": "Não se aplica classificação europeia de risco automaticamente. Qualquer adaptação exige proporcionalidade e compatibilidade brasileira."
  },
  "TCU1752": {
    "id": "TCU1752",
    "title": "TCU — Acórdão nº 1.752/2025-Plenário",
    "url": "https://pesquisa.apps.tcu.gov.br/documento/acordao-completo/%2A/NUMACORDAO%253A1752%2520ANOACORDAO%253A2025%2520COLEGIADO%253A%2522Plen%25C3%25A1rio%2522/DTRELEVANCIA%2520desc%252C%2520NUMACORDAOINT%2520desc/0",
    "scope": "Caso Petrobras / SAP Ariba, Lei nº 13.303/2016; recomendação dirigida à Petrobras no item 9.3.",
    "validity": "Deliberação de 06/08/2025; usada como evidência institucional contextual.",
    "verifiedAt": "2026-12-02",
    "verification": "Referência institucional: ementa e item 9.3; consulta parcial.",
    "nature": "Evidência institucional",
    "limitation": "Referência contextual sobre dependência tecnológica e migração no caso Petrobras, submetido a regime jurídico distinto. A consulta parcial não abrange o inteiro teor ou os desdobramentos processuais. Não fundamenta obrigação normativa no protótipo."
  },
  "PL2338": {
    "id": "PL2338",
    "title": "Câmara dos Deputados — PL nº 2.338/2023",
    "url": "https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2487262",
    "scope": "Contexto legislativo; excluído das regras de obrigação.",
    "validity": "Proposição legislativa; situação registrada na base em 02/12/2026.",
    "verifiedAt": "2026-12-02",
    "verification": "Ficha de tramitação legislativa.",
    "nature": "Proposição legislativa",
    "limitation": "Não se trata o projeto como lei vigente; acompanhamento de alterações requer nova consulta."
  }
};
window.CGT_DATABASE = {
  "version": "2.0.0",
  "updatedAt": "02/12/2026",
  "scope": "Planejamento de novas contratações de TIC no SISP federal sob a Lei nº 14.133/2021. Aplicação dos modelos e da IN nº 94 condicionada às respostas.",
  "disclaimer": "O resultado identifica matérias contratuais a partir do escopo normativo incorporado ao protótipo. Não constitui parecer jurídico, certificação de conformidade ou declaração de regularidade da contratação. A revisão humana permanece necessária.",
  "releaseDate": "2026-12-02"
};