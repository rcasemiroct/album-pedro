# Álbum da Copa 2026 do Pedro — V2

App de bolso para controlar as **980 figurinhas** do álbum da Copa 2026: o que o Pedro tem, o que falta e as repetidas para trocar.

É um **único arquivo** (`pedro-album.html`) com HTML, CSS e JavaScript puro. **Não precisa de internet, App Store, conta ou instalação.** Depois de aberto uma vez, funciona offline e salva tudo sozinho neste aparelho.

> 💾 **Importante:** os dados ficam guardados **só neste navegador, neste aparelho**. Antes de trocar de iPad/celular, **faça um backup** (instruções abaixo).

---

## 📲 Como abrir no iPad

1. Salve o arquivo `pedro-album.html` no iPad (ex.: no app **Arquivos**, em **iCloud Drive** ou enviado por AirDrop/e-mail).
2. Toque no arquivo. Ele abre no **Safari** (ou no navegador padrão).
3. Pronto! Já dá para usar. Tudo que o Pedro marcar fica salvo automaticamente.

> Se ao abrir aparecer só código, toque em **Compartilhar → Abrir no Safari**, ou abra o Safari e arraste o arquivo para a barra de endereço.

## ⭐ Como salvar na Tela de Início (vira um "app")

Assim o Pedro abre com um toque, igual a um aplicativo:

1. Abra o `pedro-album.html` no **Safari**.
2. Toque no botão **Compartilhar** (quadrado com a seta para cima).
3. Escolha **Adicionar à Tela de Início**.
4. Dê o nome **Álbum do Pedro** e toque em **Adicionar**.

Vai aparecer um ícone na tela inicial. Ele abre o álbum em tela cheia e continua salvando os dados normalmente.

---

## 🔐 Como fazer backup

Os dados ficam só neste aparelho, então **faça backup de vez em quando** (e sempre antes de zerar ou trocar de aparelho).

1. Na seção **🔐 Backup e restauração**, toque em **Gerar backup (texto)**.
2. Aparece uma caixa com o texto do backup.
3. Toque em **Copiar backup**.
   - Se o Safari não deixar copiar sozinho, ele mostra o texto numa caixa: **selecione tudo e use Copiar** manualmente.
4. **Cole esse texto no app Notas (Apple Notes)** e guarde. Pronto, está salvo.

Também dá para tocar em **Baixar arquivo JSON** para salvar um arquivo `.json` (no iPad, se não baixar, use o backup em texto — funciona sempre).

> O backup é **leve** e guarda só o progresso (tenho, repetidas, favoritas, notas). Ele **não inclui foto**.

## ♻️ Como restaurar backup

### Restaurar colando o texto
1. Copie o texto do backup que você guardou no Notas.
2. Na seção **🔐 Backup e restauração**, cole no campo **Restaurar colando o texto do backup**.
3. Toque em **Restaurar backup**.

### Restaurar de um arquivo
1. Toque em **Importar arquivo JSON**.
2. Escolha o arquivo `.json` do backup.

> Funciona com backups antigos do app anterior **e** com os novos. Se restaurar por engano, use **↩️ Desfazer última ação** logo em seguida.

---

## 📦 Como usar o Modo Pacotinho

Para registrar um pacotinho inteiro de uma vez:

1. Vá na seção **📦 Modo Pacotinho**.
2. Digite ou cole os códigos. Vários formatos funcionam:
   - `BRA5, BRA 7, FRA12`
   - `BRA: 5, 7, 19`
   - `FWC: 1, 3, 4`
   - `FWC1 FWC3 FWC4`
   - `POR 16`
   - O app entende sozinho: `BRA 5` vira `BRA5`, `FWC 3` vira `FWC3`.
3. Toque em **Processar pacotinho**.

O app então:
- Marca como **tenho** as figurinhas novas.
- Soma **+1 em repetidas** nas que o Pedro já tinha.
- Mostra um resumo: **novas encontradas**, **repetidas adicionadas** e **códigos não reconhecidos**.

> Errou? Toque em **↩️ Desfazer última ação**.

---

## 🤝 Como usar o Comparador de Trocas

Para comparar o álbum do Pedro com o de um amigo:

1. Vá na seção **🤝 Comparador de Trocas**.
2. No campo **"Figurinhas que o amigo PRECISA"**, coloque os códigos que o amigo está procurando.
3. No campo **"Figurinhas que o amigo TEM para oferecer"**, coloque os códigos que o amigo tem sobrando.
4. Toque em **Comparar trocas**.

O app mostra:
- **Repetidas do Pedro** que servem para o amigo.
- Figurinhas do amigo que **faltam para o Pedro**.
- Uma **troca sugerida** (pareada).
- Códigos não reconhecidos.

Toque em **Copiar mensagem do WhatsApp** para mandar uma mensagem pronta para o amigo.

---

## 🧒 Dicas de uso

- **Marcar / Tenho:** toque no botão da figurinha para marcar que o Pedro já tem.
- **Repetidas:** use os botões **+** e **−** para contar quantas repetidas tem para trocar.
- **Favorita:** toque na ⭐ da figurinha.
- **Filtros:** Todas, Tenho, Faltam, Repetidas, Especiais, Favoritas.
- **Busca:** procure por código, país ou tipo.
- **Modo rápido (⚡):** mostra tudo compacto, ótimo para marcar muitas de uma vez.
- **Mapa do Álbum:** mostra as seleções com menos figurinhas primeiro. Toque numa linha para ver o que falta naquela seleção.
- **Copiar listas:** botões para copiar **faltantes**, **repetidas** e **resumo completo**, já agrupados por seleção.

## 🛟 Segurança contra perder dados

- Antes de **Zerar**, o app pede confirmação.
- O botão **↩️ Desfazer última ação** desfaz: processar pacotinho, marcar visíveis, zerar e restaurar backup.
- O app mostra a **data da última alteração**.
- Mesmo assim: **faça backup no Notas com frequência.** É a forma mais segura de não perder o progresso. 🏆
