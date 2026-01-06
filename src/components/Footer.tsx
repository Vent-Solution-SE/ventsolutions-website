import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="py-10 px-6 border-t border-border">
      <div className="container max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <img src={logo} alt="VentSolution" className="h-7 w-auto" />
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} VentSolution. Alla rättigheter förbehållna.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
