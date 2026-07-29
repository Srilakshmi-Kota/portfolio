function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-6">
      <div className="max-w-7xl mx-auto px-6 text-center text-slate-400">
        © {new Date().getFullYear()} Srilakshmi Kota. Built with React & Tailwind CSS.
      </div>
    </footer>
  );
}

export default Footer;