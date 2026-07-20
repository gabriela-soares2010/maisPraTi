class SiteHeader extends HTMLElement{
    connectedCallback(){
        this.innerHTML=

         `    <header class="cabecalho">
                  <div class="logo">O Profeta Diário </div>
                  <nav class="navegacao">
                       <a href="#">Últimas Notícias</a>
                       <a href="#">Quadribol</a>
                       <a href="#">Política</a>
                       <a href="#">Hogwarts</a>
                 </nav>
             </header>`
        }
    }

    customElements.define('site-header', SiteHeader)