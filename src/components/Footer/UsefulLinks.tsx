// A ideia aqui é abrir um modal com as informações relevantes para o usuário sobre e não redirecionar para outra página externa. Se redirecionarmos para uma página externa, o usuário poderá sair da página e perder a chance de comprar o produto.

const UsefulLinks = () => {
  return (
    <div className="flex flex-col md:flex-row justify-center gap-4 text-xs underline text-gray-400">
      {/* Contact
Terms
Privacy
Shipping
Disclaimer
Report Spam
Return Policy */}
      {/* No caso, não vamos abrir uma página e sim um modal */}
      <a href="https://helloipanema.com/contact/">Contact</a>
      <a href="https://helloipanema.com/terms/">Terms</a>
      <a href="https://helloipanema.com/privacy/">Privacy</a>
      <a href="https://helloipanema.com/shipping/">Shipping</a>
      <a href="https://helloipanema.com/disclaimer/">Disclaimer</a>
      <a href="https://helloipanema.com/report-spam/">Report Spam</a>
      <a href="https://helloipanema.com/return-policy/">Return Policy</a>
      {/* <a href="#">Sitemap</a> */}
    </div>
  );
};

export default UsefulLinks;
