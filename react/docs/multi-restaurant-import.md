# Import Multi-Restaurante -- Decisoes Arquiteturais (React)

## 1. Visao Geral

O frontend React agora suporta dois modos de importacao JSON:

| Modo | Endpoint | Payload raiz | Cria restaurantes? |
|---|---|---|---|
| Single-restaurant | `POST /api/restaurants/:id/import` | `{ "menus": [...] }` | Nao |
| Multi-restaurant | `POST /api/import` | `{ "restaurants": [...] }` | Sim |

Antes desta mudanca, existia apenas o modo single-restaurant. O usuario precisava selecionar um restaurante existente para importar menus. Agora, o modo multi-restaurant permite criar restaurantes, menus e itens em uma unica operacao.

A implementacao segue um principio central: **nenhuma funcionalidade existente foi quebrada**. O modo single-restaurant continua funcionando exatamente como antes. O modo multi-restaurant foi adicionado como camada paralela, sem alterar contratos existentes.

---

## 2. Arquitetura

O diagrama abaixo mostra o fluxo de dados para ambos os modos de importacao:

```
Usuario
  |
  v
AppSidebar ── link "/import" ──> FullImportPage (sem restaurantId)
                                       |
                                       v
                                  JsonImport (restaurantId=undefined)
                                       |
                                       |  isFullImport = true
                                       v
                                  useFullImport() hook
                                       |
                                       v
                                  importFullJson() ── POST /api/import
                                       |
                                       v
                                  Backend (cria restaurantes + menus + itens)
                                       |
                                       v
                                  ImportResult { restaurants_created, total, created, ... }
                                       |
                                       v
                                  ImportResults (exibe card "Restaurants" + tabela)
```

Para o modo single-restaurant (acesso via `/import/:restaurantId`):

```
ImportPage (restaurantId da URL)
  |
  v
JsonImport (restaurantId=42)
  |
  |  isFullImport = false
  v
useImport() hook
  |
  v
importJson(42, payload) ── POST /api/restaurants/42/import
  |
  v
ImportResult { total, created, existing, failed, items }
  |
  v
ImportResults (sem card "Restaurants", grid de 4 colunas)
```

A decisao-chave e que **um unico componente `JsonImport`** serve ambos os modos. A prop `restaurantId` (opcional) determina o comportamento. Isso evita duplicacao de logica de UI (textarea, upload de arquivo, validacao JSON, exibicao de resultados).

---

## 3. Arquivos Alterados

### 3.1. `src/types/api.ts` -- Campo opcional `restaurants_created`

**O que mudou:** Adicionado `restaurants_created?: number` na interface `ImportResult`.

```ts
export interface ImportResult {
  restaurants_created?: number  // apenas presente na resposta multi-restaurant
  total: number
  created: number
  existing: number
  failed: number
  items: ImportItemResult[]
}
```

**Por que:** O campo e opcional (`?`) porque o endpoint single-restaurant (`/api/restaurants/:id/import`) nao retorna esse campo. Manter a opcionalidade garante que o mesmo tipo TypeScript funcione para ambas as respostas sem necessidade de union types ou generics. Isso preserva compatibilidade retroativa -- nenhum componente existente que use `ImportResult` precisa ser alterado.

---

### 3.2. `src/lib/api.ts` -- Nova funcao `importFullJson`

**O que mudou:** Adicionada a funcao `importFullJson` ao lado da existente `importJson`.

```ts
// Existente -- import escopado a um restaurante
export const importJson = (restaurantId: number, payload: string) =>
  request<ImportResult>(`/restaurants/${restaurantId}/import`, {
    method: "POST",
    body: payload,
  })

// Nova -- import global, sem contexto de restaurante
export const importFullJson = (payload: string) =>
  request<ImportResult>("/import", {
    method: "POST",
    body: payload,
  })
```

**Por que duas funcoes separadas em vez de uma so com `restaurantId` opcional:**

- Cada funcao tem uma assinatura clara e sem ambiguidade. `importJson` exige `restaurantId`; `importFullJson` nao aceita.
- Evita construcao condicional de URL (`if (restaurantId) ... else ...`) dentro de uma unica funcao.
- Se a API evoluir (ex: headers diferentes, payloads diferentes), cada funcao pode divergir independentemente sem afetar a outra.

---

### 3.3. `src/hooks/use-import.ts` -- Novo hook `useFullImport`

**O que mudou:** Adicionado `useFullImport` ao lado do existente `useImport`.

```ts
export function useImport() {
  return useMutation({
    mutationFn: ({ restaurantId, payload }) => importJson(restaurantId, payload),
  })
}

export function useFullImport() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ payload }) => importFullJson(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["restaurants"] })
    },
  })
}
```

