import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 px-6 border-t border-[#D5DEDC] bg-[#F4F6F5]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <span className="font-heading text-xl uppercase tracking-[0.03em] text-[#10263A]">
          Aditya<span className="text-[#C9752B]">.</span>
        </span>

        <p className="text-[#56697A] text-sm">
          &copy; {currentYear} Aditya Karki. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
