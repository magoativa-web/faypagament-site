# FayPagament — Site institucional e comercial

Site separado do gestor FayPagament. **Não altera nem interfere no projeto do gestor.**

## O que é

Site que apresenta o serviço (institucional) e vende as assinaturas (comercial), usando as
mesmas cores e a **logo oficial** do gestor: verde esmeralda `#10b981`, dourado `#e9b964` e
fundo escuro `#08110d`.

## Valores e URL (obtidos do gestor)

Fonte: `https://faypagament.site/meu-plano`

| Plano | Valor | Acesso |
|---|---|---|
| Mensal | R$ 40,00 | 1 mês |
| Trimestral | R$ 110,00 | 3 meses |
| Semestral | R$ 190,00 | 6 meses |
| Anual | R$ 320,00 | 12 meses (melhor economia) |

URL base do gestor: `https://faypagament.site`

## Onde editar (arquivo `src/config.ts`)

Tudo que pode mudar está concentrado nesse arquivo:

| Item | O que editar |
|---|---|
| URL do gestor | `GESTOR_URL` — usada nos botões **Entrar**, **Cadastro**, nos 4 planos e no **Meu Plano** |
| Valores dos planos | `PLANOS` → campo `preco` de Mensal, Trimestral, Semestral e Anual |
| Textos/períodos | `PLANOS` → `periodo`, `detalhe`, `economia`, `beneficios` |
| Plano em destaque | `destaque: true` no plano desejado (hoje: Anual) |
| WhatsApp/email comercial | `CONTATO` |
| Mostrar botão de contato | `MOSTRAR_CONTATO` |

> Ao mudar `GESTOR_URL`, todos os links (Entrar, Cadastro, planos e Meu Plano) são
> atualizados automaticamente.

## Rodar localmente

```bash
npm install
npm run dev
```

## Gerar para publicação

```bash
npm run build
```

O resultado fica em `dist/`. Publique esse conteúdo em qualquer hospedagem estática
(Vercel, Netlify, Cloudflare Pages etc.).

## Estrutura

- `src/config.ts` — valores, URL do gestor e textos editáveis
- `src/Logo.tsx` — logo oficial do FayPagament (extraída do gestor)
- `src/App.tsx` — seções do site (cabeçalho, hero, serviço, recursos, como funciona, planos, meu plano, FAQ, CTA, rodapé)
- `src/index.css` — design system com as cores do gestor
- `index.html` — SEO e fontes
