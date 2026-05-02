import React from 'react';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';

class App extends React.Component {
  render() {
    return (
      <div
        id="site-wrapper"
        className="max-w-[1000px] mx-auto min-h-screen flex flex-col gap-4 bg-gray-200 px-[20px]"
      >
        <Header />
        <ErrorBoundary fallback={<div>Something went wrong.</div>}>
          <Main />
        </ErrorBoundary>
        <Footer />
      </div>
    );
  }
}

export default App;
