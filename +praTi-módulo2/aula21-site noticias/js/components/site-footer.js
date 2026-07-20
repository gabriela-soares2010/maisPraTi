class SiteFooter extends HTMLElement{
    connectedCallback(){
        this.innerHTML=
        `  <footer class="rodape">
        <div class="coluna">
            <strong>O Profeta Diário</strong>
            <p>Alta credibilidade, dirigido por Alvus Dumbledore</p>
        </div>
        <div class="coluna">
            <h4>Editoriais</h4>
            <a href="">Últimas</a>
            <a href="">Quadribol</a>
            <a href="">Política</a>
            <a href="">Hogwarts</a>
        </div>
        <div class="coluna">
            <h4>Privacidade</h4>
            <a href="">Termos de uso</a>
            <a href="">Institucional</a>
            <a href="">Quem somos</a>
            <a href="">Contato</a>
        </div>
    </footer>`
    }
}

customElements.define('site-footer', SiteFooter)