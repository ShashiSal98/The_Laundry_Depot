const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-8 px-4">
      <div className="container mx-auto text-center">
        <p className="text-sm opacity-90">
          © {new Date().getFullYear()} The Laundry Depot. All rights reserved.
        </p>
        <p className="text-sm opacity-75 mt-2">
          262 Attidiya Rd, Dehiwala-Mount Lavinia | +94 77 301 3725
        </p>
      </div>
    </footer>
  );
};

export default Footer;
