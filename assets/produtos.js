// LISTA DE PRODUTOS DA LOJA
// Cada produto é um bloco { ... } dentro dos colchetes. Enquanto a lista estiver vazia,
// a loja mostra o aviso "Em breve".
//
// Modelo de um produto (copie, tire as duas barras do começo de cada linha e preencha):
// {
//   nome: "Programa de notas",
//   categoria: "Programas",              // Programas, Ferramentas ou Serviços
//   descricao: "Passa as notas de um sistema para o outro sozinho.",
//   preco: "R$ 49,90",                   // ou "Sob consulta"
//   imagem: "assets/produtos/notas.jpg", // opcional
//   mensagem: "Oi Atos! Quero o Programa de notas."
// },
// link: opcional. Se tiver, o botão "Conhecer" abre o site do produto em vez do WhatsApp.
window.PRODUTOS = [
  {
    nome: "Mesa Pronta",
    categoria: "Programas",
    descricao: "Cardápio digital com QR Code na mesa. O cliente pede pelo celular, sem aplicativo, e o pedido chega na central do restaurante.",
    preco: "A partir de R$ 72,50/mês",
    imagem: "assets/produtos/mesa-pronta.jpg",
    link: "https://mesapronta-delta.vercel.app/",
    mensagem: "Oi Atos! Quero saber mais sobre o Mesa Pronta."
  }
];
