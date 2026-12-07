/**
 * CONFIGURAÇÃO DO SITE — edite livremente.
 * Valores e URL obtidos do gestor FayPagament (faypagament.site/meu-plano).
 */

/** URL base do gestor FayPagament. */
export const GESTOR_URL = 'https://faypagament.site'

/** Links dos botões do topo e das seções. */
export const LINKS = {
  entrar: `${GESTOR_URL}/login`,
  cadastro: `${GESTOR_URL}/cadastro`,
  meuPlano: `${GESTOR_URL}/meu-plano`,
}

/** Contato / WhatsApp comercial (opcional — configure depois). */
export const CONTATO = {
  whatsapp: 'https://wa.me/5500000000000',
  email: 'contato@faypagament.com.br',
}

export interface Plano {
  id: 'mensal' | 'trimestral' | 'semestral' | 'anual'
  nome: string
  /** Preço em reais — obtido do Meu Plano do gestor. */
  preco: number
  periodo: string
  /** Texto de acesso exibido abaixo do nome. */
  detalhe: string
  /** Economia em relação a pagar mensalmente (visual). */
  economia?: string
  destaque?: boolean
  beneficios: string[]
}

/** Valores e benefícios de cada plano — Mesmos do gestor. */
export const PLANOS: Plano[] = [
  {
    id: 'mensal',
    nome: 'Mensal',
    preco: 40,
    periodo: 'por 1 mês',
    detalhe: 'Acesso por 1 mês',
    beneficios: [
      'Gestão de clientes e contratos',
      'Parcelas e cobranças',
      'WhatsApp automatizado',
      'Relatórios e financeiro',
      '1 usuário',
    ],
  },
  {
    id: 'trimestral',
    nome: 'Trimestral',
    preco: 110,
    periodo: 'por 3 meses',
    detalhe: 'Acesso por 3 meses',
    economia: 'Economize 8%',
    beneficios: [
      'Tudo do plano Mensal',
      'Até 3 usuários',
      'Lembretes automáticos personalizados',
      'Suporte prioritário',
    ],
  },
  {
    id: 'semestral',
    nome: 'Semestral',
    preco: 190,
    periodo: 'por 6 meses',
    detalhe: 'Acesso por 6 meses',
    economia: 'Economize 21%',
    beneficios: [
      'Tudo do plano Trimestral',
      'Até 5 usuários',
      'Relatórios avançados',
      'Integração WhatsApp completa',
    ],
  },
  {
    id: 'anual',
    nome: 'Anual',
    preco: 320,
    periodo: 'por 1 ano',
    detalhe: 'Acesso por 12 meses',
    economia: 'Economize 33%',
    destaque: true,
    beneficios: [
      'Tudo do plano Semestral',
      'Usuários ilimitados',
      'Revenda e subcontas',
      'Suporte VIP',
    ],
  },
]

/** Mostrar ou não a seção de contato/WhatsApp comercial. */
export const MOSTRAR_CONTATO = true