# 🎁 Amigo Secreto

![Banner](assets/amigo-secreto.png)

## Descrição
O **Amigo Secreto** é uma aplicação web interativa que permite:
- Criar listas de amigos.
- Realizar sorteios de forma justa.
- Evitar que alguém tire a si mesmo.
- Compartilhar o resultado individual via link ou QR Code.

Ideal para festas, eventos ou brincadeiras online!

---

## Funcionalidades
- ✅ Adicionar e remover amigos da lista.
- ✅ Visualizar total de amigos cadastrados.
- ✅ Sortear um amigo secreto individualmente.
- ✅ Sortear todos os amigos em pares sem repetições.
- ✅ Gerar links únicos e QR Codes para cada participante.
- ✅ Design responsivo para desktops e dispositivos móveis.

---

## Tecnologias Utilizadas
- **HTML5** e **CSS3** para estrutura e estilo.
- **JavaScript** para lógica de sorteio e geração de QR Codes.
- [QRCode.js](https://davidshimjs.github.io/qrcodejs/) para gerar QR Codes dinâmicos.
- URL Query Params para compartilhamento seguro dos resultados.

---

## Demonstração do Uso

### 1. Adicionar amigos
Digite os nomes e clique em **Adicionar**.  
![Adicionar amigos](assets/exemplo-add.png)

### 2. Sortear um amigo
Clique em **Sortear amigo** para sortear individualmente.  
![Sortear amigo](assets/exemplo-sortear.png)

### 3. Sortear todos com QR Codes
Clique em **Sortear todos** para gerar pares com links e QR Codes. Cada participante escaneia ou clica no link para ver seu amigo secreto.  
![QR Codes](assets/exemplo-qrcode.png)

---

## Estrutura do Projeto
/AmigoSecreto
│
├─ index.html # Estrutura da página
├─ style.css # Estilos visuais
├─ app.js # Lógica de adição, sorteio e QR Codes
└─ assets/ # Imagens, ícones e banners


---

## Como Executar
1. Clone o repositório:  
   ```bash
   git clone https://github.com/seu-usuario/amigo-secreto.git
2. Abra o arquivo index.html em qualquer navegador moderno.
3. Adicione amigos e utilize os botões para sortear e gerar QR Codes.

---

## Contribuindo
1. Faça um fork do projeto.
2. Crie uma branch:
    ```bash
    git checkout -b minha-feature
3. Faça commits claros:
    ```bash
    git commit -m "Descrição da feature"
4. Abra um Pull Request.

---

## Licença 
MIT License © 2025

---

## Observações
- O projeto não exige banco de dados; os resultados individuais são compartilhados por links e QR Codes.

- Responsivo: funciona em celulares, tablets e desktops.