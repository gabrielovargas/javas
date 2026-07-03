biblioteca={
    livros:[livro0={titulo:"harry potter1",autor:"carlos",anoPublicacao:1998},
        livro1={titulo:"harry potter2",autor:"maria",anoPublicacao:2046},
        livro2={titulo:"harry potter3",autor:"pedro",anoPublicacao:2010},
        livro3={titulo:"harry potter4",autor:"jonas",anoPublicacao:2002},
        livro4={titulo:"harry potter5",autor:"ferre",anoPublicacao:2017},
        livro5={titulo:"harry potter6",autor:"ades",anoPublicacao:2011}
    ],
    separar:function () {
        for(let i=0;i<this.livros.length;i++){
            if(this.livros[i].anoPublicacao>2010){
                console.log(this.livros[i].titulo)
            }
        }
    }
}
biblioteca.separar()