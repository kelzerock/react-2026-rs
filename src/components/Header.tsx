import React from 'react';

class Header extends React.Component {
  render() {
    return (
      <header
        id="header"
        className="text-xl lg:text-2xl font-bold p-4 sticky top-0 bg-gray-500 text-white rounded-sm"
      >
        Task: class components in React
      </header>
    );
  }
}

export default Header;
