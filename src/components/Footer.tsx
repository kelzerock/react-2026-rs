import React from 'react';

class Footer extends React.Component {
  render() {
    return (
      <footer
        id="footer"
        className="p-4 bg-gray-500 text-white rounded-sm flex items-center justify-evenly"
      >
        <span>RS School 2026</span>
        <span>Aleksei Zhuchkov</span>
      </footer>
    );
  }
}

export default Footer;
