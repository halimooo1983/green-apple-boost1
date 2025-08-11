const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto max-w-6xl px-4 py-4">
        <div className="flex justify-center">
          <img 
            src="/src/assets/images/logo.png" 
            alt="Nut Cravings - Premium Dried Fruits" 
            className="h-10 w-auto"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;