**Por que dois hooks separados:**

- **Tipagem limpa.** `useImport` espera `{ restaurantId: number, payload: string }`. `useFullImport` espera apenas `{ payload: string }`. Um hook unico com `restaurantId?` fororcaria verificacoes de tipo em runtime.
- **Invalidacao seletiva de cache.** `useFullImport` invalida a query `["restaurants"]` no `onSuccess` porque cria novos restaurantes -- a sidebar precisa recarregar. `useImport` nao invalida essa query porque nao cria restaurantes, apenas itens dentro de um restaurante existente.
- **Principio da responsabilidade unica.** Cada hook encapsula um fluxo completo (chamada API + efeitos colaterais).

---

### 3.4. `src/components/import/JsonImport.tsx` -- Prop `restaurantId` tornou-se opcional

**O que mudou:** A interface `Props` agora define `restaurantId?: number` (era obrigatorio). O componente usa um boolean derivado `isFullImport` para controlar todo o comportamento condicional.

**Decisoes detalhadas:**

| Aspecto | Decisao | Justificativa |
|---|---|---|
| `restaurantId?: number` | Prop opcional | Quando `undefined`, o componente opera no modo full-import. Sem necessidade de prop separada `mode`. |
| `isFullImport = restaurantId == null` | Um unico boolean | Toda logica condicional deriva deste valor. Evita verificacoes repetidas de `restaurantId` pelo componente. |
| Dois sample JSONs como constantes de modulo | `singleSampleJson` / `fullSampleJson` fora do componente | Constantes de modulo nao sao recriadas a cada render. `fullSampleJson` usa `"dishes"` em um restaurante para demonstrar o alias aceito pelo backend. |
| Mutation selecionada por `isFullImport` | `if (isFullImport) fullImportMutation.mutateAsync(...)` | Despacha para o hook correto sem expor essa logica ao componente pai. |
| Toast dinamico | Prepend de "X restaurants" quando `restaurants_created` existe | O usuario recebe feedback contextual. No modo single, ve apenas "4 created, 1 existing". No modo multi, ve "2 restaurants, 4 created, 1 existing". |
| `isPending` | Le do mutation correto baseado em `isFullImport` | O botao "Import" desabilita corretamente independente do modo. |
| Placeholder do textarea | `'{"restaurants": [...]}'` ou `'{"menus": [...]}'` | Orienta o usuario sobre o formato esperado sem necessidade de documentacao externa. |

---

### 3.5. `src/components/import/ImportResults.tsx` -- Card condicional "Restaurants"

**O que mudou:** O grid de cards de estatisticas agora exibe condicionalmente um card "Restaurants" quando `restaurants_created` esta presente na resposta.

**Decisoes detalhadas:**

- **Verificacao `!= null` em vez de truthy check.** O codigo usa `result.restaurants_created != null` (e nao `result.restaurants_created`). Isso garante que o card aparece mesmo quando o valor e `0` -- cenario valido em reimportacao onde todos os restaurantes ja existiam. Uma verificacao truthy (`if (result.restaurants_created)`) esconderia o card quando o valor fosse `0`, ocultando informacao util.
- **Grid adaptavel.** O grid muda de `sm:grid-cols-4` para `sm:grid-cols-5` quando o card extra esta presente. Isso e feito com template string condicional na classe CSS.
- **Cor diferenciada.** O card "Restaurants" usa `text-blue-600`, diferenciando-o visualmente dos cards de itens (verde para created, muted para existing, vermelho para failed). Isso sinaliza que restaurantes sao uma entidade de nivel superior, nao itens de menu.

---

### 3.6. `src/App.tsx` -- Nova rota `/import`

**O que mudou:** Adicionada a rota `/import` apontando para `FullImportPage`.

```tsx
<Route path="/import" element={<FullImportPage />} />
<Route path="/import/:restaurantId" element={<ImportPage />} />
```

**Por que a rota estatica vem antes da dinamica:** React Router avalia rotas em ordem. Se `/import/:restaurantId` viesse primeiro, a URL `/import` seria capturada com `restaurantId = undefined` (match parcial). Colocando a rota estatica primeiro, `/import` e resolvido exatamente, e `/import/42` e resolvido pelo parametro dinamico.

**Por que duas pages separadas (`FullImportPage` vs `ImportPage`):** Cada page tem heading e descricao diferentes. `FullImportPage` diz "Import restaurants, menus, and menu items". `ImportPage` diz "Import menus and menu items". Manter pages separadas evita condicionais em componentes de pagina, que devem ser finos (thin wrappers).

---

### 3.7. `src/pages/FullImportPage.tsx` -- Nova pagina

**O que mudou:** Pagina criada do zero.

