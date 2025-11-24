// Certificados
// https://transparencyreport.google.com/safe-browsing/search?url=https:%2F%2Fhelloipanema.com%2F
// SSL https://www.sslshopper.com/ssl-checker.html#hostname=https://helloipanema.com/

const Certificates = () => {
  return (
    <div className="flex justify-center gap-4 text-xs underline text-gray-400">
      <a href="https://transparencyreport.google.com/safe-browsing/search?url=https:%2F%2Fhelloipanema.com%2F">
        🔒 Secure Checkout
      </a>
      <a href="https://www.sslshopper.com/ssl-checker.html#hostname=https://helloipanema.com/">
        SSL Encrypted
      </a>
    </div>

    // Fazer uma copy para essa questão tbm de certificados "Sim, você está seguro nesse site, você deseja verificar no google e ssl... algo nesse sentido"
  );
};

export default Certificates;
