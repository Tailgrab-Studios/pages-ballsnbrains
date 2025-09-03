// A ideia aqui é abrir um modal com as informações relevantes para o usuário sobre e não redirecionar para outra página externa. Se redirecionarmos para uma página externa, o usuário poderá sair da página e perder a chance de comprar o produto.

const UsefulLinks = () => {
    return (
        <div className="flex justify-center gap-4 text-xs underline">
            {/* Contact
Terms
Privacy
Shipping
Disclaimer
Report Spam
Return Policy */}
            {/* No caso, não vamos abrir uma página e sim um modal */}
            <a href="#">Contact</a>
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Shipping</a>
            <a href="#">Disclaimer</a>
            <a href="#">Report Spam</a>
            <a href="#">Return Policy</a>
            {/* <a href="#">Sitemap</a> */}
        </div>
    )
}

export default UsefulLinks