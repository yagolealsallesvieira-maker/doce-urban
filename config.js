// ===== CONFIG: edite aqui =====
const CONFIG={
  whatsapp:"",            // ex.: "+55 (18) 99697-6626" (DDI+DDD+número)
  instagram:"doceurban.br",
  horarios:"Definir os horários de atendimento",
  local:"Definir a localização",
  categorias:{pote:"Bolos no pote",trufa:"Trufas e docinhos",bolo:"Bolos e sobremesas"},
  cores:{pote:"#b3122a",trufa:"#8a1230",bolo:"#e58a9d"},
  // price: número (ex.: 12.5) ou null. sizes: [{n:"Pequeno",price:null}]
  produtos:[
    {id:1,cat:"pote",name:"Chocolate Belga",desc:"Bolo no pote com chocolate belga.",price:null,sizes:[]},img:"imagens/chocolate-belga.jpeg"},
    {id:2,cat:"pote",name:"Prestígio",desc:"Bolo no pote sabor prestígio.",price:null,sizes:[]},
    {id:3,cat:"pote",name:"Ninho com Morango",desc:"Bolo no pote de leite ninho com morango.",price:null,sizes:[]},
    {id:4,cat:"pote",name:"Maracujá Trufado",desc:"Bolo no pote de maracujá trufado.",price:null,sizes:[]},
    ...["Ninho","Prestígio","Chocolate Belga","Maracujá Trufado","Cereja ao Licor","Amarula","Limão","Morango"].map((n,i)=>({id:10+i,cat:"trufa",name:n,desc:"Trufa artesanal sabor "+n.toLowerCase()+".",price:null,sizes:[]})),
    {id:30,cat:"bolo",name:"Red Velvet",desc:"Bolo red velvet.",price:null,sizes:[]},
    {id:31,cat:"bolo",name:"Tortas",desc:"Tortas sob encomenda.",price:null,sizes:[]},
    {id:32,cat:"bolo",name:"Sobremesas especiais",desc:"Sobremesas especiais sob encomenda.",price:null,sizes:[]}
  ]
};
// ===============================
