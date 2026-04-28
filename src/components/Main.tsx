import React from 'react';
import SearchPanel from './SearchPanel';
import CardList from './CardList';

class Main extends React.Component {
  render() {
    return (
      <main id="main">
        This is a main
        <SearchPanel />
        <CardList />
      </main>
    );
  }
}

export default Main;
