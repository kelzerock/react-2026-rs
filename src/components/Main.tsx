import React from 'react';
import SearchPanel from './SearchPanel';
import CardList from './CardList';

class Main extends React.Component {
  render() {
    return (
      <main
        id="main"
        className="flex-1 p-4 border-4 border-gray-500 rounded-sm"
      >
        This is a main
        <SearchPanel />
        <CardList />
      </main>
    );
  }
}

export default Main;