```tsx
export function FullImportPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Import JSON</h1>
      <p className="text-sm text-muted-foreground">
        Import restaurants, menus, and menu items from a JSON file.
      </p>
      <JsonImport />
    </div>
  )
}
```

**Por que:** Segue o padrao thin wrapper -- a pagina define apenas heading e descricao, delegando toda a logica para `JsonImport`. Renderiza `<JsonImport />` sem `restaurantId`, o que ativa automaticamente o modo full-import. Nao precisa de hooks, estado ou logica propria.

---

### 3.8. `src/components/layout/AppSidebar.tsx` -- Link unico "Import JSON"

**O que mudou:** A sidebar agora tem um unico link "Import JSON" em "Actions", apontando para `/import`. Anteriormente havia um link de import especifico por restaurante que so aparecia quando um restaurante estava selecionado.

**Por que um link unico:** Ter dois links de import na sidebar (um global, um por restaurante) geraria confusao. O usuario nao saberia qual usar. Com um unico link para `/import`, o fluxo e claro: o usuario sempre acessa a mesma pagina de import. O import por restaurante (`/import/:restaurantId`) ainda existe e pode ser acessado programaticamente ou por navegacao direta.

---

## 4. Fluxo de Dados

Passo a passo do que acontece quando o usuario importa um JSON multi-restaurante:

1. **Navegacao.** O usuario clica em "Import JSON" na sidebar. O React Router resolve `/import` para `FullImportPage`.

2. **Renderizacao.** `FullImportPage` renderiza `<JsonImport />` sem `restaurantId`. O componente inicializa `isFullImport = true`.

3. **Entrada de dados.** O usuario cola ou faz upload de JSON no formato `{ "restaurants": [...] }`. O placeholder `'{"restaurants": [...]}'` indica o formato esperado. O botao "Load Sample" carrega `fullSampleJson` com dois restaurantes de exemplo.

4. **Validacao client-side.** Ao clicar "Import", o componente verifica se o textarea nao esta vazio e tenta `JSON.parse()`. Se o JSON for invalido, exibe um toast de erro e aborta.

5. **Chamada API.** O componente chama `fullImportMutation.mutateAsync({ payload: jsonText })`, que executa `importFullJson(payload)`, que faz `POST /api/import` com o JSON como body.

6. **Processamento backend.** O backend cria restaurantes, menus e itens. Deduplica itens pelo nome. Aceita `"dishes"` como alias de `"menu_items"`. Preenche descricoes ausentes com valor padrao.

7. **Resposta.** O backend retorna `{ data: { restaurants_created: 2, total: 5, created: 4, existing: 1, failed: 0, items: [...] } }`.

8. **Unwrap da resposta.** A funcao `request<T>` em `api.ts` extrai `json.data` automaticamente (padrao `{ data: ... }` da API).

9. **Invalidacao de cache.** O callback `onSuccess` de `useFullImport` invalida a query `["restaurants"]`, fazendo a sidebar recarregar a lista de restaurantes com os novos criados.

10. **Toast de sucesso.** O componente monta a mensagem: `"Import complete: 2 restaurants, 4 created, 1 existing"`. O numero de restaurantes so aparece quando `restaurants_created` esta presente.

11. **Exibicao de resultados.** `ImportResults` recebe o `ImportResult`. Detecta `restaurants_created != null` e exibe o card azul "Restaurants" com valor `2`. O grid expande para 5 colunas. A tabela lista cada item com seu status (created/existing/failed).

---

## 5. Compatibilidade

O import single-restaurant **nao foi alterado**. Evidencias:

- **Tipo `ImportResult`:** O campo `restaurants_created` e opcional (`?`). Componentes existentes que nao leem esse campo continuam funcionando.
- **Funcao `importJson`:** Assinatura identica. Nenhum parametro adicionado ou removido.
- **Hook `useImport`:** Codigo identico ao anterior. Nao invalida `["restaurants"]` porque nao cria restaurantes.
- **Componente `JsonImport`:** Quando recebe `restaurantId` (como `ImportPage` faz), se comporta exatamente como antes -- usa `useImport`, mostra `singleSampleJson`, placeholder `'{"menus": [...]}'`.
- **Componente `ImportResults`:** Quando `restaurants_created` e `undefined` (resposta single-restaurant), o card "Restaurants" nao aparece e o grid permanece com 4 colunas.
- **Rota `/import/:restaurantId`:** Continua existindo e resolvendo para `ImportPage`, que passa `restaurantId` para `JsonImport`.

A unica mudanca visivel para o usuario no fluxo single-restaurant e o link da sidebar: antes apontava para import especifico do restaurante, agora aponta para `/import` (global). O import por restaurante ainda e acessivel via URL direta (`/import/42`).
