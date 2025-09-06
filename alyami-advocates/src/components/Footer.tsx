const Footer = () => {
  return (
    <footer className="bg-brand-dark-brown text-brand-beige py-8">
      <div className="container mx-auto px-6 text-center">
        <p>&copy; {new Date().getFullYear()} ALI ALYAMI Advocates & Legal Consultants. All Rights Reserved.</p>
        <p className="mt-2">Built by Salman</p>
      </div>
    </footer>
  );
};

export default Footer;
