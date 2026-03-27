const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 border-t border-white/25 pt-5 text-center text-xs text-slate-600 sm:text-sm">
      <p>WorkNest {year}. Plan better, ship faster.</p>
    </footer>
  );
};

export default Footer;
