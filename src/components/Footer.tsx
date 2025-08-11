const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-background border-t-2 border-primary">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo Section */}
          <div className="text-center md:text-left">
            <img 
              src="/src/assets/images/logo.png" 
              alt="Nut Cravings Logo - Premium Dried Fruits" 
              className="h-10 w-auto mx-auto md:mx-0 mb-4"
            />
            <p className="text-sm text-muted-foreground">
              Premium dried fruits and nuts for healthy living.
            </p>
          </div>

          {/* Product Image */}
          <div className="text-center">
            <img 
              src="/src/assets/images/hero-product.jpg" 
              alt="Nut Cravings Dried Apples" 
              className="h-20 w-auto mx-auto rounded-2xl shadow-card hover-lift"
            />
          </div>

          {/* Links Section */}
          <div className="text-center md:text-right space-y-3">
            <div className="flex flex-col space-y-2">
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                Shop on Amazon
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
                Contact Us
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Nut Cravings. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Hand-picked by farmers around the world • Naturally processed • Family-sized portions
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;