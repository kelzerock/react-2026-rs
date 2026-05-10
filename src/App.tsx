import React from 'react';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import SimulateErrorTrigger from './components/SimulateErrorTrigger';
import ErrorFallback from './components/ErrorFallback';

class App extends React.Component {
  render() {
    return (
      <div
        id="site-wrapper"
        className="max-w-[1000px] mx-auto min-h-screen flex flex-col gap-4 bg-gray-200 px-[20px]"
        data-testid="site-wrapper"
      >
        <Header />
        <ErrorBoundary fallback={<ErrorFallback />}>
          <div className="flex flex-col gap-2">
            <Main />
            <SimulateErrorTrigger />
          </div>
        </ErrorBoundary>
        <Footer />
      </div>
    );
  }
}

export default App;
