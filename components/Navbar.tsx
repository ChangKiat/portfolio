import React, { useEffect, useRef } from 'react';

interface NavbarProps {
  activeSection: string;
}

const navItems = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Career', id: 'experience', also: 'certifications' },
  { name: 'Projects', id: 'projects' },
  { name: 'Life', id: 'interests' },
  { name: 'Contact', id: 'contact' },
];

const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const listRef = useRef<HTMLUListElement>(null);

  // On narrow screens the bar scrolls sideways, so keep the current item in view.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current]');
    if (list && link) list.scrollTo({ left: link.offsetLeft - list.clientWidth / 2 + link.offsetWidth / 2 });
  }, [activeSection]);

  return (
    <nav aria-label="Main" className="fixed top-4 left-1/2 -translate-x-1/2 z-50 glass rounded-full p-1.5 max-w-[calc(100vw-2rem)]">
      <ul ref={listRef} className="relative flex items-center overflow-x-auto no-scrollbar rounded-full text-sm font-medium">
        {navItems.map((item) => {
          const active = activeSection === item.id || activeSection === item.also;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? 'location' : undefined}
                className={`block px-3.5 md:px-4 py-2 rounded-full whitespace-nowrap transition-colors duration-200 ${
                  active ? 'bg-[var(--accent)] text-[var(--bg)]' : 'text-slate-300 hover:text-[var(--accent)]'
                }`}
              >
                {item.name}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navbar;
