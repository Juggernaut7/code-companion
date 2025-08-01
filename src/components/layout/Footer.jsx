import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-juggernaut-medium text-juggernaut-text-muted text-center py-4 text-sm border-t border-juggernaut-light">
      <p>&copy; {currentYear} Code Companion. All rights reserved.</p>
    </footer>
  );
}

export default Footer;