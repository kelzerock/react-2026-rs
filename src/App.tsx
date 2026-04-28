import React from 'react';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';

class App extends React.Component {
  render() {
    return (
      <div
        id="site-wrapper"
        className="max-w-[1000px] mx-auto min-h-screen flex flex-col gap-4 bg-gray-200 px-[20px]"
      >
        <Header />
        <Main />
        <Footer />
      </div>
    );
  }
}

export default App;
