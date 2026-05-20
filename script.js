let totalVal = 0; let totalItems = 0;
let clienteNome = ""; let clienteTelefone = ""; let clienteEndereco = "";

function salvarCliente() {
    const nome = document.getElementById('login-nome').value.trim();
    const telefone = document.getElementById('login-telefone').value.trim();
    const endereco = document.getElementById('login-endereco').value.trim();

    if (nome === "" || telefone === "" || endereco === "") {
        alert("⚠️ Por favor, preencha todos os campos para continuar!");
        return;
    }

    clienteNome = nome;
    clienteTelefone = telefone;
    clienteEndereco = endereco;

    document.getElementById('tela-login').style.display = 'none';
    document.getElementById('conteudo-cardapio').style.display = 'block';
}

function update() {
    const bar = document.getElementById('cart-bar');
    if (totalItems > 0) {
        bar.style.display = 'flex';
        document.getElementById('total').innerText = "R$ " + totalVal.toFixed(2).replace('.', ',');
        document.getElementById('count').innerText = totalItems + (totalItems === 1 ? " item" : " itens");
    } else { bar.style.display = 'none'; totalVal = 0; totalItems = 0; }
}

function add(p) { totalVal += p; totalItems++; update(); }
function remove(p) { if (totalItems > 0) { totalVal -= p; totalItems--; update(); } }

function switchTab(id, btn) {
    document.querySelectorAll('.product-section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    btn.classList.add('active');
}

function abrirPagamento() {
    document.getElementById('modal-total-value').innerText = document.getElementById('total').innerText;
    document.getElementById('modal-pagamento').style.display = 'flex';
    gerenciarOpcoes();
}

function fecharPagamento() { document.getElementById('modal-pagamento').style.display = 'none'; }

function gerenciarOpcoes() {
    const principal = document.getElementById('metodo-principal').value;
    const formaEntrega = document.getElementById('forma-entrega').value;
    const areaEntrega = document.getElementById('area-entrega');
    const areaTroco = document.getElementById('area-troco');

    areaEntrega.style.display = (principal === 'pagar-na-entrega') ? 'block' : 'none';

    if (principal === 'Dinheiro' || (principal === 'pagar-na-entrega' && formaEntrega === 'Dinheiro na Entrega')) {
        areaTroco.style.display = 'block';
    } else {
        areaTroco.style.display = 'none';
    }
}

function confirmarPedido() {
    const principal = document.getElementById('metodo-principal').value;
    const entrega = document.getElementById('forma-entrega').value;
    const troco = document.getElementById('valor-troco').value;
    
    let formaFinal = principal === 'pagar-na-entrega' ? entrega : principal;
    
    // 1. Monta o texto do pedido formatado
    let msg = `✅ *NOVO PEDIDO - VL BATATA GOURMET*\n\n`;
    msg += `👤 *Cliente:* ${clienteNome}\n`;
    msg += `📞 *WhatsApp:* ${clienteTelefone}\n`;
    msg += `📍 *Entrega:* ${clienteEndereco}\n\n`;
    msg += `💰 *Total:* ${document.getElementById('total').innerText}\n`;
    msg += `💳 *Forma de Pagamento:* ${formaFinal}`;
    
    if (troco && (principal === 'Dinheiro' || (principal === 'pagar-na-entrega' && entrega === 'Dinheiro na Entrega'))) {
        msg += `\n💵 *Troco para:* R$ ${troco}`;
    }

    // 2. ADICIONE SEU NÚMERO DE WHATSAPP AQUI ABAIXO:
    // Insira o código do país (55), o DDD e o número completo (tudo junto, sem espaços ou traços).
    // Exemplo: "5565981236907"
    const seuNumeroWhatsapp = "55XXXXXXXXXXX"; 

    // 3. Converte o texto para o formato que a internet entende
    const msgFormatada = encodeURIComponent(msg);
    
    // 4. Cria o link que abre o WhatsApp diretamente na conversa com você
    const linkWhatsapp = `https://api.whatsapp.com/send?phone=${seuNumeroWhatsapp}&text=${msgFormatada}`;
    
    // 5. Abre o link na tela do cliente
    window.open(linkWhatsapp, '_blank');
    
    // 6. Atualiza a página para limpar o carrinho antigo
    location.reload();
}