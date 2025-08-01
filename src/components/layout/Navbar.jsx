import React from 'react';

function Navbar() {
  return (
    <header className="bg-juggernaut-medium text-juggernaut-text-light p-4 border-b border-juggernaut-light">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-juggernaut-accent-1 to-juggernaut-accent-2">
          Code Companion
        </h1>
        <nav className="hidden md:block">
          <ul className="flex space-x-4">
            <li><a href="#playground" className="hover:text-juggernaut-accent-1 transition-colors">Playground</a></li>
            <li><a href="#" className="hover:text-juggernaut-accent-1 transition-colors">Examples</a></li>
            <li><a href="#" className="hover:text-juggernaut-accent-1 transition-colors">About</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;